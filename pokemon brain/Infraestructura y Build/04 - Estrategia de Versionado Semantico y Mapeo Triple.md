---
title: Estrategia de Versionado Semantico y Mapeo Triple
tags:
  - versionado
  - semver
  - reglas-de-oro
type: process-guide
updated: 2026-09-03
status: active
---

# 🏷️ Estrategia de Versionado Semántico y Mapeo Triple

#versionado #semver #reglas-de-oro

## 🎯 Regla Fundamental
La versión única y autoritativa de la aplicación reside exclusivamente en:
`src/lib/version.ts` $\rightarrow$ `export const APP_VERSION = 'XX.Y';`

## 🔄 Tabla de Mapeo de Versiones
| Plataforma | Archivo | Formato | Ejemplo |
| :--- | :--- | :--- | :--- |
| **Web / PWA** | `src/lib/version.ts` | `XX.Y` | `45.8` |
| **Android APK** | `.github/workflows/build-apk.yml` | `X.X.Y` + `versionCode` | `4.5.8` (40508) |
| **PC Desktop EXE** | `src-tauri/tauri.conf.json` | `X.X.Y` | `4.5.8` |

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[01 - Reglas de Oro y Directivas#Regla 3]]
