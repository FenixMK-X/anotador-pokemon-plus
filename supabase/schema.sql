-- ============================================================================
-- Megalocker Tracker — Supabase Schema (Offline-First Cloud Sync & Friends)
-- Ejecutar en Supabase Dashboard -> SQL Editor -> New Query
-- ============================================================================

-- 1. Perfiles de usuario (@username único + código de amigo ML-XXXX)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique not null check (char_length(username) between 3 and 24),
  friend_code text unique not null,
  avatar_dex_id integer not null default 25,
  share_progress boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Partidas guardadas en la nube (privadas por usuario)
create table if not exists public.user_saves (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null,
  revision integer not null default 1,
  device_name text not null default 'Dispositivo',
  updated_at timestamptz not null default now()
);

-- 3. Amistades y solicitudes
create table if not exists public.friendships (
  id uuid primary key default gen_random_uuid(),
  requester_id uuid not null references public.profiles(id) on delete cascade,
  addressee_id uuid not null references public.profiles(id) on delete cascade,
  status text not null check (status in ('pending', 'accepted')) default 'pending',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint friendships_no_self check (requester_id <> addressee_id),
  constraint friendships_unique_pair unique (requester_id, addressee_id)
);

-- 4. Resumen ligero visible únicamente para amigos aceptados
create table if not exists public.friend_snapshots (
  user_id uuid primary key references public.profiles(id) on delete cascade,
  game_mode text,
  active_region_id text,
  active_region_name text,
  remaining_lives integer not null default 0,
  total_lives integer not null default 0,
  progress_pct integer not null default 0,
  team_preview jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

-- Habilitar RLS en todas las tablas
alter table public.profiles enable row level security;
alter table public.user_saves enable row level security;
alter table public.friendships enable row level security;
alter table public.friend_snapshots enable row level security;

-- ============================================================================
-- Políticas RLS
-- ============================================================================

-- PROFILES: usuarios autenticados pueden buscar perfiles para agregar amigos; solo el dueño edita
drop policy if exists "profiles_select_authenticated" on public.profiles;
create policy "profiles_select_authenticated" on public.profiles
  for select to authenticated using (true);

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own" on public.profiles
  for insert to authenticated with check (auth.uid() = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles
  for update to authenticated
  using (auth.uid() = id)
  with check (auth.uid() = id);

-- USER_SAVES: 100% privado, solo el dueño lee y escribe
drop policy if exists "user_saves_own_all" on public.user_saves;
create policy "user_saves_own_all" on public.user_saves
  for all to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- FRIENDSHIPS: solo los dos participantes ven/gestionan sus vínculos
drop policy if exists "friendships_select_own" on public.friendships;
create policy "friendships_select_own" on public.friendships
  for select to authenticated
  using (auth.uid() = requester_id or auth.uid() = addressee_id);

drop policy if exists "friendships_insert_requester" on public.friendships;
-- Solo se pueden crear solicitudes PENDIENTES: nadie puede insertar una amistad ya aceptada.
create policy "friendships_insert_requester" on public.friendships
  for insert to authenticated
  with check (auth.uid() = requester_id and status = 'pending');

drop policy if exists "friendships_update_addressee" on public.friendships;
-- Solo quien RECIBE la solicitud puede aceptarla. Antes el solicitante también podía
-- actualizarla y autoaceptarse, con lo que veía el progreso del otro sin permiso.
create policy "friendships_update_addressee" on public.friendships
  for update to authenticated
  using (auth.uid() = addressee_id)
  with check (auth.uid() = addressee_id and status = 'accepted');

drop policy if exists "friendships_delete_participants" on public.friendships;
create policy "friendships_delete_participants" on public.friendships
  for delete to authenticated
  using (auth.uid() = requester_id or auth.uid() = addressee_id);

-- FRIEND_SNAPSHOTS: dueño siempre lee/escribe; amigos aceptados leen solo si share_progress = true
drop policy if exists "friend_snapshots_own_write" on public.friend_snapshots;
create policy "friend_snapshots_own_write" on public.friend_snapshots
  for all to authenticated
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

drop policy if exists "friend_snapshots_read_friends" on public.friend_snapshots;
create policy "friend_snapshots_read_friends" on public.friend_snapshots
  for select to authenticated
  using (
    auth.uid() = user_id
    or (
      exists (
        select 1 from public.profiles p
        where p.id = friend_snapshots.user_id and p.share_progress = true
      )
      and exists (
        select 1 from public.friendships f
        where f.status = 'accepted'
          and (
            (f.requester_id = auth.uid() and f.addressee_id = friend_snapshots.user_id)
            or (f.addressee_id = auth.uid() and f.requester_id = friend_snapshots.user_id)
          )
      )
    )
  );

-- ============================================================================
-- Permisos por columna
-- ============================================================================
-- RLS decide QUÉ filas se pueden tocar; estos permisos limitan QUÉ columnas.
-- Sin esto, quien recibe una solicitud podría cambiar requester_id por otra persona
-- y crear una amistad "aceptada" falsa para leer su progreso.
revoke update on public.friendships from anon, authenticated;
grant update (status, updated_at) on public.friendships to authenticated;

-- El perfil solo permite editar los datos visibles; id y friend_code son fijos.
revoke update on public.profiles from anon, authenticated;
grant update (username, avatar_dex_id, share_progress, updated_at) on public.profiles to authenticated;
