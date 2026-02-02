'use client'

import React from 'react'

interface ActionBarProps {
  selectedAnswer: string | null
  isChecked: boolean
  isLoading?: boolean
  onCheckAnswer: () => void
  onReset: () => void
}

/**
 * ActionBar component manages user interactions
 * - Check Answer button disabled until answer selected
 * - Shows reset option after check
 * - Handles loading states for API calls
 */
export const ActionBar: React.FC<ActionBarProps> = ({
  selectedAnswer,
  isChecked,
  isLoading = false,
  onCheckAnswer,
  onReset,
}) => {
  const canCheck = selectedAnswer !== null && !isChecked && !isLoading
  const showReset = isChecked

  return (
    <div className="flex gap-3 mt-6 pt-4 border-t border-gray-200">
      <button
        onClick={onCheckAnswer}
        disabled={!canCheck}
        className={`
          px-6 py-2 rounded-lg font-medium transition-all
          ${
            canCheck
              ? 'bg-blue-600 text-white hover:bg-blue-700 active:scale-95'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }
        `}
        aria-label="Check your answer"
      >
        {isLoading ? (
          <span className="flex items-center gap-2">
            <span className="animate-spin">⏳</span>
            Checking...
          </span>
        ) : (
          'Check Answer'
        )}
      </button>

      {showReset && (
        <button
          onClick={onReset}
          className="px-6 py-2 rounded-lg font-medium border-2 border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors"
          aria-label="Reset and try again"
        >
          Reset
        </button>
      )}
    </div>
  )
}
