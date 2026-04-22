-- ============================================================
-- 1. dual_sessions: field-level enforcement via BEFORE UPDATE trigger
-- ============================================================
CREATE OR REPLACE FUNCTION public.enforce_dual_session_update()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  -- Immutable identity columns
  IF NEW.host_id IS DISTINCT FROM OLD.host_id
     OR NEW.partner_id IS DISTINCT FROM OLD.partner_id
     OR NEW.region_id IS DISTINCT FROM OLD.region_id
     OR NEW.difficulty IS DISTINCT FROM OLD.difficulty
     OR NEW.variant IS DISTINCT FROM OLD.variant
     OR NEW.created_at IS DISTINCT FROM OLD.created_at THEN
    RAISE EXCEPTION 'Cannot modify identity columns of a dual session';
  END IF;

  -- Each participant may only mutate their own progress fields.
  IF auth.uid() = OLD.host_id THEN
    IF NEW.partner_lives IS DISTINCT FROM OLD.partner_lives
       OR NEW.partner_completed_battles IS DISTINCT FROM OLD.partner_completed_battles THEN
      RAISE EXCEPTION 'Host cannot modify partner progress';
    END IF;
  ELSIF auth.uid() = OLD.partner_id THEN
    IF NEW.host_lives IS DISTINCT FROM OLD.host_lives
       OR NEW.host_completed_battles IS DISTINCT FROM OLD.host_completed_battles THEN
      RAISE EXCEPTION 'Partner cannot modify host progress';
    END IF;
  ELSE
    RAISE EXCEPTION 'Only participants may update this dual session';
  END IF;

  -- Status: only allow whitelisted transitions
  IF NEW.status IS DISTINCT FROM OLD.status
     AND NEW.status NOT IN ('pending', 'active', 'finished', 'cancelled', 'rejected') THEN
    RAISE EXCEPTION 'Invalid dual session status: %', NEW.status;
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_enforce_dual_session_update ON public.dual_sessions;
CREATE TRIGGER trg_enforce_dual_session_update
  BEFORE UPDATE ON public.dual_sessions
  FOR EACH ROW EXECUTE FUNCTION public.enforce_dual_session_update();


-- ============================================================
-- 2. dual_challenges (3-round): only own results + server-derived winner
-- ============================================================
CREATE OR REPLACE FUNCTION public.enforce_dual_challenge_update()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  host_wins INT := 0;
  partner_wins INT := 0;
  i INT;
BEGIN
  IF NEW.host_id IS DISTINCT FROM OLD.host_id
     OR NEW.partner_id IS DISTINCT FROM OLD.partner_id
     OR NEW.dual_session_id IS DISTINCT FROM OLD.dual_session_id THEN
    RAISE EXCEPTION 'Cannot modify identity columns of a dual challenge';
  END IF;

  IF auth.uid() = OLD.host_id THEN
    IF NEW.partner_results IS DISTINCT FROM OLD.partner_results THEN
      RAISE EXCEPTION 'Host cannot modify partner results';
    END IF;
  ELSIF auth.uid() = OLD.partner_id THEN
    IF NEW.host_results IS DISTINCT FROM OLD.host_results THEN
      RAISE EXCEPTION 'Partner cannot modify host results';
    END IF;
  ELSE
    RAISE EXCEPTION 'Only participants may update this challenge';
  END IF;

  -- Server-derive winner & status from final results — ignore any client-supplied values.
  IF NEW.status = 'finished' OR (
    jsonb_array_length(NEW.host_results) = 3
    AND jsonb_array_length(NEW.partner_results) = 3
    AND NOT (NEW.host_results::text LIKE '%null%')
    AND NOT (NEW.partner_results::text LIKE '%null%')
  ) THEN
    FOR i IN 0..2 LOOP
      IF NEW.host_results->>i = 'win' THEN host_wins := host_wins + 1; END IF;
      IF NEW.partner_results->>i = 'win' THEN partner_wins := partner_wins + 1; END IF;
    END LOOP;
    NEW.status := 'finished';
    IF host_wins > partner_wins THEN
      NEW.winner_id := OLD.host_id;
    ELSIF partner_wins > host_wins THEN
      NEW.winner_id := OLD.partner_id;
    ELSE
      NEW.winner_id := NULL;
    END IF;
  ELSE
    -- Not finished yet → forbid client from setting winner/finished
    NEW.status := 'active';
    NEW.winner_id := OLD.winner_id;
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_enforce_dual_challenge_update ON public.dual_challenges;
CREATE TRIGGER trg_enforce_dual_challenge_update
  BEFORE UPDATE ON public.dual_challenges
  FOR EACH ROW EXECUTE FUNCTION public.enforce_dual_challenge_update();


-- ============================================================
-- 3. dual_battle_challenges (1-round per battle): same model
-- ============================================================
CREATE OR REPLACE FUNCTION public.enforce_dual_battle_challenge_update()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  effective_host_result TEXT;
  effective_partner_result TEXT;
