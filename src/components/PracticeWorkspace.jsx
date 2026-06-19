import { useEffect, useState } from 'react'

export function PracticeWorkspace({ question, onClose, onFinalize }) {
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [selectedOption, setSelectedOption] = useState('')
  const [isFinalized, setIsFinalized] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)

  useEffect(() => {
    if (isFinalized) return undefined

    const timer = window.setInterval(() => {
      setElapsedSeconds((current) => current + 1)
    }, 1000)

    return () => window.clearInterval(timer)
  }, [isFinalized])

  const handleFinalize = () => {
    if (!selectedOption || isFinalized) return
    const correctness = onFinalize(question, selectedOption, elapsedSeconds)
    setIsCorrect(correctness)
    setIsFinalized(true)
  }

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-slate-950/85 p-4">
      <div className="w-full max-w-3xl rounded-xl border border-slate-700 bg-slate-950 p-5 shadow-2xl">
        <div className="mb-4 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">Focused Workspace</p>
            <h3 className="mt-1 text-lg font-semibold text-white">{question.topic}</h3>
          </div>
          <div className="rounded-md border border-cyan-400/50 px-3 py-1 text-sm text-cyan-200">
            {elapsedSeconds}s
          </div>
        </div>

        <p className="text-sm text-slate-200">{question.prompt}</p>

        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {question.options.map((option) => (
            <button
              key={option}
              type="button"
              disabled={isFinalized}
              onClick={() => setSelectedOption(option)}
              className={`rounded-md border p-3 text-left text-sm ${
                selectedOption === option
                  ? 'border-cyan-300 bg-cyan-400/10 text-cyan-100'
                  : 'border-slate-700 text-slate-300'
              } disabled:opacity-70`}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={handleFinalize}
            disabled={!selectedOption || isFinalized}
            className="rounded-md bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950 disabled:opacity-50"
          >
            Finalize Response
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border border-slate-700 px-4 py-2 text-sm text-slate-200"
          >
            Close Workspace
          </button>
        </div>

        {isFinalized && (
          <div className="mt-4 rounded-md border border-slate-700 bg-slate-900/90 p-3">
            {isCorrect ? (
              <p className="text-sm text-emerald-300">Correct. Great job.</p>
            ) : (
              <details open className="text-sm text-rose-200">
                <summary className="cursor-pointer font-medium text-rose-300">
                  Incorrect — view step-by-step explanation
                </summary>
                <p className="mt-2 whitespace-pre-wrap text-slate-200">{question.explanation}</p>
              </details>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
