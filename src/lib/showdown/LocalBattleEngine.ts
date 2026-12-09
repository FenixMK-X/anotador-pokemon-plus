import { BattleStreams, Teams } from '@pkmn/sim';
import { TeamGenerators } from '@pkmn/randoms';

// Configuramos el generador de equipos aleatorios
Teams.setGeneratorFactory(TeamGenerators);

type StreamCallback = (chunk: string) => void;

export class LocalBattleEngine {
  private stream: InstanceType<typeof BattleStreams.BattleStream>;
  private streams: ReturnType<typeof BattleStreams.getPlayerStreams>;
  private onP1Message: StreamCallback | null = null;
  private onP2Message: StreamCallback | null = null;

  constructor() {
    this.stream = new BattleStreams.BattleStream();
    this.streams = BattleStreams.getPlayerStreams(this.stream);

    // Escuchamos el stream del Jugador 1 (Host)
    (async () => {
      try {
        for await (const chunk of this.streams.p1) {
          if (chunk.includes('"teamPreview":true')) {
            this.streams.p1.write('team 1');
          }
          if (this.onP1Message) this.onP1Message(chunk);
        }
      } catch (e) {
        console.error("Error en stream p1:", e);
        if (this.onP1Message) this.onP1Message("> [ERROR FATAL] " + e);
      }
    })();

    // Escuchamos el stream del Jugador 2 (Client por WebRTC)
    (async () => {
      try {
        for await (const chunk of this.streams.p2) {
          if (chunk.includes('"teamPreview":true')) {
            this.streams.p2.write('team 1');
          }
          if (this.onP2Message) this.onP2Message(chunk);
        }
      } catch (e) {
        console.error("Error en stream p2:", e);
        if (this.onP2Message) this.onP2Message("> [ERROR FATAL] " + e);
      }
    })();
  }

  public setCallbacks(p1: StreamCallback, p2: StreamCallback) {
    this.onP1Message = p1;
    this.onP2Message = p2;
  }

  public startBattle(p1Name: string = "Jugador 1", p2Name: string = "Jugador 2", p1Team?: string, p2Team?: string) {
    // Iniciamos la batalla en formato Gen 9 Custom Game (Megas, Z-Moves, Dynamax y Teracristalización)
    try {
      this.stream.write('>start {"formatid":"gen9customgame"}');
      this.stream.write(`>player p1 {"name":"${p1Name}"${p1Team ? `, "team":${JSON.stringify(p1Team)}` : ''}}`);
      this.stream.write(`>player p2 {"name":"${p2Name}"${p2Team ? `, "team":${JSON.stringify(p2Team)}` : ''}}`);
    } catch (e) {
      console.error("Error starting battle:", e);
      if (this.onP1Message) this.onP1Message("> [ERROR FATAL startBattle] " + e);
    }
  }

  public sendP1Choice(choice: string) {
    console.log("[LocalBattleEngine] p1 writes choice:", choice);
    try { this.streams.p1.write(choice); } catch (e) { console.error(e); }
  }

  public sendP2Choice(choice: string) {
    console.log("[LocalBattleEngine] p2 writes choice:", choice);
    try { this.streams.p2.write(choice); } catch (e) { console.error(e); }
  }

  public destroy() {
    this.onP1Message = null;
    this.onP2Message = null;
  }
}
