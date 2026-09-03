---
title: Arquitectura del Motor de Sonido y Web Audio
tags:
  - audio
  - web-audio
  - sintetizador
  - frecuencias
type: technical-architecture
updated: 2026-09-03
status: active
---

# 🎼 Arquitectura del Motor de Sonido y Web Audio

#audio #web-audio #sintetizador #frecuencias

Este nodo profundiza en la síntesis de frecuencias de audio modular en `src/lib/audio/p5Audio.ts` sin usar archivos de audio pesados.

---

## 🎹 1. Síntesis de Sonidos Modulares

```typescript
// Ejemplo de oscilador sintetizado para el blip de Persona 5:
const ctx = getAudioContext();
const osc = ctx.createOscillator();
const gain = ctx.createGain();

osc.type = 'sine';
osc.frequency.setValueAtTime(880, ctx.currentTime); // La5
osc.frequency.exponentialRampToValueAtTime(1320, ctx.currentTime + 0.08); // Mi6

gain.gain.setValueAtTime(0.15, ctx.currentTime);
gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);

osc.connect(gain);
gain.connect(ctx.destination);
osc.start();
osc.stop(ctx.currentTime + 0.08);
```

---

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[07 - Audio y Sintetizadores Web Audio]]
- [[13 - Diseno UI, Animaciones y Sistema de Temas]]
