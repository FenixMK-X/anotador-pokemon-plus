---
title: Pipeline de Build Vite, Rollup y Code Splitting
tags:
  - build
  - vite
  - rollup
  - code-splitting
type: technical-architecture
updated: 2026-09-03
status: active
---

# ⚙️ Pipeline de Build Vite, Rollup y Code Splitting

#build #vite #rollup #code-splitting

- **Archivo Fuente:** `vite.config.ts`

## 📦 Configuración de Bundling
- `manualChunks`: Divide el bundle de gran escala para mantener módulos independientes (`dex`, `learnsets`, `pokedex`, `moves`).
- Compresión de chunks pesados con Gzip en el Service Worker.

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[05 - Arquitectura y Persistencia]]
- [[24 - PWA Service Worker y Cache Offline]]
