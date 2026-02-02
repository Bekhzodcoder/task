# QuestionCard Component Architecture

## Overview
A production-ready React component for rendering quiz questions with TipTap content, KaTeX formula support, and robust state management. Handles edge cases like fast clicks, API failures, and demo mode restrictions.

---

## Part 1: Component Structure

### Component Tree
```
QuestionCard (root, state management)
├── QuestionStem
│   └── TipTapRenderer
│       └── KaTeXFormula (with error boundary)
├── AnswerOptions
│   └── OptionButton (per option)
├── ActionBar
│   ├── CheckAnswer button
│   └── Reset button
└── Explanation (conditional, only after check)
    └── TipTapRenderer
```

### State Architecture

**Local State (QuestionCardState)**
```typescript
{
  selectedAnswer: string | null      // User's selected option ID
  isChecked: boolean                 // Whether answer was submitted
  hasError: boolean                  // Render error occurred
  renderError: Error | null          // Error object for display
}
```

**Component-Level State**
- `isLoading`: boolean - Prevents concurrent submissions
- `lastSubmittedId`: string | null - Prevents race conditions

### State Lifecycle

| Event | selectedAnswer | isChecked | Action |
|-------|---|---|---|
| Mount | null | false | - |
| User selects option | ID | false | Update selectedAnswer |
| User clicks check | ID | false→true | Submit, set isChecked |
| User resets | null | false | Clear all state |
| Question changes | null | false | Auto-reset all state |

---

## Part 2: Logic Flow (Pseudocode)

### State Machine
```
[Initial] 
  → user clicks option
  → [OptionSelected]
  → user clicks check
  → [Checking] (API call)
  → [Checked] (show explanation)
  → user clicks reset
  → [Initial]

// OR on new question at any state
  → [Initial] (auto-reset)
```

### Pseudocode

```javascript
// 1. INIT
state = {
  selectedAnswer: null,
  isChecked: false,
  hasError: false,
  renderError: null
}
isLoading = false
lastSubmittedId = null

// 2. SELECT ANSWER
onSelectAnswer(optionId):
  if isChecked:
    return  // Prevent change after check
  selectedAnswer = optionId

// 3. CHECK ANSWER
onCheckAnswer():
  if not selectedAnswer:
    return  // Button disabled
  
  if isChecked:
    return  // Already checked
  
  if isLoading:
    return  // Prevent double-submit
  
  isLoading = true
  currentSubmissionId = `${questionId}-${selectedAnswer}`
  
  if lastSubmittedId === currentSubmissionId:
    return  // Duplicate detected
  
  lastSubmittedId = currentSubmissionId
  
  try:
    // API call (simulated 500ms)
    await delay(500)
    
    // Check if question changed during request
    if lastSubmittedId !== currentSubmissionId:
      return  // Question changed, abort
    
    isChecked = true
    isCorrect = options.find(opt => opt.id === selectedAnswer).isCorrect
    
    onAnswerSubmit(selectedAnswer, isCorrect)
  catch err:
    hasError = true
    renderError = err
  finally:
    isLoading = false

// 4. RESET
onReset():
  selectedAnswer = null
  isChecked = false
  hasError = false
  renderError = null

// 5. QUESTION CHANGE (automatic)
useEffect(() => {
  if questionId !== previousQuestionId:
    onReset()  // Auto-reset all state
}, [questionId])
```

### Disabled States

```javascript
// Check Answer button
disableCheckAnswer = (
  !selectedAnswer ||  // No selection
  isChecked ||        // Already checked
  isLoading           // API in progress
)

// Reset button  
showReset = isChecked

// Answer options buttons
disableOptions = isChecked || isLoading
```

---

## Part 3: Edge Cases & UX Handling

### 1. **Missing Explanation**
- Display: "No explanation available for this question."
- Styling: Light blue info box
- Demo mode: Still shows upgrade CTA

### 2. **Formula-Only Content**
- TipTapRenderer processes `mathDisplay` nodes
- Fallback: Raw formula text in error state
- Loading: Async KaTeX script injection

### 3. **Very Long Text**
- QuestionStem: `max-h-96 overflow-y-auto` 
- Explanation: No max-height, normal scroll
- Line breaks: `break-words` on all text nodes

### 4. **KaTeX Error**
- Error boundary: Catch in KaTeXFormula component
- Display: Red error box with formula text
- Fallback: "Formula error" message
- Script load failure: "KaTeX unavailable"

### 5. **User Changes Answer After Check**
- Current UX: **Locked** - Options disabled after check
- Alternative UX: Could allow re-selection + reset button
- Current approach: Prevent confusion about scoring

### 6. **Demo Mode**
- Explanation: Blurred with `blur-md pointer-events-none`
- Overlay: Semi-transparent black with backdrop blur
- CTA: "Upgrade to see full explanations" button
- Visual: Clear call-to-action to upgrade

### 7. **Fast Clicks**
- Scenario: User clicks check, then changes question mid-request
- Prevention: 
  - `lastSubmittedId` tracks submission identity
  - `questionId` changes trigger state reset
  - Race condition: Discard response if question changed
- Result: State stays clean, no stale data

### 8. **API Failure During Check**
- State: `hasError = true`, `renderError = err`
- Display: Red error box with message + "Try Again" button
- Recovery: Click "Try Again" resets state to initial

---

## File Structure

```
components/question-card/
├── index.tsx              # Main component (221 lines)
├── types.ts              # TypeScript interfaces (31 lines)
├── tiptap-renderer.tsx   # Content renderer (191 lines)
├── question-stem.tsx     # Question display (42 lines)
├── answer-options.tsx    # Option selection (102 lines)
├── explanation.tsx       # Explanation panel (71 lines)
├── action-bar.tsx        # Button controls (66 lines)
└── ARCHITECTURE.md       # This file
```

---

## Usage Example

```typescript
import { QuestionCard, Question } from '@/components/question-card'

const question: Question = {
  id: 'q1',
  stem: {
    type: 'doc',
    content: [
      {
        type: 'paragraph',
        content: [
          { type: 'text', text: 'What is 2 + 2?' },
        ],
      },
    ],
  },
  options: [
    { id: '1', text: '3', isCorrect: false },
    { id: '2', text: '4', isCorrect: true },
  ],
  explanation: {
    type: 'doc',
    content: [
      {
        type: 'paragraph',
        content: [
          { type: 'text', text: '2 + 2 = 4' },
        ],
      },
    ],
  },
}

export default function App() {
  return (
    <QuestionCard
      question={question}
      mode="full"
      onAnswerSubmit={(answer, isCorrect) => {
        console.log(`Answered: ${answer}, Correct: ${isCorrect}`)
      }}
      onUpgradeClick={() => {
        // Handle upgrade action
      }}
    />
  )
}
```

---

## Performance Considerations

1. **Memoization**: Components use `useCallback` for stable references
2. **Re-renders**: State updates only affect necessary subtree
3. **KaTeX**: Lazy-loaded via CDN, not bundled
4. **Scrolling**: Long content uses `overflow-y-auto` with smooth scroll

---

## Testing Scenarios

- ✅ Select option → Check → See explanation
- ✅ Select option → Reset → Select different option
- ✅ Question change during API call → State resets
- ✅ Fast double-click check → Only first processed
- ✅ API error → Show error, allow retry
- ✅ Formula error → Show fallback text
- ✅ Demo mode → Blur explanation + show upgrade CTA
- ✅ No explanation → Show fallback message
- ✅ Long text → Render with scrolling
