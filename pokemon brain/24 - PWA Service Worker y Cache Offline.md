---
title: PWA Service Worker y Cache Offline
tags:
  - pwa
  - service-worker
  - offline
  - workbox
  - vite
type: technical-architecture
updated: 2026-09-03
status: active
---

# 📱 PWA Service Worker y Cache Offline

#pwa #service-worker #offline #workbox #vite

Este nodo documenta la arquitectura de Progressive Web App (PWA) impulsada por `vite-plugin-pwa` y Workbox para garantizar funcionamiento **100% offline** en móviles y PC.

---

## 🛠️ 1. Estrategia de Cache Pre-cacheada

- **Pre-caching de Assets:** Todos los bundles de JS, CSS, fuentes (*Exo 2*, *Inter*) y sprites locales se registran en `dist/sw.js` al compilar con `npm run build`.
- **Estrategia de Navegación:** *Cache First* para fuentes y assets estáticos; *Stale-While-Revalidate* para la lógica de la app.
- **Instalación en Teléfonos:** Compatible con Android (Chrome / Edge) e iOS (Safari "Añadir a pantalla de inicio").

---

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[01 - Reglas de Oro y Directivas#Directiva 100 Offline]]
- [[05 - Arquitectura y Persistencia]]
