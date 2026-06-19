import { useAppState } from '../context/useAppState'
import { LandingPage } from './LandingPage'

export function DashboardPage() {
  const { TMUA_TOPICS, topicStats } = useAppState()

  return (
    <section className="space-y-5">
      <LandingPage />
      <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {TMUA_TOPICS.map((topic) => {
          const stats = topicStats[topic]
          return (
            <div key={topic} className="rounded-lg border border-slate-800 bg-slate-900/70 p-4">
              <p className="text-xs uppercase tracking-[0.08em] text-slate-400">{topic}</p>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
                <div>
                  <p className="text-slate-500">Attempts</p>
                  <p className="text-slate-100">{stats.attempts}</p>
                </div>
                <div>
                  <p className="text-slate-500">Correct</p>
                  <p className="text-emerald-300">{stats.correct}</p>
                </div>
                <div>
                  <p className="text-slate-500">Avg sec</p>
                  <p className="text-cyan-300">
                    {stats.attempts ? Math.round(stats.totalSeconds / stats.attempts) : 0}
                  </p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
