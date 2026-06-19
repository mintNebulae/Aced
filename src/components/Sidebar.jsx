import { useAppState } from '../context/useAppState'

const NAV_ITEMS = [
  { label: 'Dashboard', path: '/' },
  { label: 'Practice Bank', path: '/practice', restricted: true },
  { label: 'Analytics', path: '/analytics', restricted: true },
]

export function Sidebar({ onRestrictedClick }) {
  const {
    path,
    navigate,
    isAuthenticated,
    isPremium,
    setIsAuthenticated,
    setIsPremium,
  } = useAppState()

  const handleNav = (item) => {
    if (item.restricted && !isAuthenticated) {
      onRestrictedClick()
      return
    }

    navigate(item.path)
  }

  const toggleAuth = () => {
    if (isAuthenticated) {
      setIsAuthenticated(false)
      setIsPremium(false)
      return
    }

    setIsAuthenticated(true)
  }

  return (
    <aside className="w-full border-b border-slate-800 bg-slate-950/95 p-3 md:min-h-screen md:w-64 md:border-b-0 md:border-r md:p-5">
      <div className="mb-6 flex items-center justify-between md:block">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-cyan-300">TMUA Prep</p>
          <h1 className="mt-2 text-xl font-semibold text-slate-100">Aced</h1>
        </div>
        <button
          type="button"
          onClick={toggleAuth}
          className="rounded-md border border-slate-700 px-3 py-1.5 text-xs text-slate-200 hover:border-cyan-300"
        >
          {isAuthenticated ? 'Log Out' : 'Login'}
        </button>
      </div>

      <nav className="space-y-2">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.path}
            type="button"
            onClick={() => handleNav(item)}
            className={`w-full rounded-md border px-3 py-2 text-left text-sm transition ${
              path === item.path
                ? 'border-cyan-300 bg-cyan-400/10 text-cyan-100'
                : 'border-slate-800 text-slate-300 hover:border-slate-600'
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="mt-5 rounded-lg border border-slate-800 bg-slate-900/80 p-3 text-xs text-slate-300">
        <p className="mb-2 font-semibold text-slate-100">Membership</p>
        <p>{isAuthenticated ? (isPremium ? 'Premium' : 'Free Tier') : 'Guest Visitor'}</p>
        {isAuthenticated && !isPremium && (
          <button
            type="button"
            onClick={() => setIsPremium(true)}
            className="mt-3 w-full rounded-md bg-gradient-to-r from-cyan-400 to-blue-500 px-3 py-2 font-medium text-slate-950"
          >
            Upgrade to Premium
          </button>
        )}
      </div>
    </aside>
  )
}
