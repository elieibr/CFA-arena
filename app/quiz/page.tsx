'use client'

import { useState, useEffect, useRef, Suspense } from 'react'
import { createBrowserClient } from '@supabase/ssr'
import { curriculum } from '@/data/curriculum'
import { questionBank } from '@/data/question-bank'
import { FREE_ACCESS, FREE_QUESTION_LIMIT } from '@/lib/access'
import { useRouter, useSearchParams } from 'next/navigation'
import Exhibit from '@/components/mock/Exhibit'
import type { Exhibit as ExhibitData } from '@/data/mocks/types'

interface Question {
  id: string
  topic_id: string
  question_text: string
  option_a: string
  option_b: string
  option_c: string
  correct_answer: string
  explanation: string
  difficulty: number
  // Graphiques / tableaux éventuels (même format que les mocks)
  exhibits?: ExhibitData[]
}

interface ShuffledQuestion extends Question {
  shuffledOptions: { letter: string; text: string }[]
  shuffledCorrectAnswer: string
}

// Fisher-Yates shuffle
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

// Shuffle answer options for a question
function shuffleQuestionOptions(question: Question): ShuffledQuestion {
  const options = [
    { letter: 'A', text: question.option_a },
    { letter: 'B', text: question.option_b },
    { letter: 'C', text: question.option_c }
  ]

  const shuffledOptions = shuffleArray(options)

  // Find new letter for correct answer
  const correctOptionText = question[`option_${question.correct_answer.toLowerCase()}` as keyof Question] as string
  const newCorrectLetter = shuffledOptions.find(opt => opt.text === correctOptionText)?.letter || 'A'

  return {
    ...question,
    shuffledOptions,
    shuffledCorrectAnswer: newCorrectLetter
  }
}

// Nombre de réponses autorisées pour un compte gratuit (toutes matières confondues)

// Horodatage courant. Appelé uniquement depuis les handlers et les effets ; le passer par une
// fonction de module évite le faux positif react-hooks/purity sur les fonctions du composant.
function now() {
  return Date.now()
}

