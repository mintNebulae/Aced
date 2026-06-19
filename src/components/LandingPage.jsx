import { useMemo, useState } from 'react'
import { demoQuestions } from '../data/questions'

export function LandingPage() {
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [selectedOption, setSelectedOption] = useState('')

  const activeQuestion = demoQuestions[index]
  const finished = index >= demoQuestions.length

  const score = useMemo(() => {
    return demoQuestions.reduce((total, question) => {
      return total + (answers[question.id] === question.correctAnswer ? 1 : 0)
    }, 0)
  }, [answers])

  const handleNext = () => {
    if (!activeQuestion || !selectedOption) return

    setAnswers((current) => ({
      ...current,
      [activeQuestion.id]: selectedOption,
    }))

    setSelectedOption('')
    setIndex((current) => current + 1)
  }

  const resetDemo = () => {
    setAnswers({})
    setSelectedOption('')
    setIndex(0)
  }

  return (
    <section className="mx-auto w-full max-w-6xl space-y-8 p-4 md:p-8">
      <div className="grid gap-6 rounded-2xl border border-slate-800 bg-slate-950/70 p-6 md:grid-cols-2 md:p-8">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">TMUA Elite Engine</p>
          <h2 className="mt-3 text-3xl font-semibold text-white md:text-4xl">
            Precision Practice for Top-Tier Maths Applicants
          </h2>
          <p className="mt-4 text-sm text-slate-300">
            Train across official TMUA domains with smart diagnostics, timing pressure,
            and advanced progress intelligence.
          </p>
        </div>
        <div className="rounded-xl border border-slate-700 bg-slate-900/80 p-4">
          <h3 className="text-lg font-semibold text-white">Try It Free</h3>
          {!finished && activeQuestion ? (
            <div className="mt-3 space-y-3">
              <p className="text-xs text-slate-400">
                Question {index + 1} / {demoQuestions.length}
              </p>
              <p className="text-sm text-slate-200">{activeQuestion.prompt}</p>
              <div className="space-y-2">
                {activeQuestion.options.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSelectedOption(option)}
                    className={`w-full rounded-md border px-3 py-2 text-left text-sm ${
                      selectedOption === option
                        ? 'border-cyan-300 bg-cyan-300/10 text-cyan-100'
                        : 'border-slate-700 text-slate-300'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={handleNext}
                disabled={!selectedOption}
                className="w-full rounded-md bg-cyan-300 px-3 py-2 text-sm font-medium text-slate-950 disabled:opacity-50"
              >
                {index + 1 === demoQuestions.length ? 'Submit Demo' : 'Next Question'}
              </button>
            </div>
          ) : (
            <div className="mt-3 space-y-3 rounded-md border border-emerald-400/50 bg-emerald-500/10 p-4">
              <p className="text-sm text-emerald-200">Demo Complete</p>
              <p className="text-lg font-semibold text-white">
                You scored {score} / {demoQuestions.length}
              </p>
              <button
                type="button"
                onClick={resetDemo}
                className="rounded-md border border-slate-600 px-3 py-2 text-xs text-slate-200"
              >
                Try Again
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
