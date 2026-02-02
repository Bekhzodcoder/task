// TipTap JSON format
export interface TipTapContent {
  type: string
  content?: TipTapContent[]
  text?: string
  marks?: Array<{ type: string; attrs?: Record<string, any> }>
  attrs?: Record<string, any>
}

export interface AnswerOption {
  id: string
  text: string
  isCorrect: boolean
}

export interface Question {
  id: string
  stem: TipTapContent // Main question content
  options: AnswerOption[]
  explanation?: TipTapContent // Shown only after check
}

export interface QuestionCardState {
  selectedAnswer: string | null
  isChecked: boolean
  hasError: boolean
  renderError: Error | null
}

export type QuestionCardMode = 'demo' | 'full'
