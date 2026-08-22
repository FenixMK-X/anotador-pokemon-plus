import { Protocol } from '@pkmn/protocol';
import { Battle } from '@pkmn/client';
import { Dex } from '@pkmn/dex';
import { Generations } from '@pkmn/data';
import { CapacitorHttp } from '@capacitor/core';
import { fetch as tauriFetch } from '@tauri-apps/plugin-http';

type ShowdownStatus = 'disconnected' | 'connecting' | 'connected' | 'searching' | 'battling';

export class ShowdownClient {
  private ws: WebSocket | null = null;
  private gens: Generations;
  public battle: Battle | null = null;
  
  public status: ShowdownStatus = 'disconnected';
  public requestedUsername: string = `Pkmn${Math.floor(Math.random() * 1000000)}`;
  public username: string = this.requestedUsername;
  public onStatusChange?: (status: ShowdownStatus) => void;
  public onMessage?: (msg: string) => void;
  public onUpdate?: () => void;
  public battleId: string | null = null;

  constructor() {
    this.gens = new Generations(Dex);
  }

  public connect() {
    if (this.ws) return;
    this.setStatus('connecting');
    // We can use the main router, it will redirect us
    this.ws = new WebSocket('wss://sim3.psim.us/showdown/websocket');
    
    this.ws.onopen = () => {
      this.setStatus('connected');
    };
    
    this.ws.onmessage = async (e) => {
      const msg = e.data as string;
      if (this.onMessage) this.onMessage(msg);
      
      const lines = msg.split('\n');
      for (const line of lines) {
        if (!line.startsWith('|')) continue;
        
        // Handle challenger string for authentication
        if (line.startsWith('|challstr|')) {
          const challstr = line.slice(10);
          await this.login(challstr);
        }
        
        // Handle actual username assigned by server
        if (line.startsWith('|updateuser|')) {
          const parts = line.split('|');
          if (parts[2]) {
            const newName = parts[2].trim();
            // Don't show the temporary guest name if we are expecting a login
            if (!newName.startsWith('Guest ')) {
              this.username = newName;
              if (this.onUpdate) this.onUpdate();
            }
          }
        }
        
        // Handle battle initialization
        if (line.startsWith('>battle-')) {
          this.battleId = line.slice(1); // >battle-gen8ou-12345
          if (!this.battle) {
            this.battle = new Battle(this.gens);
            this.setStatus('battling');
          }
        }
        
        // Feed protocol to battle client
        if (this.battleId && msg.includes(`>${this.battleId}`)) {
          // Parse lines and feed them to the pkmn client
          for (const {args, kwArgs} of Protocol.parse(msg)) {
             this.battle.add(args, kwArgs);
          }
          if (this.onUpdate) this.onUpdate();
        }
        
        // Handle update challenges (sometimes server sends requests)
        if (line.startsWith('|request|')) {
           const requestJson = line.slice(9);
           if (requestJson && requestJson !== 'null' && this.battleId) {
             const request = JSON.parse(requestJson);
             // handle active request (what moves you can use)
             if (this.onUpdate) this.onUpdate();
           }
        }
        
        // Handle incoming challenges
        if (line.startsWith('|updatechallenges|')) {
          try {
            const challengesInfo = JSON.parse(line.slice(18));
            if (challengesInfo.challengesFrom) {
              const challengers = Object.keys(challengesInfo.challengesFrom);
              if (challengers.length > 0) {
                this.acceptChallenge(challengers[0]); // Auto accept
              }
            }
          } catch (e) {
            console.error(e);
          }
        }
      }
    };
    
    this.ws.onclose = () => {
      this.ws = null;
      this.setStatus('disconnected');
    };
  }
  
