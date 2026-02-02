'use client'

import React from 'react'
import { TipTapContent } from './types'
import { TipTapRenderer } from './tiptap-renderer'

interface QuestionStemProps {
  content: TipTapContent
  isLoading?: boolean
}

/**
 * QuestionStem component displays the main question content
 * Handles: empty content, formulas only, very long text
 * Edge case: Wraps in overflow container for very long text
 */
export const QuestionStem: React.FC<QuestionStemProps> = ({ content, isLoading = false }) => {
  const hasContent = content && (content.content?.length ?? 0) > 0

  if (isLoading) {
    return (
      <div className="bg-gray-100 h-32 rounded-lg animate-pulse" />
    )
  }

  if (!hasContent) {
    return (
      <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-yellow-800">
        <p className="text-sm font-medium">Question content unavailable</p>
      </div>
    )
  }

  return (
    <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
      <div className="max-h-96 overflow-y-auto pr-2">
        <TipTapRenderer content={content} className="text-base" />
      </div>
    </div>
  )
}
