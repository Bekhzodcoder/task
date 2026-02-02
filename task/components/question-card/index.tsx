'use client'

import React, { useCallback, useEffect, useState } from 'react'
import { Question, QuestionCardState, QuestionCardMode } from './types'
import { QuestionStem } from './question-stem'
import { AnswerOptions } from './answer-options'
import { ActionBar } from './action-bar'
import { Explanation } from './explanation'

interface QuestionCardProps {
  question: Question
  mode?: QuestionCardMode
  onAnswerSubmit?: (answer: string, isCorrect: boolean) => void
  onUpgradeClick?: () => void
}

/**
 * ARCHITECTURE DOCUMENTATION
 *
 * Component Tree:
 * QuestionCard (root)
 * ├── QuestionStem (TipTapRenderer with formulas)
 * ├── AnswerOptions (selectable options)
 * ├── ActionBar (Check/Reset buttons)
 * └── Explanation (shown after check, conditional)
 *
 * State Management:
 * - selectedAnswer: LOCAL - which option user selected (reset on new question)
 * - isChecked: LOCAL - whether answer was submitted (reset on new question)
 * - hasError: LOCAL - render error state (reset on new question)
 * - questionId tracking: ensures state resets on new question
 *
 * Fast Clicks Handling:
 * - isLoading state prevents double-submission
 * - Buttons disabled during submission
 * - Race condition handled via lastSubmittedId tracking
 *
 * Demo Mode:
 * - Explanation blurred with upgrade CTA
 * - Full content hidden until upgrade
 */
export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  mode = 'full',
  onAnswerSubmit,
  onUpgradeClick,
}) => {
  // === STATE ===
  const [state, setState] = useState<QuestionCardState>({
    selectedAnswer: null,
    isChecked: false,
    hasError: false,
    renderError: null,
  })

  const [isLoading, setIsLoading] = useState(false)
  const [lastSubmittedId, setLastSubmittedId] = useState<string | null>(null)

  // === EFFECTS: Reset state when question changes ===
  useEffect(() => {
    // Reset state whenever question ID changes
    console.log('[v0] Question changed to:', question.id, '- resetting state')
    setState({
      selectedAnswer: null,
      isChecked: false,
      hasError: false,
      renderError: null,
    })
    setIsLoading(false)
    setLastSubmittedId(null)
  }, [question.id])

  // === HANDLERS ===
  const handleSelectAnswer = useCallback((optionId: string) => {
    // Prevent selection changes after answer has been checked
    if (state.isChecked || isLoading) {
      console.log('[v0] Answer selection blocked - already checked or loading')
      return
    }
    console.log('[v0] Answer selected:', optionId)
    setState((prev) => ({
      ...prev,
      selectedAnswer: optionId,
    }))
  }, [state.isChecked, isLoading])

  const handleCheckAnswer = useCallback(async () => {
    if (!state.selectedAnswer || state.isChecked) {
      console.log('[v0] Check blocked - no selection or already checked')
      return
    }

    // Prevent duplicate submissions
    if (lastSubmittedId === `${question.id}-${state.selectedAnswer}`) {
      console.log('[v0] Duplicate submission prevented')
      return
    }

    setIsLoading(true)
    const currentSubmissionId = `${question.id}-${state.selectedAnswer}`
    setLastSubmittedId(currentSubmissionId)

    try {
      // Simulate API call with delay
      await new Promise((resolve) => setTimeout(resolve, 500))

      // Check if still valid (question hasn't changed)
      if (lastSubmittedId === currentSubmissionId) {
        const selectedOption = question.options.find((opt) => opt.id === state.selectedAnswer)
        const isCorrect = selectedOption?.isCorrect ?? false

        setState((prev) => ({
          ...prev,
          isChecked: true,
        }))

        console.log('[v0] Answer checked - correct:', isCorrect)

        // Call parent callback
        onAnswerSubmit?.(state.selectedAnswer, isCorrect)
      }
    } catch (err) {
      console.error('[v0] Check answer error:', err)
      setState((prev) => ({
        ...prev,
        hasError: true,
        renderError: err instanceof Error ? err : new Error('Unknown error'),
      }))
    } finally {
      setIsLoading(false)
    }
  }, [state.selectedAnswer, state.isChecked, question.id, question.options, lastSubmittedId, onAnswerSubmit])

  const handleReset = useCallback(() => {
    console.log('[v0] Resetting question state')
    setState({
      selectedAnswer: null,
      isChecked: false,
      hasError: false,
      renderError: null,
    })
  }, [])

  // === RENDER ===
  const isDemoMode = mode === 'demo'
  const selectedOption = question.options.find((opt) => opt.id === state.selectedAnswer)
  const isAnswerCorrect = selectedOption?.isCorrect ?? false

  if (state.hasError && state.renderError) {
    return (
      <div className="p-6 bg-red-50 border-2 border-red-300 rounded-lg">
        <h3 className="font-bold text-red-900 mb-2">An error occurred</h3>
        <p className="text-red-800 text-sm">{state.renderError.message}</p>
        <button
          onClick={handleReset}
          className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 text-sm font-medium"
        >
          Try Again
        </button>
      </div>
    )
  }

  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md border border-gray-200">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-2xl font-bold text-gray-900">Question</h2>
          {isDemoMode && <span className="text-xs font-semibold px-2 py-1 bg-yellow-100 text-yellow-800 rounded">DEMO</span>}
        </div>
        {state.isChecked && (
          <div
            className={`
              text-sm font-semibold px-3 py-1 rounded inline-block
              ${
                isAnswerCorrect
                  ? 'bg-green-100 text-green-800'
                  : 'bg-red-100 text-red-800'
              }
            `}
          >
            {isAnswerCorrect ? '✓ Correct!' : '✗ Incorrect'}
          </div>
        )}
      </div>

      {/* Question Stem */}
      <QuestionStem content={question.stem} />

      {/* Answer Options */}
      <AnswerOptions
        options={question.options}
        selectedAnswer={state.selectedAnswer}
        isChecked={state.isChecked}
        onSelect={handleSelectAnswer}
      />

      {/* Action Bar */}
      <ActionBar
        selectedAnswer={state.selectedAnswer}
        isChecked={state.isChecked}
        isLoading={isLoading}
        onCheckAnswer={handleCheckAnswer}
        onReset={handleReset}
      />

      {/* Explanation (only after check) */}
      {state.isChecked && (
        <div className="mt-6 pt-6 border-t border-gray-200">
          <Explanation
            content={question.explanation}
            isVisible={state.isChecked}
            isDemoMode={isDemoMode}
            onUpgradeClick={onUpgradeClick}
          />
        </div>
      )}
    </div>
  )
}

export * from './types'
export type { QuestionCardProps }
