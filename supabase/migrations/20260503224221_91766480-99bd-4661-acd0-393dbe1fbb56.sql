ALTER TABLE public.dual_battle_challenges
  ADD COLUMN IF NOT EXISTS initiator_id uuid,
  ADD COLUMN IF NOT EXISTS accepted boolean NOT NULL DEFAULT false;