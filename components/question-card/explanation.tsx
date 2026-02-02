'use client'

import React from 'react'
import { TipTapContent } from './types'
import { TipTapRenderer } from './tiptap-renderer'

interface ExplanationProps {
  content?: TipTapContent
  isVisible: boolean
  isDemoMode?: boolean
  onUpgradeClick?: () => void
}

/**
 * Explanation component
 * - Only shows after check (isVisible)
 * - In demo mode: shows blurred content with upgrade CTA
 * - Handles missing explanation gracefully
 */
export const Explanation: React.FC<ExplanationProps> = ({
  content,
  isVisible,
  isDemoMode = false,
  onUpgradeClick,
}) => {
  if (!isVisible) {
    return null
  }

  if (!content) {
    return (
      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <p className="text-sm text-blue-700 font-medium">No explanation available for this question.</p>
      </div>
    )
  }

  if (isDemoMode) {
    return (
      <div className="relative">
        <div className="blur-md pointer-events-none">
          <div className="p-4 bg-indigo-50 rounded-lg border border-indigo-200">
            <TipTapRenderer content={content} className="text-sm" />
          </div>
        </div>

        <div className="absolute inset-0 flex items-center justify-center rounded-lg bg-black/20 backdrop-blur-sm">
          <div className="text-center">
            <p className="text-sm font-semibold text-gray-900 mb-3">Upgrade to see full explanations</p>
            <button
              onClick={onUpgradeClick}
              className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
            >
              Upgrade Now
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
      <h3 className="text-sm font-bold text-indigo-900 mb-3">Explanation</h3>
      <div className="text-indigo-900">
        <TipTapRenderer content={content} className="text-sm" />
      </div>
    </div>
  )
}
