---
name: Friends & Dual Mode System
description: Sistema social con código de amigo, solicitudes y modo Dual de seguimiento compartido
type: feature
---
**Tablas BD:**
- `profiles.friend_code` (TEXT UNIQUE, 8 chars, autogen)
- `friendships` (requester_id, addressee_id, status: pending/accepted/blocked)
- `dual_sessions` (host_id, partner_id, region_id, difficulty, variant, host_lives, partner_lives, host/partner_completed_battles JSONB, status)
- Realtime activado en friendships y dual_sessions

**Flujo amigos:** Por código de amigo (8 chars). Cada usuario lo ve en /friends y /profile, lo comparte y otros lo introducen para enviar solicitud.

**Modo Dual (Unilocker):** Step "playmode" tras variant. Solo o Dual. Dual requiere login + amigo seleccionado. Crea registro en `dual_sessions` con status='active'. Vidas independientes, ambos ven el progreso del otro (seguimiento compartido).

**Pantalla inicio:** `/` y `/home` muestran HomePage con 3 botones (Iniciar→/select-mode, Perfil, Amigos). Reemplaza el flujo directo a selección de modo.

**UI:**
- /friends → página dedicada con código propio, añadir, solicitudes recibidas, lista, pendientes
- /profile → sección expandida de amigos visible siempre que haya sesión
- BottomNav incluye 6 items (Inicio, Regiones, Pokédex, Datos, Amigos, Perfil)
