import { useMemo } from 'react'
import { useAppState } from '../context/useAppState'

const PIE_COLORS = {
  Solved: '#34d399',
  Attempted: '#f97316',
  Unsolved: '#64748b',
}

const createPieSlices = (counts) => {
  const total = Object.values(counts).reduce((sum, value) => sum + value, 0) || 1
  let cumulative = 0

  return Object.entries(counts).map(([label, value]) => {
    const start = cumulative / total
    cumulative += value
    const end = cumulative / total

    const startAngle = 2 * Math.PI * start - Math.PI / 2
    const endAngle = 2 * Math.PI * end - Math.PI / 2

    const x1 = 100 + 90 * Math.cos(startAngle)
    const y1 = 100 + 90 * Math.sin(startAngle)
    const x2 = 100 + 90 * Math.cos(endAngle)
    const y2 = 100 + 90 * Math.sin(endAngle)
    const largeArc = end - start > 0.5 ? 1 : 0

    return {
      label,
      value,
      path: `M 100 100 L ${x1} ${y1} A 90 90 0 ${largeArc} 1 ${x2} ${y2} Z`,
    }
  })
}

export function AnalyticsPage() {
  const { practiceQuestions, statusOf, topicStats, TMUA_TOPICS } = useAppState()

  const statusCounts = useMemo(() => {
    return practiceQuestions.reduce(
      (acc, question) => {
        const status = statusOf(question.id)
        if (status === 'Solved') acc.Solved += 1
        else if (status === 'Attempted') acc.Attempted += 1
        else acc.Unsolved += 1
        return acc
      },
      { Solved: 0, Attempted: 0, Unsolved: 0 },
    )
  }, [practiceQuestions, statusOf])

  const pieSlices = createPieSlices(statusCounts)

  const topicRows = TMUA_TOPICS.map((topic) => {
    const stats = topicStats[topic]
    const avgSeconds = stats.attempts ? stats.totalSeconds / stats.attempts : 0
    const accuracy = stats.attempts ? (stats.correct / stats.attempts) * 100 : 0

    return {
      topic,
      avgSeconds,
      accuracy,
    }
  })

  const maxAvgSeconds = Math.max(...topicRows.map((row) => row.avgSeconds), 1)

  return (
    <section className="grid gap-4 xl:grid-cols-2">
      <article className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
        <h2 className="text-lg font-semibold text-white">Chart A · Status Distribution</h2>
        <p className="text-xs text-slate-400">Topics Practiced by Solved / Attempted / Unsolved</p>

        <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row sm:items-start">
          <svg viewBox="0 0 200 200" className="h-52 w-52" role="img" aria-label="Status distribution pie chart">
            {pieSlices.map((slice) => (
              <path key={slice.label} d={slice.path} fill={PIE_COLORS[slice.label]} />
            ))}
            <circle cx="100" cy="100" r="40" fill="#0f172a" />
          </svg>
          <ul className="space-y-2 text-sm text-slate-200">
            {Object.entries(statusCounts).map(([label, value]) => (
              <li key={label} className="flex items-center gap-2">
                <span
                  className="inline-block h-3 w-3 rounded-sm"
                  style={{ backgroundColor: PIE_COLORS[label] }}
                />
                {label}: {value}
              </li>
            ))}
          </ul>
        </div>
      </article>

      <article className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
        <h2 className="text-lg font-semibold text-white">Chart B · Performance by Topic</h2>
        <p className="text-xs text-slate-400">Average Seconds vs Accuracy Percentage</p>

        <svg viewBox="0 0 760 360" className="mt-4 w-full" role="img" aria-label="Performance metrics bar chart">
          {topicRows.map((row, index) => {
            const x = 20 + index * 104
            const avgHeight = (row.avgSeconds / maxAvgSeconds) * 160
            const accuracyHeight = (row.accuracy / 100) * 160

            return (
              <g key={row.topic}>
                <rect x={x} y={220 - avgHeight} width="30" height={avgHeight} fill="#22d3ee" rx="4" />
                <rect
                  x={x + 36}
                  y={220 - accuracyHeight}
                  width="30"
                  height={accuracyHeight}
                  fill="#34d399"
                  rx="4"
                />
                <text x={x + 33} y="248" fill="#cbd5e1" fontSize="9" textAnchor="middle">
                  T{index + 1}
                </text>
              </g>
            )
          })}
          <line x1="10" x2="750" y1="220" y2="220" stroke="#334155" />
        </svg>
        <p className="mt-3 text-xs text-slate-400">Cyan = Avg Seconds · Green = Accuracy %</p>
      </article>
    </section>
  )
}
