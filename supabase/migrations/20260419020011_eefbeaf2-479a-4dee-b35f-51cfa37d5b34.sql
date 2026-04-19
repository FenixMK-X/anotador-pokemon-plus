-- ============================================
-- TABLE: game_snapshots (cloud sync of progress)
-- ============================================
CREATE TABLE IF NOT EXISTS public.game_snapshots (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE,
  global_state JSONB NOT NULL DEFAULT '{}'::jsonb,
  regions JSONB NOT NULL DEFAULT '[]'::jsonb,
  battles JSONB NOT NULL DEFAULT '[]'::jsonb,
  tickets JSONB NOT NULL DEFAULT '{}'::jsonb,
  buffs JSONB NOT NULL DEFAULT '{}'::jsonb,
  starter_queue JSONB NOT NULL DEFAULT '[]'::jsonb,
  device_label TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.game_snapshots ENABLE ROW LEVEL SECURITY;

CREATE POLICY "View own snapshot" ON public.game_snapshots
  FOR SELECT TO authenticated USING (auth.uid() = user_id);

CREATE POLICY "Insert own snapshot" ON public.game_snapshots
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Update own snapshot" ON public.game_snapshots
  FOR UPDATE TO authenticated USING (auth.uid() = user_id);

CREATE POLICY "Delete own snapshot" ON public.game_snapshots
  FOR DELETE TO authenticated USING (auth.uid() = user_id);

CREATE TRIGGER update_game_snapshots_updated_at
  BEFORE UPDATE ON public.game_snapshots
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- ============================================
-- TABLE: dual_challenges (final 3-round battle)
-- ============================================
CREATE TABLE IF NOT EXISTS public.dual_challenges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  dual_session_id UUID NOT NULL,
  host_id UUID NOT NULL,
  partner_id UUID NOT NULL,
  -- arrays of 'win' | 'loss' | null per round (length 3)
  host_results JSONB NOT NULL DEFAULT '[null,null,null]'::jsonb,
  partner_results JSONB NOT NULL DEFAULT '[null,null,null]'::jsonb,
  winner_id UUID,
  status TEXT NOT NULL DEFAULT 'active', -- 'active' | 'finished'
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE public.dual_challenges ENABLE ROW LEVEL SECURITY;

CREATE POLICY "View own challenges" ON public.dual_challenges
  FOR SELECT TO authenticated
  USING (auth.uid() = host_id OR auth.uid() = partner_id);

CREATE POLICY "Host creates challenge" ON public.dual_challenges
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = host_id);

CREATE POLICY "Participants update challenge" ON public.dual_challenges
  FOR UPDATE TO authenticated
  USING (auth.uid() = host_id OR auth.uid() = partner_id);

CREATE POLICY "Participants delete challenge" ON public.dual_challenges
  FOR DELETE TO authenticated
  USING (auth.uid() = host_id OR auth.uid() = partner_id);

CREATE TRIGGER update_dual_challenges_updated_at
  BEFORE UPDATE ON public.dual_challenges
  FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE INDEX IF NOT EXISTS idx_dual_challenges_session
  ON public.dual_challenges(dual_session_id);

-- ============================================
-- Realtime
-- ============================================
ALTER TABLE public.friendships REPLICA IDENTITY FULL;
ALTER TABLE public.dual_sessions REPLICA IDENTITY FULL;
ALTER TABLE public.game_snapshots REPLICA IDENTITY FULL;
ALTER TABLE public.dual_challenges REPLICA IDENTITY FULL;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_publication_tables WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'friendships') THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.friendships;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_publication_tables WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'dual_sessions') THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.dual_sessions;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_publication_tables WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'game_snapshots') THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.game_snapshots;
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_publication_tables WHERE pubname = 'supabase_realtime' AND schemaname = 'public' AND tablename = 'dual_challenges') THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE public.dual_challenges;
  END IF;
END $$;