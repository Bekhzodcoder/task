'use client'

import React from 'react'
import { AnswerOption } from './types'

interface AnswerOptionsProps {
  options: AnswerOption[]
  selectedAnswer: string | null
  isChecked: boolean
  isDisabled?: boolean
  onSelect: (optionId: string) => void
}

/**
 * AnswerOptions component renders selectable answer options
 * - Highlights selected option
 * - Shows correct/incorrect state after check
 * - Disables selection after check (if desired UX)
 */
export const AnswerOptions: React.FC<AnswerOptionsProps> = ({
  options,
  selectedAnswer,
  isChecked,
  isDisabled = false,
  onSelect,
}) => {
  return (
    <div className="space-y-3 mb-6">
      <p className="text-sm font-semibold text-gray-600 mb-3">Select your answer:</p>
      {options.map((option) => {
        const isSelected = selectedAnswer === option.id
        const isCorrect = option.isCorrect

        // Determine state after check
        let bgColor = 'bg-white hover:bg-gray-50'
        let borderColor = 'border-gray-200'
        let textColor = 'text-gray-900'

        if (isSelected) {
          if (isChecked) {
            // After check: highlight correct/incorrect
            if (isCorrect) {
              bgColor = 'bg-green-50 hover:bg-green-100'
              borderColor = 'border-green-500'
              textColor = 'text-green-900'
            } else {
              bgColor = 'bg-red-50 hover:bg-red-100'
              borderColor = 'border-red-500'
              textColor = 'text-red-900'
            }
          } else {
            // Before check: just highlight selected
            bgColor = 'bg-blue-50 hover:bg-blue-100'
            borderColor = 'border-blue-300'
          }
        } else if (isChecked && isCorrect) {
          // Show correct answer even if not selected (user got it wrong)
          bgColor = 'bg-green-50 hover:bg-green-100'
          borderColor = 'border-green-500'
          textColor = 'text-green-900'
        }

        return (
          <button
            key={option.id}
            onClick={() => !isDisabled && !isChecked && onSelect(option.id)}
            disabled={isDisabled || isChecked}
            className={`
              w-full p-4 text-left rounded-lg border-2 transition-colors
              ${bgColor} ${borderColor} ${textColor}
              ${isDisabled || isChecked ? 'cursor-not-allowed opacity-75' : 'cursor-pointer'}
              focus:outline-none focus:ring-2 focus:ring-blue-500
            `}
            aria-pressed={isSelected}
            aria-label={`Answer option: ${option.text}`}
          >
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 mt-1">
                <div
                  className={`
                    w-5 h-5 rounded-full border-2 flex items-center justify-center
                    ${isSelected ? 'border-blue-500 bg-blue-500' : 'border-gray-300'}
                  `}
                >
                  {isSelected && <div className="w-2 h-2 bg-white rounded-full" />}
                </div>
              </div>
              <span className="flex-1">{option.text}</span>
              {isChecked && isCorrect && (
                <span className="text-sm font-bold text-green-700 ml-auto flex items-center gap-1">
                  <span>✓</span>
                  {isSelected ? 'Correct!' : 'Correct Answer'}
                </span>
              )}
              {isChecked && isSelected && !isCorrect && (
                <span className="text-sm font-bold text-red-700 ml-auto flex items-center gap-1">
                  <span>✗</span>
                  Incorrect
                </span>
              )}
            </div>
          </button>
        )
      })}
    </div>
  )
}
