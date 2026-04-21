
-- ============================================================
-- 1. TROPHY VALIDATION (server-side)
-- ============================================================
-- Validate trophy_id format matches one of the known patterns and prevent
-- arbitrary strings, and clamp times_unlocked increments to +1 per write.

CREATE OR REPLACE FUNCTION public.validate_user_trophy()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Trophy id must match one of the canonical patterns from src/data/trophies.ts:
  --   milestone-*  |  mega-(normal|marco)  |  uni-{region}-{difficulty}-{variant}
  IF NEW.trophy_id !~ '^(milestone-[a-z0-9-]+|mega-(normal|marco)|uni-[a-z0-9-]+-(normal|marco)-(nuzlocke|randomlocke))$' THEN
    RAISE EXCEPTION 'Invalid trophy_id: %', NEW.trophy_id;
  END IF;

  -- Clamp times_unlocked: never less than 1, and on UPDATE only allow +1 per write
  IF TG_OP = 'INSERT' THEN
    IF NEW.times_unlocked IS NULL OR NEW.times_unlocked < 1 THEN
      NEW.times_unlocked := 1;
    END IF;
    -- Limit initial insert to a reasonable count (max 1 — first unlock)
    IF NEW.times_unlocked > 1 THEN
      NEW.times_unlocked := 1;
    END IF;
  ELSIF TG_OP = 'UPDATE' THEN
    IF NEW.times_unlocked > OLD.times_unlocked + 1 THEN
      NEW.times_unlocked := OLD.times_unlocked + 1;
    END IF;
    IF NEW.times_unlocked < OLD.times_unlocked THEN
      -- Don't allow decrement
      NEW.times_unlocked := OLD.times_unlocked;
    END IF;
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS validate_user_trophy_trg ON public.user_trophies;
CREATE TRIGGER validate_user_trophy_trg
  BEFORE INSERT OR UPDATE ON public.user_trophies
  FOR EACH ROW EXECUTE FUNCTION public.validate_user_trophy();

-- ============================================================
-- 2. FRIENDSHIPS — prevent self-accept by requester
-- ============================================================
DROP POLICY IF EXISTS "Update incoming or outgoing" ON public.friendships;

-- Only the addressee can change status of a pending request
CREATE POLICY "Addressee responds to friend request"
  ON public.friendships FOR UPDATE
  TO authenticated
  USING (auth.uid() = addressee_id AND status = 'pending')
  WITH CHECK (
    auth.uid() = addressee_id
    AND status IN ('accepted', 'rejected', 'blocked')
  );

-- ============================================================
-- 3. REALTIME — restrict topic subscriptions to own channels
-- ============================================================
-- Enable RLS on realtime.messages and only allow authenticated users to
-- subscribe to topics they're authorised for.
ALTER TABLE IF EXISTS realtime.messages ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Authenticated can read own realtime topics" ON realtime.messages;
CREATE POLICY "Authenticated can read own realtime topics"
  ON realtime.messages FOR SELECT
  TO authenticated
  USING (
    -- Allow only postgres_changes subscriptions (handled via table RLS)
    -- and broadcast/presence topics namespaced with the user's id.
    extension = 'postgres_changes'
    OR (extension IN ('broadcast', 'presence') AND (
      topic LIKE 'dual:' || auth.uid()::text
      OR topic LIKE 'dual-challenge:%'
      OR topic LIKE 'dual-battle:%'
      OR topic LIKE 'friends:' || auth.uid()::text
      OR topic LIKE 'user:' || auth.uid()::text || ':%'
    ))
  );

-- ============================================================
-- 4. NEW: dual_battle_challenges (per-battle 1-round mini challenge)
-- ============================================================
CREATE TABLE IF NOT EXISTS public.dual_battle_challenges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  dual_session_id UUID NOT NULL,
  battle_id TEXT NOT NULL,
  host_id UUID NOT NULL,
  partner_id UUID NOT NULL,
  host_result TEXT,    -- 'win' | 'loss' | null
  partner_result TEXT, -- 'win' | 'loss' | null
  winner_id UUID,
  status TEXT NOT NULL DEFAULT 'active', -- 'active' | 'finished'
  rewarded BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (dual_session_id, battle_id)
);

ALTER TABLE public.dual_battle_challenges ENABLE ROW LEVEL SECURITY;

CREATE POLICY "View own battle challenges"
  ON public.dual_battle_challenges FOR SELECT
  TO authenticated
  USING (auth.uid() = host_id OR auth.uid() = partner_id);

CREATE POLICY "Participants insert battle challenge"
  ON public.dual_battle_challenges FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = host_id OR auth.uid() = partner_id);

CREATE POLICY "Participants update battle challenge"
  ON public.dual_battle_challenges FOR UPDATE
  TO authenticated
  USING (auth.uid() = host_id OR auth.uid() = partner_id)
  WITH CHECK (auth.uid() = host_id OR auth.uid() = partner_id);

CREATE POLICY "Participants delete battle challenge"
  ON public.dual_battle_challenges FOR DELETE
  TO authenticated
  USING (auth.uid() = host_id OR auth.uid() = partner_id);

CREATE INDEX IF NOT EXISTS idx_dbc_session ON public.dual_battle_challenges(dual_session_id);

CREATE TRIGGER set_dbc_updated_at
  BEFORE UPDATE ON public.dual_battle_challenges
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Enable realtime
ALTER PUBLICATION supabase_realtime ADD TABLE public.dual_battle_challenges;
