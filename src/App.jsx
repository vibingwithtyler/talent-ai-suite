import { useState } from 'react'
import { UserCheck, Rocket, TrendingUp } from 'lucide-react'
import Sidebar from './components/Sidebar'
import AboutModal from './components/AboutModal'
import Hire from './pages/Hire'
import Onboard from './pages/Onboard'
import Grow from './pages/Grow'

const navItems = [
  { id: 'hire',    label: 'Hire',    icon: UserCheck },
  { id: 'onboard', label: 'Onboard', icon: Rocket },
  { id: 'grow',    label: 'Grow',    icon: TrendingUp },
]

export default function App() {
  const [activeTab, setActiveTab] = useState('hire')
  const [showAbout, setShowAbout] = useState(false)

  return (
    <div className="flex flex-col lg:flex-row h-screen overflow-hidden" style={{ background: 'var(--color-bg)' }}>
      {/* Mobile top bar */}
      <div
        className="lg:hidden flex items-center gap-1 px-4 py-3 flex-shrink-0"
        style={{ background: 'var(--color-surface)', borderBottom: '1px solid var(--color-border)' }}
      >
        <span style={{ fontFamily: 'DM Serif Display, serif', fontSize: 15, color: 'var(--color-text-primary)', marginRight: 12 }}>
          Meridian
        </span>
        {navItems.map(({ id, label, icon: Icon }) => {
          const active = activeTab === id
          return (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-sm"
              style={{
                color: active ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
                background: active ? 'var(--color-surface-alt)' : 'transparent',
                borderBottom: active ? '2px solid var(--color-accent)' : '2px solid transparent',
                transition: 'all 200ms ease-out',
              }}
            >
              <Icon size={13} />
              {label}
            </button>
          )
        })}
      </div>

      {/* Desktop sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onAbout={() => setShowAbout(true)} />

      {/* Main content */}
      <main className="flex-1 overflow-y-auto p-6 lg:p-10">
        {activeTab === 'hire'    && <Hire />}
        {activeTab === 'onboard' && <Onboard />}
        {activeTab === 'grow'    && <Grow />}
      </main>

      {showAbout && <AboutModal onClose={() => setShowAbout(false)} />}
    </div>
  )
}
