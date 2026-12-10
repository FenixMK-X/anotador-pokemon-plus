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

## 🧪 APK de prueba de cualquier rama (etiquetas `apk-*`)
- Solo bajo orden explícita del usuario (Regla de Oro N° 6).
- Desde la rama a probar: `git tag apk-v<versión>-<tema>` y `git push origin apk-v<versión>-<tema>`.
- GitHub Actions compila el APK y lo publica como **pre-release** en `Releases` con el nombre de la etiqueta. El release `latest` sigue reservado para `main`.
- El repositorio es privado: para descargar hay que tener la sesión de GitHub iniciada en el teléfono.
- **Cuidado con las versiones:** Android no deja instalar un `versionCode` menor encima de uno mayor. Para volver a una versión anterior hay que desinstalar, y eso borra los datos locales: exportar un respaldo antes desde Ajustes.

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[01 - Reglas de Oro y Directivas]]
- [[Infraestructura y Build/04 - Estrategia de Versionado Semantico y Mapeo Triple]]
