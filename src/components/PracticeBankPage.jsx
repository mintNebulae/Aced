import { useState } from 'react'
import { useAppState } from '../context/useAppState'
import { PracticeWorkspace } from './PracticeWorkspace'
import { StatusDropdown } from './StatusDropdown'

const badgeClassByDifficulty = {
  Easy: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40',
  Medium: 'bg-amber-500/15 text-amber-300 border-amber-500/40',
  Hard: 'bg-rose-500/15 text-rose-300 border-rose-500/40',
}

export function PracticeBankPage() {
  const {
    TMUA_TOPICS,
    questionsByTopic,
    isAuthenticated,
    isPremium,
    isTopicLocked,
    getDailyEasyQuestion,
    statusOf,
    setManualStatus,
    submitPracticeAnswer,
  } = useAppState()
  const [activeQuestion, setActiveQuestion] = useState(null)

  const openWorkspace = (question) => setActiveQuestion(question)

  const finalizeAnswer = (question, selectedOption, elapsedSeconds) => {
    return submitPracticeAnswer({ question, selectedOption, elapsedSeconds })
  }

  return (
    <section className="space-y-4">
      <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
        <h2 className="text-xl font-semibold text-white">Practice Bank</h2>
        <p className="mt-1 text-sm text-slate-300">
          {isAuthenticated && !isPremium
            ? 'Free tier: one random Easy question per topic every 24 hours.'
            : 'Select a question and launch the focused workspace.'}
        </p>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        {TMUA_TOPICS.map((topic) => {
          const locked = isTopicLocked(topic)
          const topicQuestions = questionsByTopic[topic]
          const visibleQuestions =
            isAuthenticated && !isPremium ? [getDailyEasyQuestion(topic)].filter(Boolean) : topicQuestions

          return (
            <article key={topic} className="rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <h3 className="text-sm font-semibold uppercase tracking-[0.08em] text-cyan-200">{topic}</h3>
              {locked ? (
                <div className="mt-3 rounded-lg border border-slate-600 bg-slate-800/70 p-4 backdrop-blur-md">
                  <p className="text-sm text-slate-200">
                    Upgrade to Premium to Unlock Medium & Hard Content.
                  </p>
                </div>
              ) : (
                <div className="mt-3 space-y-3">
                  {visibleQuestions.length === 0 && (
                    <p className="text-xs text-slate-400">No questions available.</p>
                  )}
                  {visibleQuestions.map((question) => {
                    const status = statusOf(question.id)
                    return (
                      <div
                        key={question.id}
                        className="rounded-lg border border-slate-700 bg-slate-950/60 p-3"
                      >
                        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`rounded-md border px-2 py-1 text-xs ${badgeClassByDifficulty[question.difficulty]}`}
                          >
                            {question.difficulty}
                          </span>
                          <StatusDropdown
                            currentStatus={status}
                            onChange={(nextStatus) => setManualStatus(question.id, nextStatus)}
                          />
                        </div>
                        <p className="text-sm text-slate-200">{question.prompt}</p>
                        <button
                          type="button"
                          onClick={() => openWorkspace(question)}
                          className="mt-3 rounded-md border border-cyan-400/40 px-3 py-1.5 text-xs text-cyan-200"
                        >
                          Open Workspace
                        </button>
                      </div>
                    )
                  })}
                </div>
              )}
            </article>
          )
        })}
      </div>

      {activeQuestion && (
        <PracticeWorkspace
          question={activeQuestion}
          onClose={() => setActiveQuestion(null)}
          onFinalize={finalizeAnswer}
        />
      )}
    </section>
  )
}