function QuizContent() {
  const [questions, setQuestions] = useState<ShuffledQuestion[]>([])
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [isAnswered, setIsAnswered] = useState(false)
  // Précision agrégée de la question affichée (null tant que moins de 20 candidats ont répondu)
  const [questionAccuracy, setQuestionAccuracy] = useState<{ index: number; answers: number; accuracy: number } | null>(null)
  const [timeLeft, setTimeLeftState] = useState(90) // 90 seconds per question
  const timeLeftRef = useRef(90)
  const setTimeLeft = (v: number) => {
    timeLeftRef.current = v
    setTimeLeftState(v)
  }
  const [loading, setLoading] = useState(true)
  const [userId, setUserId] = useState<string | null>(null)
  const [sessionStats, setSessionStats] = useState({ correct: 0, incorrect: 0 })
  const [topicComplete, setTopicComplete] = useState(false)
  const [answers, setAnswers] = useState<{[key: number]: 'correct' | 'incorrect'}>({})
  // Début de la question affichée (horodatage, jamais affiché : une ref suffit)
  const questionStartTime = useRef(0)
  const [hitFreeLimit, setHitFreeLimit] = useState(false)
  // Limite gratuite : ref (et non state) pour que les handlers clavier/minuteur
  // ne lisent jamais une valeur périmée.
  const freeLimit = useRef<{ isPro: boolean | null; total: number }>({ isPro: null, total: 0 })

  function freeLimitReached() {
    return !FREE_ACCESS && freeLimit.current.isPro === false && freeLimit.current.total >= FREE_QUESTION_LIMIT
  }

  const router = useRouter()
  const searchParams = useSearchParams()
  const topicId = searchParams.get('topic')

  const supabase = createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  )

  async function loadQuiz() {
    const { data: { user } } = await supabase.auth.getUser()
    // Après l'await : changement de matière (topicId) sans setState synchrone dans l'effet
    setLoading(true)

    if (!user) {
      router.push('/login')
      return
    }
    setUserId(user.id)

    // Check if user is Pro
    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('is_pro')
      .eq('id', user.id)
      .maybeSingle()

    // Check total questions attempted across all topics
    const { data: progressRecords, error: progressError } = await supabase
      .from('user_topic_progress')
      .select('questions_attempted')
      .eq('user_id', user.id)

    if (profileError || progressError) {
      // On ne bloque que si on sait avec certitude que l'utilisateur est gratuit
      // et a atteint la limite : en cas d'erreur, ne jamais pénaliser un abonné Pro.
      console.error('Free limit check failed:', profileError || progressError)
      freeLimit.current = { isPro: null, total: 0 }
    } else {
      const totalQuestionsAttempted = (progressRecords || []).reduce(
        (sum, record) => sum + (record.questions_attempted || 0),
        0
      )
      freeLimit.current = { isPro: !!profile?.is_pro, total: totalQuestionsAttempted }

      // If not Pro and reached limit, show paywall
      if (freeLimitReached()) {
        setHitFreeLimit(true)
        setLoading(false)
        return
      }
    }

    // Load ALL questions of the topic
    const allQuestions = questionBank[topicId || ''] || []

    if (allQuestions.length > 0) {
      // Load saved progress, stats, and answers
      const { data: progressData, error: progressError } = await supabase
        .from('user_topic_progress')
        .select('current_question_index, questions_attempted, questions_correct, answers')
        .eq('user_id', user.id)
        .eq('topic_id', topicId)
        .maybeSingle()

      if (progressError) console.error('Progress load failed:', progressError.message)

      // Shuffle answer options for all questions
      const shuffledQuestions = allQuestions.map(q => shuffleQuestionOptions(q))

      // Set all questions and resume from saved index
      setQuestions(shuffledQuestions)
      // Après la dernière question, l'index sauvegardé vaut questions.length : afficher l'écran de fin
      const savedIndex = progressData?.current_question_index || 0
      if (savedIndex >= shuffledQuestions.length) {
        setCurrentQuestionIndex(shuffledQuestions.length - 1)
        setTopicComplete(true)
      } else {
        setCurrentQuestionIndex(savedIndex)
      }

      // Restore session stats from saved progress
      const questionsCorrect = progressData?.questions_correct || 0
      const questionsAttempted = progressData?.questions_attempted || 0
      const questionsIncorrect = questionsAttempted - questionsCorrect

      setSessionStats({
        correct: questionsCorrect,
        incorrect: questionsIncorrect
      })

      // Load answers from database
      setAnswers(progressData?.answers || {})

      // Reset start time for first/current question
      questionStartTime.current = now()

      setLoading(false)
      return
    }

    setLoading(false)
  }

  function handleTimeUp() {
    if (freeLimitReached()) {
      setHitFreeLimit(true)
      return
    }
    setIsAnswered(true)
    setSelectedAnswer(null)
    setSessionStats(prev => ({ ...prev, incorrect: prev.incorrect + 1 }))
    saveAnswer(false, null)
  }

  async function handleAnswerSelect(answer: string) {
    if (isAnswered) return

    // Limite gratuite atteinte pendant la session : pas de réponse supplémentaire
    if (freeLimitReached()) {
      setHitFreeLimit(true)
      return
    }

    setSelectedAnswer(answer)
    setIsAnswered(true)

    const currentQuestion = questions[currentQuestionIndex]
    const isCorrect = answer === currentQuestion.shuffledCorrectAnswer

    if (isCorrect) {
      setSessionStats(prev => ({ ...prev, correct: prev.correct + 1 }))
    } else {
      setSessionStats(prev => ({ ...prev, incorrect: prev.incorrect + 1 }))
    }

    // Update answers state
    setAnswers(prev => ({
      ...prev,
      [currentQuestionIndex]: isCorrect ? 'correct' : 'incorrect'
    }))

    loadQuestionAccuracy(currentQuestionIndex, currentQuestion)
    await saveAnswer(isCorrect, answer)
  }

  async function loadQuestionAccuracy(index: number, q: ShuffledQuestion) {
    setQuestionAccuracy(null)
    const { data, error } = await supabase.rpc('get_question_accuracy', {
      p_topic_id: q.topic_id,
      p_question_text: q.question_text,
    })
    const row = !error && Array.isArray(data) ? data[0] : null
    if (row && row.accuracy !== null) {
      setQuestionAccuracy({ index, answers: row.answers, accuracy: Number(row.accuracy) })
    }
  }

  async function saveAnswer(isCorrect: boolean, answer: string | null) {
    if (!userId) return

    const currentQuestion = questions[currentQuestionIndex]

    // Calculate actual time spent on this question (in seconds)
    const timeSpent = Math.round((now() - questionStartTime.current) / 1000)

    // Save to question_history
    await supabase.from('question_history').insert({
      user_id: userId,
      topic_id: currentQuestion.topic_id,
      question_text: currentQuestion.question_text,
      user_answer: answer || 'TIMEOUT',
      correct_answer: currentQuestion.correct_answer,
      is_correct: isCorrect,
      time_taken: 90 - timeLeft,
      time_spent: timeSpent,
      difficulty: currentQuestion.difficulty === 1 ? 'easy' : currentQuestion.difficulty === 2 ? 'medium' : 'hard',
    })

    // Update user_topic_progress - save next question index and answers
    const { data: existingProgress } = await supabase
      .from('user_topic_progress')
      .select('*')
      .eq('user_id', userId)
      .eq('topic_id', currentQuestion.topic_id)
      .maybeSingle()

    const nextQuestionIndex = currentQuestionIndex + 1

    // Build updated answers object
    const existingAnswers = existingProgress?.answers || {}
    const updatedAnswers = {
      ...existingAnswers,
      [currentQuestionIndex]: isCorrect ? 'correct' : 'incorrect'
    }

    if (existingProgress) {
      await supabase
        .from('user_topic_progress')
        .update({
          questions_attempted: existingProgress.questions_attempted + 1,
          questions_correct: existingProgress.questions_correct + (isCorrect ? 1 : 0),
          current_question_index: nextQuestionIndex,
          last_practiced_at: new Date().toISOString(),
          answers: updatedAnswers
        })
        .eq('user_id', userId)
        .eq('topic_id', currentQuestion.topic_id)
    } else {
      await supabase.from('user_topic_progress').insert({
        user_id: userId,
        topic_id: currentQuestion.topic_id,
        questions_attempted: 1,
        questions_correct: isCorrect ? 1 : 0,
        current_question_index: nextQuestionIndex,
        answers: updatedAnswers
      })
    }

    // Garder le compteur de la limite gratuite à jour (même logique que questions_attempted)
    freeLimit.current.total += 1

    // If incorrect, add to spaced repetition
    if (!isCorrect) {
      await supabase.from('spaced_repetition_cards').insert({
        user_id: userId,
        topic_id: currentQuestion.topic_id,
        question_text: currentQuestion.question_text,
        question_data: {
          id: currentQuestion.id,
          question_text: currentQuestion.question_text,
          option_a: currentQuestion.option_a,
          option_b: currentQuestion.option_b,
          option_c: currentQuestion.option_c,
          correct_answer: currentQuestion.correct_answer,
          explanation: currentQuestion.explanation,
          difficulty: currentQuestion.difficulty,
          exhibits: currentQuestion.exhibits ?? [],
        },
        difficulty: currentQuestion.difficulty === 1 ? 'easy' : currentQuestion.difficulty === 2 ? 'medium' : 'hard',
        next_review_date: new Date(now() + 24 * 60 * 60 * 1000).toISOString()
      })
    }
  }

  function handleNextQuestion() {
    if (freeLimitReached()) {
      setHitFreeLimit(true)
      return
    }
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
      setSelectedAnswer(null)
      setIsAnswered(false)
      setTimeLeft(90)
      questionStartTime.current = now() // Reset start time for next question
    } else {
      // Topic complete - last question reached
      setTopicComplete(true)
    }
  }

  async function handleRestartTopic() {
    if (userId && topicId) {
      // Reset progress to 0
      await supabase
        .from('user_topic_progress')
        .update({ current_question_index: 0 })
        .eq('user_id', userId)
        .eq('topic_id', topicId)
    }

    // Reload quiz from beginning
    setTopicComplete(false)
    setCurrentQuestionIndex(0)
    setSessionStats({ correct: 0, incorrect: 0 })
    setSelectedAnswer(null)
    setIsAnswered(false)
    setTimeLeft(90)
    questionStartTime.current = now() // Reset start time for restarted quiz
  }

  function handleQuestionNavigation(index: number) {
    if (freeLimitReached()) {
      setHitFreeLimit(true)
      return
    }
    // Navigate to specific question
    setCurrentQuestionIndex(index)
    setSelectedAnswer(null)
    setIsAnswered(false)
    setTimeLeft(90)
    questionStartTime.current = now() // Reset start time for navigated question
  }

  useEffect(() => {
    // Les setState de loadQuiz() ont lieu après un await (pas de rendu en cascade)
    const run = async () => { await loadQuiz() }
    run()
  }, [topicId])

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (isAnswered) {
        if (e.key === 'Enter') {
          handleNextQuestion()
        }
        return
      }

      if (e.key === '1') {
        handleAnswerSelect('A')
      } else if (e.key === '2') {
        handleAnswerSelect('B')
      } else if (e.key === '3') {
        handleAnswerSelect('C')
      } else if (e.key === 'Enter' && selectedAnswer) {
        // Already selected, confirm
        setIsAnswered(true)
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [isAnswered, selectedAnswer, currentQuestionIndex, questions])

  useEffect(() => {
    if (!isAnswered && questions.length > 0) {
      const timer = setInterval(() => {
        // Le temps restant vit dans une ref : on décide ici (hors updater) si le temps est écoulé,
        // pour ne déclencher l'enregistrement qu'une seule fois.
        const next = Math.max(timeLeftRef.current - 1, 0)
        timeLeftRef.current = next
        setTimeLeft(next)
        if (next === 0) {
          clearInterval(timer)
          handleTimeUp()
        }
      }, 1000)
      return () => clearInterval(timer)
    }
  }, [currentQuestionIndex, isAnswered, questions])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl">Chargement du quiz...</div>
      </div>
    )
  }

  // Paywall screen
  if (hitFreeLimit) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--bg-0)' }}>
        <div style={{ maxWidth: '540px', width: '100%', padding: '24px', textAlign: 'center' }}>
          <div style={{ fontSize: '64px', marginBottom: '24px' }}>🔒</div>
          <h1 style={{ fontSize: '32px', fontWeight: 600, color: 'var(--fg-0)', marginBottom: '12px' }}>
            Vous avez atteint la limite gratuite
          </h1>
          <p style={{ fontSize: '15px', color: 'var(--fg-2)', marginBottom: '40px' }}>
            Vous avez répondu à 100 questions en version gratuite. Passez Pro pour un accès illimité à toutes les questions et fonctionnalités.
          </p>

          {/* Benefits */}
          <div style={{
            background: 'var(--bg-1)',
            border: '1px solid var(--line)',
            borderRadius: 'var(--radius)',
            padding: '24px',
            marginBottom: '32px',
            textAlign: 'left'
          }}>
            <div style={{ fontSize: '13px', fontFamily: 'var(--font-mono)', color: 'var(--fg-3)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '16px' }}>
              CharterPath Pro
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              <li style={{ fontSize: '14px', color: 'var(--fg-1)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ color: 'var(--acc)' }}>✓</span> Accès illimité à toutes les questions
              </li>
              <li style={{ fontSize: '14px', color: 'var(--fg-1)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ color: 'var(--acc)' }}>✓</span> Tous les 10 sujets du CFA Level 1
              </li>
              <li style={{ fontSize: '14px', color: 'var(--fg-1)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ color: 'var(--acc)' }}>✓</span> Examens blancs complets
              </li>
              <li style={{ fontSize: '14px', color: 'var(--fg-1)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ color: 'var(--acc)' }}>✓</span> Statistiques détaillées et progression
              </li>
            </ul>
            <div style={{ marginTop: '20px', fontSize: '24px', fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--acc)' }}>
              7,99€/mois
            </div>
          </div>

          {/* Buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button onClick={() => router.push('/subscription')} className="btn btn-primary" style={{ width: '100%' }}>
              Passer Pro
            </button>
            <button
              onClick={() => router.push(topicId ? `/practice/${topicId}` : '/practice')}
              className="btn btn-ghost"
              style={{ width: '100%' }}
            >
              Retour à la matière
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (questions.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl mb-4" style={{ color: 'var(--fg-2)' }}>Aucune question disponible pour cette matière</p>
          <button
            onClick={() => router.push(topicId ? `/practice/${topicId}` : '/practice')}
            className="btn btn-primary"
          >
            Retour à la matière
          </button>
        </div>
      </div>
    )
  }

  // Topic complete screen
  if (topicComplete) {
    const topic = curriculum.find((t) => t.id === topicId)

    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--bg-0)' }}>
        <div style={{ maxWidth: '540px', width: '100%', padding: '24px', textAlign: 'center' }}>
          <div style={{ fontSize: '64px', marginBottom: '24px' }}>🎯</div>
          <h1 style={{ fontSize: '32px', fontWeight: 600, color: 'var(--fg-0)', marginBottom: '12px' }}>
            Topic complété !
          </h1>
          <p style={{ fontSize: '15px', color: 'var(--fg-2)', marginBottom: '40px' }}>
            Vous avez terminé toutes les {questions.length} questions de {topic?.titleEn}
          </p>

          {/* Stats */}
          <div style={{
            background: 'var(--bg-1)',
            border: '1px solid var(--line)',
            borderRadius: 'var(--radius)',
            padding: '32px',
            marginBottom: '32px'
          }}>
            <div style={{ fontSize: '48px', fontFamily: 'var(--font-mono)', fontWeight: 600, color: 'var(--acc)', marginBottom: '8px' }}>
              {sessionStats.correct}/{sessionStats.correct + sessionStats.incorrect}
            </div>
            <div style={{ fontSize: '13px', color: 'var(--fg-3)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
              Bonnes réponses
            </div>
            <div style={{ marginTop: '24px', fontSize: '15px', color: 'var(--fg-2)' }}>
              Taux de réussite :{' '}
              <span style={{ fontFamily: 'var(--font-mono)', color: 'var(--fg-0)' }}>
                {sessionStats.correct + sessionStats.incorrect > 0
                  ? Math.round((sessionStats.correct / (sessionStats.correct + sessionStats.incorrect)) * 100)
                  : 0}{' '}
                %
              </span>
            </div>
          </div>

          {/* Buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <button onClick={handleRestartTopic} className="btn btn-primary" style={{ width: '100%' }}>
              Recommencer depuis le début
            </button>
            <button
              onClick={() => router.push(topicId ? `/practice/${topicId}` : '/practice')}
              className="btn btn-ghost"
              style={{ width: '100%' }}
            >
              Retour à la matière
            </button>
          </div>
        </div>
      </div>
    )
  }

  const currentQuestion = questions[currentQuestionIndex]
  const topic = curriculum.find((t) => t.id === currentQuestion.topic_id)
  const shownAccuracy = questionAccuracy?.index === currentQuestionIndex ? questionAccuracy : null
  const isTimerUrgent = timeLeft < 30
  const totalAttempted = sessionStats.correct + sessionStats.incorrect
  const successRate = totalAttempted > 0 ? Math.round((sessionStats.correct / totalAttempted) * 100) : 0

  return (
    <div className="quiz-wrap">
      {/* Status strip */}
      <div className="quiz-status">
        <div className="qs-cell">
          <div className="l">MATIÈRE</div>
          <div className="v">
            <span className="acc">{topic?.titleEn?.split(' ')[0] || 'Quiz'}</span>
          </div>
        </div>
        <div className="qs-cell">
          <div className="l">QUESTION</div>
          <div className="v">{currentQuestionIndex + 1} / {questions.length}</div>
        </div>
        <div className="qs-cell">
          <div className="l">PRÉCISION</div>
          <div className="v">
            {sessionStats.correct} / {totalAttempted} · <span className="acc">{successRate}%</span>
          </div>
        </div>
        <div className={`qs-cell timer ${isTimerUrgent ? 'urgent' : ''}`}>
          <div className="l">CHRONO QUESTION</div>
          <div className="v">
            {String(Math.floor(timeLeft / 60)).padStart(2, '0')}:{String(timeLeft % 60).padStart(2, '0')}
            <span style={{ fontSize: '12px', color: 'var(--fg-3)' }}> / 01:30</span>
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="qprog-wrap">
        <div className="qprog-head">
          <span>PROGRESSION</span>
          <span className="right">
            <span><span className="acc">●</span> {sessionStats.correct} CORRECTES</span>
            <span><span className="dn">●</span> {sessionStats.incorrect} INCORRECTES</span>
            <span><span style={{ color: 'var(--fg-2)' }}>●</span> {questions.length - totalAttempted} RESTANTES</span>
          </span>
        </div>
      </div>

      {/* Question Navigation Grid */}
      <div style={{
        maxWidth: '1100px',
        margin: '0 auto 24px',
        padding: '0 24px'
      }}>
        <div style={{
          background: 'var(--bg-1)',
          border: '1px solid var(--line)',
          borderRadius: '12px',
          padding: '20px'
        }}>
          <div style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '11px',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            color: 'var(--fg-3)',
            marginBottom: '12px',
            fontWeight: 500
          }}>
            NAVIGATION QUESTIONS
          </div>
          <div className="quiz-nav-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, 24px)',
            gap: '8px'
          }}>
            {questions.map((_, idx) => {
              const answerStatus = answers[idx]
              const isCurrent = idx === currentQuestionIndex

              let bgColor = '#2a3340' // Gray - not answered
              if (answerStatus === 'correct') bgColor = '#00e0c6' // Cyan - correct
              if (answerStatus === 'incorrect') bgColor = '#ef4444' // Red - incorrect

              return (
                <button
                  key={idx}
                  className="quiz-nav-btn"
                  onClick={() => handleQuestionNavigation(idx)}
                  style={{
                    width: '24px',
                    height: '24px',
                    background: bgColor,
                    border: isCurrent ? '2px solid var(--acc)' : '1px solid rgba(255,255,255,0.1)',
                    borderRadius: '4px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '11px',
                    fontWeight: 600,
                    color: answerStatus ? '#07090c' : 'var(--fg-1)',
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: isCurrent ? '0 0 0 3px rgba(0, 224, 198, 0.2)' : 'none'
                  }}
                  onMouseEnter={(e) => {
                    if (!isCurrent) {
                      e.currentTarget.style.transform = 'scale(1.1)'
                      e.currentTarget.style.borderColor = 'var(--acc)'
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isCurrent) {
                      e.currentTarget.style.transform = 'scale(1)'
                      e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
                    }
                  }}
                >
                  {idx + 1}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Question card */}
      <div className="qcard">
        <div className="qhead">
          <div className="qhead-left">
            <span className="qhead-id">Q-{String(currentQuestionIndex + 1).padStart(2, '0')} · {currentQuestion.id}</span>
            <span className="tag">CFA-LIKE</span>
          </div>
          <div className="qhead-left">
            <span className="diff">
              {[...Array(5)].map((_, i) => (
                <span key={i} className={i < currentQuestion.difficulty ? 'on' : ''}></span>
              ))}
            </span>
            <span className="diff-label">
              DIFFICULTÉ · {currentQuestion.difficulty === 1 ? 'FACILE' : currentQuestion.difficulty === 2 ? 'MOYEN' : 'DIFFICILE'}
            </span>
          </div>
        </div>

        <div className="qbody">
          <div className="qsection">
            {topic?.titleEn?.toUpperCase() || 'QUIZ'}
          </div>

          <p className="qstem">
            {currentQuestion.question_text}
          </p>
          {currentQuestion.exhibits?.map((ex, i) => <Exhibit key={i} exhibit={ex} />)}

          <div className="choices">
            {currentQuestion.shuffledOptions.map((option, idx) => {
              const isSelected = selectedAnswer === option.letter
              const isCorrect = option.letter === currentQuestion.shuffledCorrectAnswer

              let className = 'choice'
              if (isAnswered) {
                if (isCorrect) className += ' correct'
                else if (isSelected && !isCorrect) className += ' wrong'
                className += ' disabled'
              } else if (isSelected) {
                className += ' selected'
              }

              return (
                <button
                  key={option.letter}
                  onClick={() => handleAnswerSelect(option.letter)}
                  disabled={isAnswered}
                  className={className}
                >
                  <div className="choice-letter">{option.letter}</div>
                  <div className="choice-text">{option.text}</div>
                  {!isAnswered && <div className="choice-key">{idx + 1}</div>}
                </button>
              )
            })}
          </div>
        </div>

        <div className="qfoot">
          <div className="qfoot-left">
            <button className="btn btn-ghost btn-sm btn-mono">⚑ SIGNALER</button>
          </div>
          <div className="qfoot-right">
            <span className="qfoot-hint">Choisir : <kbd>1</kbd><kbd>2</kbd><kbd>3</kbd> · Valider : <kbd>↵</kbd></span>
            {isAnswered && (
              <button className="btn btn-primary btn-mono" onClick={handleNextQuestion}>
                {currentQuestionIndex < questions.length - 1 ? 'QUESTION SUIVANTE ▸' : 'TERMINER ▸'}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Feedback panel */}
      {isAnswered && (
        <div className={`feedback ${selectedAnswer !== currentQuestion.shuffledCorrectAnswer ? 'wrong' : ''}`}>
          <div className="fb-head">
            <div className="fb-head-left">
              {selectedAnswer === currentQuestion.shuffledCorrectAnswer ? (
                <svg viewBox="0 0 16 16" width="16" height="16" fill="var(--acc)">
                  <path d="M3 8l3 3 7-7-1.4-1.4L6 8.2 4.4 6.6z"/>
                </svg>
              ) : (
                <svg viewBox="0 0 16 16" width="16" height="16" fill="var(--danger)">
                  <path d="M13.5 2.5L8 8 2.5 2.5 2 3l5.5 5.5L2 14l.5.5L8 9l5.5 5.5.5-.5L8.5 8.5 14 3z"/>
                </svg>
              )}
              <span className="fb-verdict">
                {selectedAnswer === currentQuestion.shuffledCorrectAnswer ? 'BONNE RÉPONSE' : 'INCORRECT'} · {currentQuestion.shuffledCorrectAnswer}
              </span>
              <span className="tag mono">{90 - timeLeft}s</span>
            </div>
          </div>
          <div className="fb-body">
            <div className="fb-section">
              <div className="fb-label">EXPLICATION</div>
              <p className="fb-text">
                {currentQuestion.explanation}
              </p>
            </div>

            <div className={shownAccuracy ? 'fb-stats' : 'fb-stats cols-3'}>
              {shownAccuracy && (
                <div title={`Bonnes réponses au premier essai, sur ${shownAccuracy.answers} candidats`}>
                  <div className="v">{shownAccuracy.accuracy}%</div>
                  <div className="l">RÉUSSITE DES CANDIDATS</div>
                </div>
              )}
              <div>
                <div className="v">{90 - timeLeft}s</div>
                <div className="l">TEMPS ÉCOULÉ</div>
              </div>
              <div>
                <div className="v">{currentQuestion.difficulty} / 5</div>
                <div className="l">DIFFICULTÉ</div>
              </div>
              <div>
                <div className="v">{currentQuestionIndex + 1} / {questions.length}</div>
                <div className="l">PROGRESSION</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default function QuizPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center"><div className="text-2xl">Chargement...</div></div>}>
      <QuizContent />
    </Suspense>
  )
}
