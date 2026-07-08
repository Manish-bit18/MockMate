import { useState } from 'react'
import { HiClipboard, HiCheck, HiLightBulb } from 'react-icons/hi'

export default function QuestionCard({ question, index }) {
  const [copied, setCopied] = useState(false)
  const [showHint, setShowHint] = useState(false)

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(question.question || question.text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // fallback
      const textarea = document.createElement('textarea')
      textarea.value = question.question || question.text
      document.body.appendChild(textarea)
      textarea.select()
      document.execCommand('copy')
      document.body.removeChild(textarea)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="card p-5 hover:border-dark-600 transition-all duration-200">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-primary-500/10 rounded-lg flex items-center justify-center border border-primary-500/20">
            <span className="text-sm font-semibold text-primary-400">
              {index + 1}
            </span>
          </div>
          <span className="text-xs font-medium text-dark-400 uppercase tracking-wider">
            {question.topic || question.category || 'General'}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          {question.hint && (
            <button
              onClick={() => setShowHint(!showHint)}
              className={`p-1.5 rounded-lg transition-all duration-200 ${
                showHint
                  ? 'bg-yellow-500/10 text-yellow-400'
                  : 'text-dark-400 hover:text-yellow-400 hover:bg-yellow-500/10'
              }`}
              title="Show hint"
            >
              <HiLightBulb className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={handleCopy}
            className={`p-1.5 rounded-lg transition-all duration-200 ${
              copied
                ? 'bg-green-500/10 text-green-400'
                : 'text-dark-400 hover:text-white hover:bg-dark-700'
            }`}
            title={copied ? 'Copied!' : 'Copy question'}
          >
            {copied ? <HiCheck className="w-4 h-4" /> : <HiClipboard className="w-4 h-4" />}
          </button>
        </div>
      </div>
      <p className="text-dark-100 text-sm leading-relaxed">
        {question.question || question.text}
      </p>
      {showHint && question.hint && (
        <div className="mt-3 p-3 bg-yellow-500/5 border border-yellow-500/10 rounded-xl">
          <p className="text-xs text-yellow-400/80">
            <span className="font-semibold">Hint: </span>
            {question.hint}
          </p>
        </div>
      )}
    </div>
  )
}
