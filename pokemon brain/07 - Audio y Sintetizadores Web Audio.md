# 🎵 Audio y Sintetizadores Web Audio

#audio #web-audio #persona5 #efectos-sonoros

Este nodo documenta el subsistema de audio sintetizado y efectos de sonido en `src/lib/audio/` y `src/components/combat/persona5/p5Audio.ts`.

---

## 🎹 Arquitectura del Motor de Sonido

El proyecto utiliza la **Web Audio API** nativa de los navegadores modernos para generar efectos de sonido y retroalimentación táctil-auditiva sin depender de archivos de audio externos pesados (100% offline y ligero).

### 1. Desbloqueo de Audio en Dispositivos Móviles
- Los navegadores móviles bloquean el `AudioContext` hasta que el usuario realiza la primera interacción táctil.
- Se implementa un listener `touchstart` / `click` para reanudar el `AudioContext` automáticamente.

---

## 🔊 Efectos de Sonido Integrados

| Función | Tipo de Onda / Frecuencia | Propósito |
| :--- | :--- | :--- |
| `playMenuBlip()` | Onda sinusoidal corta (~800Hz a 1200Hz con decaimiento rápido) | Navegación entre opciones del menú radial. |
| `playSelectSound()` | Salto de doble tono armónico (Do - Sol) | Confirmación de acción o selección de mecánica. |
| `playAttackSound()` | Ruido modulado con filtro paso-bajo y sweep descendente | Activación de ataque o golpe en combate. |
| `playVictoryFanfare()` | Arpegio ascendente brillante | Victoria al finalizar el combate. |

---

## 🔗 Vínculos Relacionados
- [[02 - Sistema de Combate y Showdown]]
- [[05 - Arquitectura y Persistencia]]
