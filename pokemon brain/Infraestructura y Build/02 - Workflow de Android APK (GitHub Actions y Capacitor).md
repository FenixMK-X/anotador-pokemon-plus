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

## 🔄 Actualización automática del APK (v51.6)
- `src/lib/appUpdater.ts` consulta `https://api.github.com/repos/<UPDATE_REPO>/releases/tags/latest` con `CapacitorHttp` (red nativa, sin CORS), busca entre los archivos del release el APK con la versión más alta (`Megalocker-Tracker-vX.Y.Z.apk`) y la compara con `APP_VERSION`. No usa el título del release porque `build-exe.yml` también lo edita (hasta v51.7 lo pisaba con un "v4.2.8" fijo; corregido en v51.8).
- `src/components/AppUpdatePrompt.tsx` avisa al abrir el APK (como mucho cada 6 h; "Más tarde" calla esa versión 24 h). "Descargar" abre `Megalocker-Tracker.apk` en el navegador del sistema; Android pide confirmar y lo instala encima conservando los datos (misma firma, `versionCode` mayor).
- En Ajustes, "Buscar y Forzar Actualización" hace la misma consulta en el APK; en la web sigue forzando el Service Worker.
- **Requisito:** el repositorio de `UPDATE_REPO` tiene que ser **público** para que la app lea los releases sin sesión (lo es desde el 2026-12-10). Si volviera a ser privado, la consulta devuelve 404 y la app sigue funcionando sin avisar.

## 🧪 APK de prueba de cualquier rama (etiquetas `apk-*`)
- Solo bajo orden explícita del usuario (Regla de Oro N° 6).
- Desde la rama a probar: `git tag apk-v<versión>-<tema>` y `git push origin apk-v<versión>-<tema>`.
- GitHub Actions compila el APK y lo publica como **pre-release** en `Releases` con el nombre de la etiqueta. El release `latest` sigue reservado para `main`.
- El repositorio es **público** desde el 2026-12-10: los enlaces de descarga funcionan sin iniciar sesión.
- **Cuidado con las versiones:** Android no deja instalar un `versionCode` menor encima de uno mayor. Para volver a una versión anterior hay que desinstalar, y eso borra los datos locales: exportar un respaldo antes desde Ajustes.

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[01 - Reglas de Oro y Directivas]]
- [[Infraestructura y Build/04 - Estrategia de Versionado Semantico y Mapeo Triple]]
