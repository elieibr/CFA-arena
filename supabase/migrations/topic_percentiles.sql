-- Percentile par matière et précision agrégée par question.
--
-- Deux fonctions en SECURITY DEFINER : elles lisent tout `question_history` (que la RLS réserve
-- normalement à son propriétaire), mais ne renvoient jamais de ligne ni de score d'un autre
-- utilisateur, seulement un résultat agrégé.
--
-- Une question est identifiée par (topic_id, question_text) : `question_history` n'a pas d'id de
-- question. Seule la première tentative de chaque utilisateur sur chaque question compte.
--
-- Aucune table n'est modifiée. À exécuter une fois dans le SQL Editor de Supabase.

-- ---------------------------------------------------------------------------
-- 1) Percentile de l'utilisateur connecté, par matière
--
-- Métrique : taux de réussite à la première tentative sur les questions de la matière.
-- Éligible : au moins 30 questions distinctes répondues dans la matière.
-- Comparaison : seulement s'il y a au moins 30 AUTRES utilisateurs éligibles dans la matière.
-- top_percent = rang / nombre d'éligibles (soi compris), arrondi au supérieur, où
-- rang = 1 + nombre d'utilisateurs éligibles avec un taux strictement supérieur.
--
-- status : 'ok' | 'not_enough_answers' | 'not_enough_peers'
-- Ne renvoie que les matières où l'utilisateur a répondu à au moins une question.
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.get_my_topic_percentiles()
RETURNS TABLE (
  topic_id TEXT,
  answered INTEGER,
  first_try_rate NUMERIC,
  top_percent INTEGER,
  status TEXT
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  WITH my_topics AS (
    SELECT DISTINCT qh.topic_id
    FROM public.question_history qh
    WHERE qh.user_id = auth.uid()
  ),
  first_attempts AS (
    SELECT DISTINCT ON (qh.user_id, qh.topic_id, qh.question_text)
      qh.user_id, qh.topic_id, qh.is_correct
    FROM public.question_history qh
    WHERE qh.topic_id IN (SELECT mt.topic_id FROM my_topics mt)
    ORDER BY qh.user_id, qh.topic_id, qh.question_text, qh.answered_at ASC, qh.id ASC
  ),
  per_user AS (
    SELECT fa.user_id, fa.topic_id,
           COUNT(*)::int AS answered,
           AVG(CASE WHEN fa.is_correct THEN 1.0 ELSE 0.0 END) AS rate
    FROM first_attempts fa
    GROUP BY fa.user_id, fa.topic_id
  ),
  mine AS (
    SELECT pu.* FROM per_user pu WHERE pu.user_id = auth.uid()
  ),
  peers AS (
    SELECT m.topic_id,
           COUNT(pu.user_id) AS n_peers,
           COUNT(pu.user_id) FILTER (WHERE pu.rate > m.rate) AS n_better
    FROM mine m
    LEFT JOIN per_user pu
      ON pu.topic_id = m.topic_id
     AND pu.user_id <> m.user_id
     AND pu.answered >= 30
    GROUP BY m.topic_id
  )
  SELECT
    m.topic_id,
    m.answered,
    ROUND(m.rate * 100, 1),
    CASE
      WHEN m.answered >= 30 AND p.n_peers >= 30
        THEN GREATEST(1, CEIL(100.0 * (p.n_better + 1) / (p.n_peers + 1)))::int
    END,
    CASE
      WHEN m.answered < 30 THEN 'not_enough_answers'
      WHEN p.n_peers < 30 THEN 'not_enough_peers'
      ELSE 'ok'
    END
  FROM mine m
  JOIN peers p ON p.topic_id = m.topic_id
$$;

REVOKE ALL ON FUNCTION public.get_my_topic_percentiles() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_my_topic_percentiles() TO authenticated;

-- ---------------------------------------------------------------------------
-- 2) Précision agrégée d'une question
--
-- Taux de bonnes réponses à la première tentative, tous utilisateurs confondus.
-- Renvoie une ligne vide (NULL) tant que moins de 20 utilisateurs ont répondu : on n'expose
-- jamais un taux calculé sur un petit nombre de personnes.
-- ---------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.get_question_accuracy(p_topic_id TEXT, p_question_text TEXT)
RETURNS TABLE (
  answers INTEGER,
  accuracy NUMERIC
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  WITH first_attempts AS (
    SELECT DISTINCT ON (qh.user_id) qh.is_correct
    FROM public.question_history qh
    WHERE qh.topic_id = p_topic_id
      AND qh.question_text = p_question_text
    ORDER BY qh.user_id, qh.answered_at ASC, qh.id ASC
  ),
  agg AS (
    SELECT COUNT(*)::int AS n,
           AVG(CASE WHEN fa.is_correct THEN 1.0 ELSE 0.0 END) AS rate
    FROM first_attempts fa
  )
  SELECT a.n, ROUND(a.rate * 100, 0)
  FROM agg a
  WHERE auth.uid() IS NOT NULL
    AND a.n >= 20
$$;

REVOKE ALL ON FUNCTION public.get_question_accuracy(TEXT, TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_question_accuracy(TEXT, TEXT) TO authenticated;

-- ---------------------------------------------------------------------------
-- Optionnel, quand le volume grandit (crée un index, ne modifie aucune donnée) :
-- CREATE INDEX IF NOT EXISTS idx_question_history_topic_question
--   ON public.question_history (topic_id, question_text, user_id, answered_at);
-- ---------------------------------------------------------------------------
