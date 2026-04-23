-- Multi-slot game saves: a user can now have multiple parallel game sessions.
-- Each row in game_snapshots becomes a "slot". Exactly one slot per user is active at a time.

-- 1. Add slot identification & metadata columns
ALTER TABLE public.game_snapshots
  ADD COLUMN IF NOT EXISTS slot_name TEXT NOT NULL DEFAULT 'Partida 1',
  ADD COLUMN IF NOT EXISTS is_active BOOLEAN NOT NULL DEFAULT true,
  ADD COLUMN IF NOT EXISTS slot_order INTEGER NOT NULL DEFAULT 0;

-- 2. Mark all existing snapshots as the user's first/active slot (idempotent migration of legacy data).
UPDATE public.game_snapshots SET is_active = true, slot_order = 0 WHERE slot_order IS NULL OR slot_order = 0;

-- 3. Ensure at most ONE active slot per user via partial unique index
CREATE UNIQUE INDEX IF NOT EXISTS game_snapshots_one_active_per_user
  ON public.game_snapshots (user_id)
  WHERE is_active = true;

-- 4. Helpful index for listing slots fast
CREATE INDEX IF NOT EXISTS game_snapshots_user_order_idx
  ON public.game_snapshots (user_id, slot_order);

-- 5. Trigger: when a slot is set active, deactivate the others for that user.
CREATE OR REPLACE FUNCTION public.enforce_single_active_slot()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NEW.is_active = true THEN
    UPDATE public.game_snapshots
       SET is_active = false
     WHERE user_id = NEW.user_id
       AND id <> NEW.id
       AND is_active = true;
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_enforce_single_active_slot ON public.game_snapshots;
CREATE TRIGGER trg_enforce_single_active_slot
  AFTER INSERT OR UPDATE OF is_active ON public.game_snapshots
  FOR EACH ROW
  WHEN (NEW.is_active = true)
  EXECUTE FUNCTION public.enforce_single_active_slot();
