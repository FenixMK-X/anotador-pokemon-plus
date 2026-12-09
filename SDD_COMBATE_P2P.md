# Software Design Document (SDD) - Combate P2P Local (Fase 2)

> **ESTADO: HISTÓRICO / REEMPLAZADO (2026-12-04).**
> Este SDD describe el motor propio en el navegador (`@pkmn/sim` + PeerJS), implementado en la rama `beta-cm-combat`.
> El plan vigente del módulo de combate es un **servidor propio de Pokémon Showdown que solo se enciende cuando el usuario lo decide**, con el combate apagado por defecto: ver `pokemon brain/31 - Plan del Modulo de Combate (Servidor Showdown Bajo Demanda).md`.
>
> Diferencias con lo que realmente se construyó y con el plan nuevo:
> - El punto 1 descartaba usar Showdown; el plan nuevo vuelve a Showdown, pero con un **servidor propio**, no con el público.
> - Los equipos no se generan al azar (`@pkmn/randoms`): se leen del equipo cargado en la app (`megalocker-team-save`), y el bot de práctica usa un equipo fijo de 6.
> - La interfaz final no es una consola de texto: es `ClassicArenaView.tsx` con la interfaz estándar de Showdown (los temas Persona 5 / Generacionales se purgaron en v50.6).

## 1. Objetivo
Implementar un sistema de combates Pokémon offline-first (peer-to-peer real) dentro de la aplicación, descartando por completo la dependencia del servidor público de Pokémon Showdown (`play.pokemonshowdown.com`) para evitar bloqueos por Cloudflare, CORS y restricciones de cuentas de usuario.

## 2. Arquitectura Propuesta
El combate ya no ocurrirá en un servidor en la nube, sino directamente en los dispositivos de los usuarios.

### 2.1 Tecnologías Clave
- **`@pkmn/sim`**: El motor oficial de batalla de Pokémon Showdown, pero empaquetado para correr localmente en el navegador/app.
- **`@pkmn/dex` / `@pkmn/randoms`**: Dependencias para proveer los datos de movimientos/Pokémon y generar equipos aleatorios (Gen 8 Random Battle).
- **`peerjs`**: Librería que simplifica enormemente WebRTC. Se encargará de conectar al Jugador A (Host) con el Jugador B (Client) para que intercambien los comandos y el log de batalla en tiempo real.

### 2.2 Flujo de Conexión (Host & Join)
1. **Host (Jugador 1)**: Hace clic en "Crear Sala". `peerjs` le asigna un ID corto (ej: `BATALLA-XYZ`). El Host levanta la simulación de `@pkmn/sim` en memoria.
2. **Client (Jugador 2)**: Hace clic en "Unirse a Sala", ingresa el ID `BATALLA-XYZ`.
3. **Conexión WebRTC**: Se establece un túnel directo entre ambos dispositivos.
4. **Desarrollo**: 
   - El Host envía el "log" (lo que pasó en el turno) al Client.
   - El Client envía su "elección" (qué movimiento usar o a qué Pokémon cambiar) al Host.
   - El Host procesa ambas elecciones en el simulador y emite el nuevo log.

## 3. Alcance e Hitos

- **Hito 1: Setup e Instalación**
  - Instalar dependencias (`@pkmn/sim`, `@pkmn/dex`, `@pkmn/randoms`, `peerjs`).
  - Configurar Vite si requiere polyfills de Node para `@pkmn/sim`.
- **Hito 2: Lógica de Red (WebRTC)**
  - Crear un hook custom `useCombatP2P.ts` que maneje el estado de PeerJS, la conexión y el intercambio de mensajes básicos.
- **Hito 3: Motor Local**
  - Crear `LocalBattleEngine.ts` para instanciar la batalla, generar los equipos aleatorios y alimentar el flujo de ambos jugadores.
- **Hito 4: Interfaz de Usuario (CombatPage.tsx)**
  - Interfaz simple para Crear/Unirse a salas.
  - Consola de batalla para mostrar el texto crudo del combate (logs).

## 4. Riesgos y Mitigaciones
- **Riesgo:** `@pkmn/sim` suele pesar bastante y puede dar problemas al compilar con Vite si busca dependencias nativas de Node (`fs`, `path`).
- **Mitigación:** Usaremos los módulos puramente JavaScript o aplicaremos alias/polyfills en `vite.config.ts` de ser estrictamente necesario.
- **Riesgo:** WebRTC a veces falla en redes muy restrictivas (NAT simétrico estricto).
- **Mitigación:** PeerJS provee un servidor STUN público gratuito por defecto que resuelve el 95% de los casos.

## 5. Reglas de Oro aplicables
- No se toca ningún archivo de lectura de guardados (Gen 3 a 8).
- Todo cambio eleva la versión de la app en los tres lugares correspondientes.
