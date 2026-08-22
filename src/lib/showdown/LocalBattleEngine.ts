import { BattleStreams, Teams } from '@pkmn/sim';
import { TeamGenerators } from '@pkmn/randoms';

// Configuramos el generador de equipos aleatorios
Teams.setGeneratorFactory(TeamGenerators);

type StreamCallback = (chunk: string) => void;

export class LocalBattleEngine {
  private stream: any;
  private streams: any;
  private onP1Message: StreamCallback | null = null;
  private onP2Message: StreamCallback | null = null;

  constructor() {
    this.stream = new BattleStreams.BattleStream();
    this.streams = BattleStreams.getPlayerStreams(this.stream);

    // Escuchamos el stream del Jugador 1 (Host)
    (async () => {
      for await (const chunk of this.streams.p1) {
        if (this.onP1Message) this.onP1Message(chunk);
      }
    })();

    // Escuchamos el stream del Jugador 2 (Client por WebRTC)
    (async () => {
      for await (const chunk of this.streams.p2) {
        if (this.onP2Message) this.onP2Message(chunk);
      }
    })();
  }

  public setCallbacks(p1: StreamCallback, p2: StreamCallback) {
    this.onP1Message = p1;
    this.onP2Message = p2;
  }

  public startBattle(p1Name: string = "Jugador 1", p2Name: string = "Jugador 2") {
    // Iniciamos la batalla
    this.stream.write('>start {"formatid":"gen8randombattle"}');
    this.stream.write('>player p1 {"name":"' + p1Name + '"}');
    this.stream.write('>player p2 {"name":"' + p2Name + '"}');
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