  private async login(challstr: string) {
    try {
      if (this.onMessage) this.onMessage(`> [CLIENT] Requesting assertion for ${this.requestedUsername}...`);
      
      let assertion = '';
      const url = `https://play.pokemonshowdown.com/action.php?act=getassertion&userid=${this.requestedUsername}&challstr=${challstr}`;
      
      const isCapacitor = typeof window !== 'undefined' && !!(window as any).Capacitor?.isNative;
      const isTauri = typeof window !== 'undefined' && ('__TAURI_INTERNALS__' in window || '__TAURI__' in window || '__TAURI_IPC__' in window);
      
      if (isCapacitor) {
        if (this.onMessage) this.onMessage(`> [CLIENT] Using CapacitorHttp native request...`);
        const response = await CapacitorHttp.get({ url });
        assertion = response.data;
      } else if (isTauri) {
        if (this.onMessage) this.onMessage(`> [CLIENT] Using Tauri native plugin-http...`);
        try {
          const response = await tauriFetch(url, { method: 'GET' });
          assertion = await response.text();
        } catch (e: any) {
           if (this.onMessage) this.onMessage(`> [CLIENT] Tauri native fetch failed: ${e.message}`);
           throw e;
        }
      } else {
        if (this.onMessage) this.onMessage(`> [CLIENT] Using browser fetch (via Vite proxy)...`);
        // If in Vite dev mode, this will hit our local proxy avoiding CORS
        const proxyUrl = `/api/showdown-action?act=getassertion&userid=${this.requestedUsername}&challstr=${challstr}`;
        const response = await window.fetch(proxyUrl, { method: 'GET' });
        assertion = await response.text();
      }
      
      if (assertion) {
        // Prevent sending Cloudflare or proxy HTML errors to chat
        if (assertion.toLowerCase().includes('<!doctype') || assertion.toLowerCase().includes('<html')) {
          if (this.onMessage) this.onMessage(`> [CLIENT] Error: The login server returned an HTML page (likely Cloudflare block). You must test using Tauri or Android, not the browser.`);
          return;
        }

        // Process assertion like the official client does
        if (assertion.startsWith('\r')) assertion = assertion.slice(1);
        if (assertion.startsWith('\n')) assertion = assertion.slice(1);
        
        if (assertion.startsWith(';')) {
          if (this.onMessage) this.onMessage(`> [CLIENT] Assertion error: ${assertion}`);
          return;
        }
        
        if (assertion.charAt(0) !== '1') {
          try {
            const data = JSON.parse(assertion);
            assertion = data.assertion;
          } catch (e) {}
        }

        // Clean up any rogue newlines just in case
        assertion = assertion.replace(/\r/g, '').replace(/\n/g, '');

        if (this.onMessage) this.onMessage(`> [CLIENT] Assertion received. Logging in...`);
        this.send(`|/trn ${this.requestedUsername},0,${assertion}`);
      } else {
        if (this.onMessage) this.onMessage(`> [CLIENT] Empty assertion received.`);
      }
    } catch (e: any) {
      console.error('Login error', e);
      if (this.onMessage) this.onMessage(`> [CLIENT] Login error: ${e.message}`);
    }
  }

  public setTeam(teamText: string) {
    this.send(`|/utm ${teamText}`);
  }

  public searchBattle(format: string = 'gen9ou') {
    this.setStatus('searching');
    this.send(`|/search ${format}`);
  }
  
  public challengeUser(username: string, format: string = 'gen8randombattle') {
    this.setStatus('searching');
    this.send(`|/challenge ${username}, ${format}`);
  }
  
  public acceptChallenge(username: string) {
    this.send(`|/accept ${username}`);
  }
  
  public cancelSearch() {
    this.send(`|/cancelsearch`);
    this.setStatus('connected');
  }

  public send(msg: string) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(msg);
    }
  }

  public sendBattleCommand(cmd: string) {
    if (this.battleId) {
      this.send(`${this.battleId}|${cmd}`);
    }
  }

  public disconnect() {
    this.ws?.close();
  }

  private setStatus(status: ShowdownStatus) {
    this.status = status;
    if (this.onStatusChange) this.onStatusChange(status);
  }
}

// Global instance for the React app to share
export const showdownClient = new ShowdownClient();
