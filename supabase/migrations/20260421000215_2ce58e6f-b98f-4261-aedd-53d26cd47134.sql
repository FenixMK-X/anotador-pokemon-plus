-- Add a 'cancelled' valid status implicitly (text column, no enum). Index dual_sessions for fast pending lookups.
CREATE INDEX IF NOT EXISTS idx_dual_sessions_status_created ON public.dual_sessions(status, created_at);

-- Add a `times_unlocked` counter to user_trophies and a unique constraint on (user_id, trophy_id) to support upsert-and-increment.
ALTER TABLE public.user_trophies ADD COLUMN IF NOT EXISTS times_unlocked integer NOT NULL DEFAULT 1;

-- Drop any existing duplicates first (keep one row per user/trophy, sum count)
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.table_constraints
    WHERE table_schema='public' AND table_name='user_trophies' AND constraint_type='UNIQUE'
      AND constraint_name='user_trophies_user_id_trophy_id_key'
  ) THEN
    -- Already exists, skip
    NULL;
  ELSE
    -- Collapse duplicates first
    WITH ranked AS (
      SELECT id, user_id, trophy_id,
             ROW_NUMBER() OVER (PARTITION BY user_id, trophy_id ORDER BY unlocked_at) AS rn,
             COUNT(*) OVER (PARTITION BY user_id, trophy_id) AS cnt
      FROM public.user_trophies
    )
    UPDATE public.user_trophies ut
    SET times_unlocked = r.cnt
    FROM ranked r
    WHERE ut.id = r.id AND r.rn = 1;

    DELETE FROM public.user_trophies ut
    USING (
      SELECT id FROM (
        SELECT id, ROW_NUMBER() OVER (PARTITION BY user_id, trophy_id ORDER BY unlocked_at) AS rn
        FROM public.user_trophies
      ) x WHERE rn > 1
    ) d
    WHERE ut.id = d.id;

    ALTER TABLE public.user_trophies ADD CONSTRAINT user_trophies_user_id_trophy_id_key UNIQUE (user_id, trophy_id);
  END IF;
END$$;

-- Allow updates to user_trophies (for incrementing times_unlocked)
DROP POLICY IF EXISTS "Users can update own trophies" ON public.user_trophies;
CREATE POLICY "Users can update own trophies"
  ON public.user_trophies FOR UPDATE
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);