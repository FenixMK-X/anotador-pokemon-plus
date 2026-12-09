---
title: Workflow de Android APK (GitHub Actions y Capacitor)
tags:
  - apk
  - android
  - github-actions
  - build
type: technical-architecture
updated: 2026-09-03
status: active
---

# 🤖 Workflow de Android APK (GitHub Actions y Capacitor)

#apk #android #github-actions #build

- **Archivo:** `.github/workflows/build-apk.yml`

## ⚠️ Regla de Oro N° 6
> **NUNCA modificar este workflow salvo orden explícita del usuario.** (Ver [[01 - Reglas de Oro y Directivas#Regla 6]]).

## 🔢 Equivalencia de Versiones
- Versión Web `45.8` $\rightarrow$ APK `4.5.8` (con `versionCode: 40508`).

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[01 - Reglas de Oro y Directivas]]
- [[Infraestructura y Build/04 - Estrategia de Versionado Semantico y Mapeo Triple]]
