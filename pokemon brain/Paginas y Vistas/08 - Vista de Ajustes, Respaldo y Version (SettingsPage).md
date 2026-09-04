---
title: Vista de Ajustes, Respaldo y Version (SettingsPage)
tags:
  - ui-view
  - ajustes
  - versionado
  - backup
type: view-doc
updated: 2026-09-03
status: active
---

# ⚙️ Vista de Ajustes, Respaldo y Versión (SettingsPage)

#ui-view #ajustes #versionado #backup

- **Componente:** `src/pages/SettingsPage.tsx`
- **Ruta:** `/settings`

## 🎯 Propósito
- **Visualización de Versión Oficial:** Renderiza `Megalocker Tracker v{APP_VERSION}` importando `APP_VERSION` desde `@/lib/version`. (Ver [[01 - Reglas de Oro y Directivas#Regla 3]]).
- **Exportación e Importación de Datos:** Genera backups completos en archivo `.json` y permite restaurar partidas anteriores.
- **Borrado Seguro:** Opción de reinicio de base de datos local previa confirmación con modal de alerta.

## 🔗 Vínculos Relacionados
- [[00 - Hub Principal (MOC)]]
- [[01 - Reglas de Oro y Directivas]]
- [[04 - Bitacora de Errores y Aprendizajes#Error 9]]
- [[17 - Arquitectura de IndexedDB y Esquema de Datos]]
