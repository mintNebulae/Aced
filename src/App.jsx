import { useState } from 'react'
import { AnalyticsPage } from './components/AnalyticsPage'
import { AuthModal } from './components/AuthModal'
import { DashboardPage } from './components/DashboardPage'
import { PracticeBankPage } from './components/PracticeBankPage'
import { SecretAdminPage } from './components/SecretAdminPage'
import { Sidebar } from './components/Sidebar'
import { useAppState } from './context/useAppState'

function App() {
  const { path } = useAppState()
  const [showAuthModal, setShowAuthModal] = useState(false)

  const renderPage = () => {
    if (path === '/practice') return <PracticeBankPage />
    if (path === '/analytics') return <AnalyticsPage />
    if (path === '/secret-admin') return <SecretAdminPage />
    return <DashboardPage />
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 md:flex">
      {path !== '/secret-admin' && <Sidebar onRestrictedClick={() => setShowAuthModal(true)} />}
      <main className="flex-1 p-4 md:p-6">{renderPage()}</main>
      <AuthModal open={showAuthModal} onClose={() => setShowAuthModal(false)} />
    </div>
  )
}

export default App
