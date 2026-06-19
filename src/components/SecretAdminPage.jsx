import { useState } from 'react'
import { useAppState } from '../context/useAppState'

const difficultyTagClass = {
  Easy: 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40',
  Medium: 'bg-amber-500/15 text-amber-300 border border-amber-500/40',
  Hard: 'bg-rose-500/15 text-rose-300 border border-rose-500/40',
}

const emptyForm = {
  topic: 'Algebra and Functions',
  difficulty: 'Easy',
  prompt: '',
  optionA: '',
  optionB: '',
  optionC: '',
  optionD: '',
  correctAnswer: 'A',
  explanation: '',
}

export function SecretAdminPage() {
  const { TMUA_TOPICS, practiceQuestions, addPracticeQuestion } = useAppState()
  const [form, setForm] = useState(emptyForm)

  const update = (key, value) => {
    setForm((current) => ({ ...current, [key]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!form.prompt.trim()) return

    const optionMap = {
      A: form.optionA,
      B: form.optionB,
      C: form.optionC,
      D: form.optionD,
    }

    addPracticeQuestion({
      topic: form.topic,
      difficulty: form.difficulty,
      prompt: form.prompt,
      options: [form.optionA, form.optionB, form.optionC, form.optionD],
      correctAnswer: optionMap[form.correctAnswer],
      explanation: form.explanation || 'Explanation not provided.',
    })

    setForm({ ...emptyForm, topic: form.topic })
  }

  return (
    <section className="space-y-4">
      <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
        <h2 className="text-xl font-semibold text-white">Secret Admin Ingestion Portal</h2>
        <p className="text-xs text-slate-400">Route: /secret-admin</p>
      </div>

      <form onSubmit={handleSubmit} className="grid gap-3 rounded-xl border border-slate-800 bg-slate-900/70 p-4">
        <div className="grid gap-3 md:grid-cols-2">
          <label className="text-sm text-slate-200">
            Topic
            <select
              value={form.topic}
              onChange={(event) => update('topic', event.target.value)}
              className="mt-1 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2"
            >
              {TMUA_TOPICS.map((topic) => (
                <option key={topic} value={topic}>
                  {topic}
                </option>
              ))}
            </select>
          </label>

          <label className="text-sm text-slate-200">
            Difficulty
            <select
              value={form.difficulty}
              onChange={(event) => update('difficulty', event.target.value)}
              className="mt-1 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2"
            >
              {['Easy', 'Medium', 'Hard'].map((difficulty) => (
                <option key={difficulty} value={difficulty}>
                  {difficulty}
                </option>
              ))}
            </select>
          </label>
        </div>

        <label className="text-sm text-slate-200">
          Question (LaTeX supported)
          <textarea
            value={form.prompt}
            onChange={(event) => update('prompt', event.target.value)}
            className="mt-1 min-h-24 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2"
            placeholder="e.g. Solve: \frac{d}{dx}(x^2)"
          />
        </label>

        <div className="grid gap-3 md:grid-cols-2">
          {['optionA', 'optionB', 'optionC', 'optionD'].map((key, index) => (
            <label key={key} className="text-sm text-slate-200">
              Option {String.fromCharCode(65 + index)}
              <input
                value={form[key]}
                onChange={(event) => update(key, event.target.value)}
                className="mt-1 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2"
              />
            </label>
          ))}
        </div>

        <label className="text-sm text-slate-200">
          Correct Answer
          <select
            value={form.correctAnswer}
            onChange={(event) => update('correctAnswer', event.target.value)}
            className="mt-1 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2"
          >
            {['A', 'B', 'C', 'D'].map((value) => (
              <option key={value} value={value}>
                {value}
              </option>
            ))}
          </select>
        </label>

        <label className="text-sm text-slate-200">
          Detailed Step-by-Step Explanation
          <textarea
            value={form.explanation}
            onChange={(event) => update('explanation', event.target.value)}
            className="mt-1 min-h-20 w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2"
          />
        </label>

        <button type="submit" className="rounded-md bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950">
          Upload Question
        </button>
      </form>

      <div className="overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/70 p-4">
        <table className="w-full min-w-[680px] text-left text-sm text-slate-200">
          <thead>
            <tr className="border-b border-slate-700 text-xs uppercase tracking-[0.08em] text-slate-400">
              <th className="px-2 py-2">ID</th>
              <th className="px-2 py-2">Topic</th>
              <th className="px-2 py-2">Difficulty</th>
              <th className="px-2 py-2">Prompt</th>
            </tr>
          </thead>
          <tbody>
            {practiceQuestions.map((question) => (
              <tr key={question.id} className="border-b border-slate-800 align-top">
                <td className="px-2 py-2 text-xs text-slate-400">{question.id}</td>
                <td className="px-2 py-2">{question.topic}</td>
                <td className="px-2 py-2">
                  <span className={`rounded-md px-2 py-1 text-xs ${difficultyTagClass[question.difficulty]}`}>
                    {question.difficulty}
                  </span>
                </td>
                <td className="px-2 py-2 text-xs text-slate-300">{question.prompt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
