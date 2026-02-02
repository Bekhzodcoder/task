'use client'

import React, { useState } from 'react'
import { QuestionCard, Question, QuestionCardMode } from '@/components/question-card'

// Mock question data
const mockQuestions: Question[] = [
  {
    id: 'q1',
    stem: {
      type: 'doc',
      content: [
        {
          type: 'paragraph',
          content: [
            { type: 'text', text: 'Solve the equation: ' },
            {
              type: 'mathInline',
              attrs: { formula: '2x + 5 = 13' },
            },
          ],
        },
      ],
    },
    options: [
      { id: 'opt1', text: 'x = 2', isCorrect: false },
      { id: 'opt2', text: 'x = 4', isCorrect: true },
      { id: 'opt3', text: 'x = 6', isCorrect: false },
      { id: 'opt4', text: 'x = 8', isCorrect: false },
    ],
    explanation: {
      type: 'doc',
      content: [
        {
          type: 'paragraph',
          content: [
            { type: 'text', text: 'To solve ' },
            { type: 'mathInline', attrs: { formula: '2x + 5 = 13' } },
            { type: 'text', text: ', we subtract 5 from both sides:' },
          ],
        },
        {
          type: 'mathDisplay',
          attrs: { formula: '2x = 8' },
        },
        {
          type: 'paragraph',
          content: [
            { type: 'text', text: 'Then divide by 2:' },
          ],
        },
        {
          type: 'mathDisplay',
          attrs: { formula: 'x = 4' },
        },
      ],
    },
  },
  {
    id: 'q2',
    stem: {
      type: 'doc',
      content: [
        {
          type: 'heading',
          attrs: { level: 3 },
          content: [{ type: 'text', text: 'Biology: Photosynthesis' }],
        },
        {
          type: 'paragraph',
          content: [
            { type: 'text', text: 'What is the primary product of photosynthesis that plants use for energy?' },
          ],
        },
      ],
    },
    options: [
      { id: 'opt1', text: 'Carbon Dioxide', isCorrect: false },
      { id: 'opt2', text: 'Glucose', isCorrect: true },
      { id: 'opt3', text: 'Oxygen', isCorrect: false },
      { id: 'opt4', text: 'Nitrogen', isCorrect: false },
    ],
    explanation: {
      type: 'doc',
      content: [
        {
          type: 'paragraph',
          content: [
            { type: 'text', text: 'Photosynthesis is the process by which plants convert light energy into chemical energy stored in glucose. The glucose is then used by plants as their primary energy source for growth and metabolism. While oxygen is also produced as a byproduct, the primary product that plants use for energy is glucose.' },
          ],
        },
      ],
    },
  },
  {
    id: 'q3',
    stem: {
      type: 'doc',
      content: [
        {
          type: 'paragraph',
          content: [
            { type: 'text', text: 'This is a very long question that tests how the UI handles extended text content. ' },
            { type: 'text', text: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.' },
          ],
        },
        {
          type: 'paragraph',
          content: [
            { type: 'text', text: 'What was the first thing mentioned?' },
          ],
        },
      ],
    },
    options: [
      { id: 'opt1', text: 'Long questions', isCorrect: true },
      { id: 'opt2', text: 'Exceptions', isCorrect: false },
      { id: 'opt3', text: 'Labor', isCorrect: false },
      { id: 'opt4', text: 'Exercitation', isCorrect: false },
    ],
  },
  {
    id: 'q4',
    stem: {
      type: 'doc',
      content: [
        {
          type: 'paragraph',
          content: [
            { type: 'text', text: 'This question has no explanation defined.' },
          ],
        },
      ],
    },
    options: [
      { id: 'opt1', text: 'Option A', isCorrect: true },
      { id: 'opt2', text: 'Option B', isCorrect: false },
    ],
  },
]

export default function DemoPage() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [mode, setMode] = useState<QuestionCardMode>('full')
  const [results, setResults] = useState<Array<{ questionId: string; answer: string; correct: boolean }>>([])

  const currentQuestion = mockQuestions[currentIndex]

  const handleAnswerSubmit = (answer: string, isCorrect: boolean) => {
    setResults((prev) => [
      ...prev,
      {
        questionId: currentQuestion.id,
        answer,
        correct: isCorrect,
      },
    ])
  }

  const handleNext = () => {
    if (currentIndex < mockQuestions.length - 1) {
      setCurrentIndex(currentIndex + 1)
    }
  }

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">QuestionCard Component Demo</h1>
          <p className="text-gray-600 mb-6">
            Frontend test component showcasing robust state management, edge case handling, and demo mode support
          </p>

          {/* Controls */}
          <div className="flex gap-4 flex-wrap mb-6">
            <div className="flex gap-2">
              <button
                onClick={() => setMode('full')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  mode === 'full'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                }`}
              >
                Full Mode
              </button>
              <button
                onClick={() => setMode('demo')}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  mode === 'demo'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                }`}
              >
                Demo Mode
              </button>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handlePrev}
                disabled={currentIndex === 0}
                className="px-4 py-2 rounded-lg font-medium bg-gray-200 text-gray-800 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                ← Previous
              </button>
              <span className="px-4 py-2 text-gray-700 font-medium">
                Question {currentIndex + 1} of {mockQuestions.length}
              </span>
              <button
                onClick={handleNext}
                disabled={currentIndex === mockQuestions.length - 1}
                className="px-4 py-2 rounded-lg font-medium bg-gray-200 text-gray-800 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Next →
              </button>
            </div>
          </div>
        </div>

        {/* Question Card */}
        <div className="mb-8">
          <QuestionCard
            key={currentQuestion.id}
            question={currentQuestion}
            mode={mode}
            onAnswerSubmit={handleAnswerSubmit}
            onUpgradeClick={() => alert('Upgrade to see full explanations!')}
          />
        </div>

        {/* Edge Cases Info */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
          <h2 className="font-bold text-blue-900 mb-3">Test Cases & Features:</h2>
          <ul className="space-y-2 text-sm text-blue-900">
            <li>✓ <strong>Q1:</strong> Formula rendering with KaTeX support</li>
            <li>✓ <strong>Q2:</strong> Standard MCQ with rich explanation</li>
            <li>✓ <strong>Q3:</strong> Long text handling with scroll container</li>
            <li>✓ <strong>Q4:</strong> Missing explanation graceful fallback</li>
            <li>✓ <strong>Demo Mode:</strong> Explanation blur + upgrade CTA</li>
            <li>✓ <strong>Fast Clicks:</strong> Duplicate submission prevention</li>
            <li>✓ <strong>State Reset:</strong> Automatic on question change</li>
          </ul>
        </div>

        {/* Results Log */}
        {results.length > 0 && (
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="font-bold text-gray-900 mb-4">Answer History</h2>
            <div className="space-y-2">
              {results.map((result, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <span className={`text-lg ${result.correct ? 'text-green-600' : 'text-red-600'}`}>
                    {result.correct ? '✓' : '✗'}
                  </span>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900">{result.questionId}</p>
                  </div>
                  <span className={`text-xs font-semibold px-2 py-1 rounded ${result.correct ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {result.correct ? 'Correct' : 'Incorrect'}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
