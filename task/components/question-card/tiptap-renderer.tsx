'use client'

import React from 'react'
import { TipTapContent } from './types'

interface KaTeXNode {
  formula: string
  display: boolean
}

interface TipTapRendererProps {
  content: TipTapContent
  className?: string
}

/**
 * Renders TipTap JSON content with KaTeX formula support
 * Handles edge cases: missing content, formula errors, long text
 */
export const TipTapRenderer: React.FC<TipTapRendererProps> = ({ content, className = '' }) => {
  if (!content) {
    return <div className="text-gray-400">No content available</div>
  }

  const renderNode = (node: TipTapContent, key: string): React.ReactNode => {
    if (!node) return null

    switch (node.type) {
      case 'doc':
      return (
        <div key={key}>
          {node.content?.map((child, idx) =>
            renderNode(child, `${key}-${idx}`)
          )}
        </div>
      )

      case 'paragraph':
        return (
          <p key={key} className="mb-4 leading-relaxed break-words">
            {node.content?.map((child, idx) => renderNode(child, `${key}-${idx}`))}
          </p>
        )

      case 'text':
        return (
          <span key={key} className="text-foreground">
            {node.text}
          </span>
        )

      case 'hardBreak':
        return <br key={key} />

      case 'heading':
        const level = node.attrs?.level || 1
        const headingClass = {
          1: 'text-2xl font-bold mb-3',
          2: 'text-xl font-bold mb-2',
          3: 'text-lg font-bold mb-2',
        }[level] || 'text-base font-bold mb-2'
        return (
          <div key={key} className={headingClass}>
            {node.content?.map((child, idx) => renderNode(child, `${key}-${idx}`))}
          </div>
        )

      case 'bulletList':
        return (
          <ul key={key} className="list-disc list-inside mb-4 space-y-2">
            {node.content?.map((child, idx) => renderNode(child, `${key}-${idx}`))}
          </ul>
        )

      case 'orderedList':
        return (
          <ol key={key} className="list-decimal list-inside mb-4 space-y-2">
            {node.content?.map((child, idx) => renderNode(child, `${key}-${idx}`))}
          </ol>
        )

      case 'listItem':
        return (
          <li key={key} className="ml-2">
            {node.content?.map((child, idx) => renderNode(child, `${key}-${idx}`))}
          </li>
        )

      case 'codeBlock':
        return (
          <pre key={key} className="bg-gray-900 text-white p-3 rounded-lg mb-4 overflow-auto text-sm">
            <code>{node.text}</code>
          </pre>
        )

      case 'code':
        return (
          <code key={key} className="bg-gray-200 px-2 py-1 rounded text-sm font-mono">
            {node.text}
          </code>
        )

      case 'blockquote':
        return (
          <blockquote key={key} className="border-l-4 border-blue-500 pl-4 italic mb-4 text-gray-600">
            {node.content?.map((child, idx) => renderNode(child, `${key}-${idx}`))}
          </blockquote>
        )

      case 'mathInline':
        return <KaTeXFormula key={key} formula={node.attrs?.formula || ''} display={false} />

      case 'mathDisplay':
        return <KaTeXFormula key={key} formula={node.attrs?.formula || ''} display={true} />

      default:
        return node.content?.map((child, idx) => renderNode(child, `${key}-${idx}`))
    }
  }

  return (
    <div className={`prose prose-sm max-w-none ${className}`}>
      {renderNode(content, 'root')}
    </div>
  )
}

/**
 * KaTeX formula renderer with error boundary
 * Falls back gracefully if KaTeX is unavailable or formula is invalid
 */
const KaTeXFormula: React.FC<{ formula: string; display: boolean }> = ({
  formula,
  display,
}) => {
  const containerRef = React.useRef<HTMLSpanElement | HTMLDivElement>(null)
  const [error, setError] = React.useState<string | null>(null)

  React.useEffect(() => {
    if (!containerRef.current) return

    try {
      const script = document.createElement('script')
      script.src = 'https://cdn.jsdelivr.net/npm/katex@0.16.8/dist/katex.min.js'
      script.async = true

      script.onload = () => {
        try {
          if (window.katex) {
            window.katex.render(formula, containerRef.current!, {
              displayMode: display,
              throwOnError: true,
            })
            setError(null)
          }
        } catch {
          setError('Formula error')
        }
      }

      script.onerror = () => setError('KaTeX unavailable')

      document.head.appendChild(script)
      return () => document.head.removeChild(script)
    } catch {
      setError('Formula error')
    }
  }, [formula, display])

  if (error) {
    return display ? (
      <div className="my-4 text-red-600">{formula}</div>
    ) : (
      <span className="text-red-600">{formula}</span>
    )
  }

  return display ? (
    <div
      ref={containerRef as React.RefObject<HTMLDivElement>}
      className="my-4 text-center"
      style={{ whiteSpace: 'normal' }}
    />
  ) : (
    <span
      ref={containerRef as React.RefObject<HTMLSpanElement>}
      className="inline-block"
      style={{ whiteSpace: 'normal' }}
    />
  )
}


declare global {
  interface Window {
    katex?: any
  }
}