BEGIN
  IF NEW.host_id IS DISTINCT FROM OLD.host_id
     OR NEW.partner_id IS DISTINCT FROM OLD.partner_id
     OR NEW.dual_session_id IS DISTINCT FROM OLD.dual_session_id
     OR NEW.battle_id IS DISTINCT FROM OLD.battle_id THEN
    RAISE EXCEPTION 'Cannot modify identity columns of a battle challenge';
  END IF;

  -- Each participant only writes their own result; rewarded can only flip false→true once.
  IF auth.uid() = OLD.host_id THEN
    IF NEW.partner_result IS DISTINCT FROM OLD.partner_result THEN
      RAISE EXCEPTION 'Host cannot set partner_result';
    END IF;
  ELSIF auth.uid() = OLD.partner_id THEN
    IF NEW.host_result IS DISTINCT FROM OLD.host_result THEN
      RAISE EXCEPTION 'Partner cannot set host_result';
    END IF;
  ELSE
    RAISE EXCEPTION 'Only participants may update this battle challenge';
  END IF;

  -- Validate result values
  IF NEW.host_result IS NOT NULL AND NEW.host_result NOT IN ('win', 'loss') THEN
    RAISE EXCEPTION 'Invalid host_result';
  END IF;
  IF NEW.partner_result IS NOT NULL AND NEW.partner_result NOT IN ('win', 'loss') THEN
    RAISE EXCEPTION 'Invalid partner_result';
  END IF;

  -- rewarded: only winner can set true, and only when status='finished'; cannot revert.
  IF NEW.rewarded IS DISTINCT FROM OLD.rewarded THEN
    IF OLD.rewarded = true THEN
      RAISE EXCEPTION 'rewarded already set';
    END IF;
    IF NEW.rewarded = true AND (OLD.status <> 'finished' OR OLD.winner_id IS NULL OR auth.uid() <> OLD.winner_id) THEN
      RAISE EXCEPTION 'Only the winner of a finished challenge may claim reward';
    END IF;
  END IF;

  -- Server-derive winner & status when both results are set.
  effective_host_result := NEW.host_result;
  effective_partner_result := NEW.partner_result;
  IF effective_host_result IS NOT NULL AND effective_partner_result IS NOT NULL THEN
    NEW.status := 'finished';
    IF effective_host_result = 'win' AND effective_partner_result <> 'win' THEN
      NEW.winner_id := OLD.host_id;
    ELSIF effective_partner_result = 'win' AND effective_host_result <> 'win' THEN
      NEW.winner_id := OLD.partner_id;
    ELSE
      NEW.winner_id := NULL;
    END IF;
  ELSE
    -- Not yet complete: ignore any client-supplied winner/status
    NEW.status := 'active';
    NEW.winner_id := OLD.winner_id;
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_enforce_dual_battle_challenge_update ON public.dual_battle_challenges;
CREATE TRIGGER trg_enforce_dual_battle_challenge_update
  BEFORE UPDATE ON public.dual_battle_challenges
  FOR EACH ROW EXECUTE FUNCTION public.enforce_dual_battle_challenge_update();


-- ============================================================
-- 4. Realtime topic restriction: only participants can subscribe
--    to dual-challenge:<sessionId> and dual-battle:<sessionId>:*
-- ============================================================
DROP POLICY IF EXISTS "Authenticated can read own realtime topics" ON realtime.messages;
CREATE POLICY "Authenticated can read own realtime topics"
  ON realtime.messages FOR SELECT
  TO authenticated
  USING (
    extension = 'postgres_changes'
    OR (extension IN ('broadcast', 'presence') AND (
      topic = 'dual:' || auth.uid()::text
      OR topic = 'friends:' || auth.uid()::text
      OR topic LIKE 'user:' || auth.uid()::text || ':%'
      OR (
        topic LIKE 'dual-challenge:%'
        AND EXISTS (
          SELECT 1 FROM public.dual_sessions ds
          WHERE ds.id::text = split_part(topic, ':', 2)
            AND (ds.host_id = auth.uid() OR ds.partner_id = auth.uid())
        )
      )
      OR (
        topic LIKE 'dual-battle:%'
        AND EXISTS (
          SELECT 1 FROM public.dual_sessions ds
          WHERE ds.id::text = split_part(topic, ':', 2)
            AND (ds.host_id = auth.uid() OR ds.partner_id = auth.uid())
        )
      )
      OR (
        topic LIKE 'pending-dual:%'
        AND EXISTS (
          SELECT 1 FROM public.dual_sessions ds
          WHERE ds.id::text = split_part(topic, ':', 2)
            AND (ds.host_id = auth.uid() OR ds.partner_id = auth.uid())
        )
      )
    ))
  );