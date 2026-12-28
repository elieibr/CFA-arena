export * from './database'

// Lignes Supabase réellement lues par les pages (database.ts date d'avant les migrations
// d'abonnement et de série). Seules les colonnes utilisées sont typées.
export interface ProfileRow {
  id: string
  username: string | null
  is_pro?: boolean | null
  subscription_status?: string | null
  current_streak?: number | null
}

export interface TopicProgressRow {
  topic_id: string
  questions_attempted: number
  questions_correct: number
}

export interface QuestionHistoryRow {
  answered_at: string
  time_taken: number | null
}

// Application types
export interface CFAQuestion {
  question: string
  optionA: string
  optionB: string
  optionC: string
  optionD: string
  correctAnswer: 'A' | 'B' | 'C' | 'D'
  explanation: string
  detailedExplanation?: string
  topic: string
  difficulty?: 'easy' | 'medium' | 'hard'
}

export interface UserProfile {
  id: string
  username: string
  fullName: string | null
  avatarUrl: string | null
  bio: string | null
  totalPoints: number
  eloRating: number
  league: 'bronze' | 'silver' | 'gold' | 'diamond' | 'master'
  isPublic: boolean
  showStats: boolean
  rank?: number
}

export interface TopicProgress {
  topicId: string
  questionsAttempted: number
  questionsCorrect: number
  totalTimeSpent: number
  pointsEarned: number
  successRate: number
  rank?: number
}
