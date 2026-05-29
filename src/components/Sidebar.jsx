import { UserCheck, Rocket, TrendingUp } from 'lucide-react'

const navItems = [
  { id: 'hire',    label: 'Hire',    icon: UserCheck },
  { id: 'onboard', label: 'Onboard', icon: Rocket },
  { id: 'grow',    label: 'Grow',    icon: TrendingUp },
]

export default function Sidebar({ activeTab, setActiveTab, onAbout }) {
  return (
    <aside
      className="hidden lg:flex flex-col flex-shrink-0 h-full"
      style={{
        width: 240,
        background: '#080808',
        borderRight: '1px solid #1a1a1a',
      }}
    >
      {/* Red top accent bar */}
      <div style={{ height: 3, background: 'var(--color-accent)', flexShrink: 0 }} />

      <div className="p-6">
        <h1 style={{ fontSize: 22, color: '#ffffff', marginBottom: 1, letterSpacing: '-0.3px' }}>
          Meridian
        </h1>
        <p style={{ fontSize: 10, color: 'var(--color-text-tertiary)', marginBottom: 20, textTransform: 'uppercase', letterSpacing: '0.12em' }}>
          Talent AI Suite
        </p>

        <div style={{ height: 1, background: '#1e1e1e', marginBottom: 16 }} />

        <nav className="flex flex-col gap-0.5">
          {navItems.map(({ id, label, icon: Icon }) => {
            const active = activeTab === id
            return (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className="flex items-center gap-3 px-3 py-2.5 text-left w-full"
                style={{
                  borderLeft: active ? '3px solid var(--color-accent)' : '3px solid transparent',
                  color: active ? '#ffffff' : 'var(--color-text-secondary)',
                  background: active ? 'rgba(229,9,20,0.08)' : 'transparent',
                  transition: 'all 200ms ease-out',
                  fontWeight: active ? 500 : 400,
                  fontSize: 14,
                  borderRadius: '0 3px 3px 0',
                }}
              >
                <Icon size={15} />
                {label}
              </button>
            )
          })}
        </nav>
      </div>

      <div className="mt-auto p-6 flex flex-col gap-2">
        <button
          onClick={onAbout}
          className="text-left hover:opacity-80 transition-opacity"
          style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}
        >
          About this project
        </button>
        <span style={{ fontSize: 11, color: '#333333' }}>Powered by Claude</span>
      </div>
    </aside>
  )
}
