# ✅ Protocolo de Depuración y Checklist Pre-Entrega

#checklist #depuracion #calidad #pre-entrega #protocolo

Este nodo define el checklist obligatorio que todo agente debe ejecutar antes de entregar una actualización o responder al usuario.

---

## 📋 Checklist de 6 Pasos Obligatorios

### 1. 🛡️ Inmutabilidad de Lectores (Regla 1)
- [ ] Ejecutar `git status` y verificar que **NO** se haya modificado ningún archivo en `src/lib/saveParser/`.

### 2. 🧠 Consulta y Actualización del Cerebro (Regla 7)
- [ ] ¿Se verificó [[04 - Bitacora de Errores y Aprendizajes]] para evitar regresiones?
- [ ] Si se resolvió un bug o aprendió una nueva lección, ¿se documentó en [[04 - Bitacora de Errores y Aprendizajes]]?

### 3. ⚙️ Compilación de Producción Limpia
- [ ] Ejecutar `npm run build` y asegurar que termine con código 0 y sin errores de TypeScript ni bundler.

### 4. 🏷️ Subida de Versión Única (Regla 3)
- [ ] Incrementar `APP_VERSION` en `src/lib/version.ts`.
- [ ] Verificar que no haya versiones hardcodeadas en otros archivos.

### 5. 🚫 Control de Workflows APK / Tauri (Regla 6)
- [ ] **NO** tocar `.github/workflows/build-apk.yml` ni `src-tauri/tauri.conf.json` salvo que el usuario haya ordenado explícitamente *"actualiza el apk"* o *"compila el exe"*.

### 6. 📝 Formato de Commits (Regla 4)
- [ ] Mensaje conciso que identifique el módulo.
- [ ] Identificar autoría (`Autor: Antigravity (IA)` o `Autor: FenixMK-X`).
- [ ] Notificar el commit exacto y la versión en el chat.

---

## 🔗 Vínculos Relacionados
- [[01 - Reglas de Oro y Directivas]]
- [[04 - Bitacora de Errores y Aprendizajes]]
