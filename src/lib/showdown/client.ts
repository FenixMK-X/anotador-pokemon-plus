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

  private iframe: HTMLIFrameElement | null = null;
  private assertionPromise: ((assertion: string) => void) | null = null;

  constructor() {
    this.gens = new Generations(Dex);
    this.setupIframe();
  }

  private iframeReady = false;
  private pendingIframeMessages: string[] = [];

  private setupIframe() {
    if (typeof window === 'undefined') return;
    this.iframe = document.createElement('iframe');
    this.iframe.src = 'https://play.pokemonshowdown.com/crossdomain.php?v=1';
    this.iframe.style.display = 'none';
    
    // Add it to DOM
    document.body.appendChild(this.iframe);

    window.addEventListener('message', (e) => {
      // DEBUG: Log all messages to see what's happening
      if (this.onMessage) this.onMessage(`> [CLIENT-DEBUG] message from ${e.origin}: ${e.data?.substring(0,20)}`);
      
      if (e.origin !== 'https://play.pokemonshowdown.com') return;
      if (e.data === 'authtest') {
        this.iframeReady = true;
        if (this.onMessage) this.onMessage(`> [CLIENT-DEBUG] iframe ready. Pending msgs: ${this.pendingIframeMessages.length}`);
        for (const msg of this.pendingIframeMessages) {
          this.iframe?.contentWindow?.postMessage(msg, 'https://play.pokemonshowdown.com');
        }
        this.pendingIframeMessages = [];
        return;
      }
      
      if (this.assertionPromise) {
        if (this.onMessage) this.onMessage(`> [CLIENT-DEBUG] Assertion promise resolved via message!`);
        this.assertionPromise(e.data);
        this.assertionPromise = null;
      }
    });

    this.iframe.onload = () => {
      if (this.onMessage) this.onMessage(`> [CLIENT-DEBUG] iframe onload triggered. Sending authtest...`);
      // Trigger authtest manually just in case
      this.iframe?.contentWindow?.postMessage('authtest', 'https://play.pokemonshowdown.com');
      
      // Just in case authtest is missed
      if (!this.iframeReady) {
        this.iframeReady = true;
        if (this.pendingIframeMessages.length > 0 && this.onMessage) {
           this.onMessage(`> [CLIENT-DEBUG] Sending ${this.pendingIframeMessages.length} pending msgs on load.`);
        }
        for (const msg of this.pendingIframeMessages) {
          this.iframe?.contentWindow?.postMessage(msg, 'https://play.pokemonshowdown.com');
        }
        this.pendingIframeMessages = [];
      }
    };
  }

  private async getAssertionViaIframe(challstr: string): Promise<string> {
    return new Promise((resolve) => {
      if (!this.iframe || !this.iframe.contentWindow) {
        resolve('');
        return;
      }
      this.assertionPromise = resolve;
      
      const msg = `act=getassertion&userid=${this.requestedUsername}&challstr=${challstr}`;
      
      if (this.iframeReady) {
        this.iframe.contentWindow.postMessage(msg, 'https://play.pokemonshowdown.com');
      } else {
        this.pendingIframeMessages.push(msg);
      }
      
      // Timeout fallback
      setTimeout(() => {
        if (this.assertionPromise) {
          this.assertionPromise('');
          this.assertionPromise = null;
        }
      }, 5000);
    });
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
      if (this.onMessage) this.onMessage(`> [CLIENT] Requesting assertion for ${this.requestedUsername} via iframe...`);
      
      const assertion = await this.getAssertionViaIframe(challstr);
      
      if (assertion) {
        if (assertion.startsWith(';')) {
          if (this.onMessage) this.onMessage(`> [CLIENT] Assertion error: ${assertion}`);
        } else {
          if (this.onMessage) this.onMessage(`> [CLIENT] Assertion received. Logging in...`);
        }
        this.send(`|/trn ${this.requestedUsername},0,${assertion}`);
      } else {
        if (this.onMessage) this.onMessage(`> [CLIENT] Empty assertion received or timed out.`);
      }
    } catch (e: any) {
      console.error('Login error', e);
      if (this.onMessage) this.onMessage(`> [CLIENT] Iframe login error: ${e.message}`);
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
