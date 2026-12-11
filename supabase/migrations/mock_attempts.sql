-- Résultats des mocks par matière (A, B, C, D).
-- Sans cette table, les scores restent enregistrés dans le navigateur (localStorage).

CREATE TABLE IF NOT EXISTS public.mock_attempts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  topic_id TEXT NOT NULL,
  mock_id TEXT NOT NULL CHECK (mock_id IN ('A', 'B', 'C', 'D')),
  correct_answers INTEGER NOT NULL CHECK (correct_answers >= 0),
  total_questions INTEGER NOT NULL CHECK (total_questions > 0),
  score_percentage NUMERIC(5, 2) NOT NULL CHECK (score_percentage BETWEEN 0 AND 100),
  time_taken INTEGER NOT NULL CHECK (time_taken >= 0), -- en secondes
  answers JSONB NOT NULL DEFAULT '[]'::jsonb,
  reading_breakdown JSONB NOT NULL DEFAULT '{}'::jsonb, -- { reading: { correct, total } }
  completed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_mock_attempts_user ON public.mock_attempts(user_id, completed_at DESC);

ALTER TABLE public.mock_attempts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Users read own mock attempts" ON public.mock_attempts;
CREATE POLICY "Users read own mock attempts" ON public.mock_attempts
  FOR SELECT USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users insert own mock attempts" ON public.mock_attempts;
CREATE POLICY "Users insert own mock attempts" ON public.mock_attempts
  FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Si la table a déjà été créée avec une version précédente de ce script :
ALTER TABLE public.mock_attempts ADD COLUMN IF NOT EXISTS reading_breakdown JSONB NOT NULL DEFAULT '{}'::jsonb;
