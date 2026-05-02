ALTER TABLE public.game_snapshots DROP CONSTRAINT IF EXISTS game_snapshots_user_id_key;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint WHERE conname = 'game_snapshots_user_slot_order_key'
  ) THEN
    ALTER TABLE public.game_snapshots
      ADD CONSTRAINT game_snapshots_user_slot_order_key UNIQUE (user_id, slot_order);
  END IF;
END $$;