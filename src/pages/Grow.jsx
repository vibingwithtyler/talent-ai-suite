import { useState } from 'react'
import { ChevronDown, ChevronUp, AlertTriangle, Zap } from 'lucide-react'
import { callClaude } from '../utils/api'
import { GROW_SYSTEM_PROMPT, buildGrowUserPrompt } from '../prompts/growPrompts'
import { openRolesDb, talentPoolDb } from '../mockData/growDb'
import { growResult } from '../mockData/growResult'
import LoadingState from '../components/LoadingState'
import ErrorBanner from '../components/ErrorBanner'

const SECTION_LABEL = {
  fontSize: 11,
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  color: 'var(--color-text-tertiary)',
  marginBottom: 8,
  display: 'block',
}

const READINESS_CONFIG = {
  ready_now:     { label: 'Ready Now',     color: '#22c55e', bg: 'rgba(34,197,94,0.1)'  },
  ready_soon:    { label: 'Ready Soon',    color: '#3b82f6', bg: 'rgba(59,130,246,0.1)' },
  developmental: { label: 'Developmental', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)' },
}

/* ─── Shared tab bar ─────────────────────────────────────────────── */
function Tabs({ active, onChange, tabs }) {
  return (
    <div style={{ display: 'flex', borderBottom: '1px solid var(--color-border)', marginBottom: 28 }}>
      {tabs.map(({ id, label }) => (
        <button key={id} onClick={() => onChange(id)} style={{
          padding: '10px 24px', fontSize: 13,
          fontWeight: active === id ? 500 : 400,
          color: active === id ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
          borderBottom: active === id ? '2px solid var(--color-accent)' : '2px solid transparent',
          marginBottom: -1, background: 'transparent', transition: 'all 200ms ease-out',
        }}>{label}</button>
      ))}
    </div>
  )
}

/* ─── Selectable table ───────────────────────────────────────────── */
function SelectableTable({ columns, rows, selected, onToggle, onToggleAll, rowKey, filter, onFilterChange, filterPlaceholder }) {
  const filtered = filter
    ? rows.filter(r => columns.some(c => String(r[c.key] || '').toLowerCase().includes(filter.toLowerCase())))
    : rows

  const allSelected = filtered.length > 0 && filtered.every(r => selected.has(r[rowKey]))
  const someSelected = filtered.some(r => selected.has(r[rowKey])) && !allSelected

  return (
    <div>
      {onFilterChange && (
        <div style={{ marginBottom: 8 }}>
          <input
            value={filter || ''}
            onChange={e => onFilterChange(e.target.value)}
            placeholder={filterPlaceholder || 'Filter...'}
            style={{
              width: '100%', background: 'var(--color-surface-alt)',
              border: '1px solid var(--color-border)', color: 'var(--color-text-primary)',
              borderRadius: 4, padding: '7px 12px', fontSize: 13,
              fontFamily: 'DM Sans, sans-serif',
            }}
          />
        </div>
      )}
    <div style={{ border: '1px solid var(--color-border)', borderRadius: 6, overflow: 'hidden' }}>
      <div style={{ overflowX: 'auto', maxHeight: 260, overflowY: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
          <thead>
            <tr style={{ background: 'var(--color-surface-alt)', position: 'sticky', top: 0, zIndex: 1 }}>
              <th style={{ width: 40, padding: '10px 12px', borderBottom: '1px solid var(--color-border)' }}>
                <input
                  type="checkbox"
                  checked={allSelected}
                  ref={el => { if (el) el.indeterminate = someSelected }}
                  onChange={() => onToggleAll(filtered.map(r => r[rowKey]))}
                  style={{ accentColor: 'var(--color-accent)', cursor: 'pointer' }}
                />
              </th>
              {columns.map(col => (
                <th key={col.key} style={{
                  textAlign: 'left', padding: '10px 12px 10px 0',
                  color: 'var(--color-text-tertiary)', fontSize: 11,
                  textTransform: 'uppercase', letterSpacing: '0.08em',
                  borderBottom: '1px solid var(--color-border)',
                  whiteSpace: 'nowrap',
                  width: col.width,
                }}>{col.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((row, i) => {
              const isSelected = selected.has(row[rowKey])
              return (
                <tr
                  key={row[rowKey]}
                  onClick={() => onToggle(row[rowKey])}
                  style={{
                    background: isSelected ? 'rgba(229,9,20,0.06)' : 'var(--color-surface)',
                    borderBottom: i < filtered.length - 1 ? '1px solid var(--color-border-subtle)' : 'none',
                    cursor: 'pointer',
                    transition: 'background 150ms ease-out',
                  }}
                  onMouseEnter={e => { if (!isSelected) e.currentTarget.style.background = 'var(--color-surface-alt)' }}
                  onMouseLeave={e => { e.currentTarget.style.background = isSelected ? 'rgba(229,9,20,0.06)' : 'var(--color-surface)' }}
                >
                  <td style={{ padding: '10px 12px', verticalAlign: 'middle' }}>
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => onToggle(row[rowKey])}
                      onClick={e => e.stopPropagation()}
                      style={{ accentColor: 'var(--color-accent)', cursor: 'pointer' }}
                    />
                  </td>
                  {columns.map(col => (
                    <td key={col.key} style={{
                      padding: '10px 12px 10px 0',
                      color: col.primary ? 'var(--color-text-primary)' : 'var(--color-text-secondary)',
                      fontWeight: col.primary ? 500 : 400,
                      verticalAlign: 'middle',
                      whiteSpace: col.wrap ? 'normal' : 'nowrap',
                    }}>
                      {col.badge ? (
                        <span style={{
                          fontSize: 11, padding: '2px 7px', borderRadius: 3,
                          background: 'var(--color-surface-alt)',
                          border: '1px solid var(--color-border)',
                          color: 'var(--color-text-secondary)',
                        }}>{row[col.key]}</span>
                      ) : row[col.key]}
                    </td>
                  ))}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
    </div>
  )
}

/* ─── Analysis mode indicator ────────────────────────────────────── */
function ModeIndicator({ selectedRoles, selectedPeople }) {
  const rCount = selectedRoles.size
  const pCount = selectedPeople.size
  const totalRoles = openRolesDb.length
  const totalPeople = talentPoolDb.length

  let text, color

  if (rCount > 0 && pCount > 0) {
    text = `Targeted analysis — ${rCount} role${rCount !== 1 ? 's' : ''} × ${pCount} employee${pCount !== 1 ? 's' : ''}`
    color = 'var(--color-accent)'
  } else if (rCount > 0) {
    text = `Finding best candidates from all ${totalPeople} employees for ${rCount} selected role${rCount !== 1 ? 's' : ''}`
    color = 'var(--color-info)'
  } else if (pCount > 0) {
    text = `Finding best-fit roles for ${pCount} selected employee${pCount !== 1 ? 's' : ''} across all ${totalRoles} openings`
    color = 'var(--color-info)'
  } else {
    text = `Full analysis — all ${totalRoles} roles × all ${totalPeople} employees`
    color = 'var(--color-text-tertiary)'
  }

  return (
    <div style={{
      fontSize: 12, color, padding: '8px 12px', borderRadius: 4,
      background: 'var(--color-surface-alt)', border: '1px solid var(--color-border)',
    }}>
      {text}
    </div>
  )
}

/* ─── Result components ──────────────────────────────────────────── */
function MatchArc({ value, color }) {
  const r = 20, circ = 2 * Math.PI * r, dash = (value / 100) * circ
  return (
    <div style={{ position: 'relative', width: 50, height: 50, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
      <svg width={50} height={50} style={{ transform: 'rotate(-90deg)', position: 'absolute' }}>
        <circle cx={25} cy={25} r={r} fill="none" stroke="#2e2e2e" strokeWidth={2} />
        <circle cx={25} cy={25} r={r} fill="none" stroke={color} strokeWidth={2}
          strokeDasharray={`${dash} ${circ - dash}`} strokeLinecap="round" />
      </svg>
      <span style={{ fontSize: 11, fontWeight: 600, color, position: 'relative', zIndex: 1 }}>{value}</span>
    </div>
  )
}

function CandidateCard({ candidate }) {
  const [open, setOpen] = useState(false)
  const r = READINESS_CONFIG[candidate.readiness] || READINESS_CONFIG.developmental

  return (
    <div style={{ border: '1px solid var(--color-border)', borderRadius: 6, background: 'var(--color-surface)', overflow: 'hidden' }}>
      <div className="flex items-start gap-4 p-4">
        <MatchArc value={candidate.matchScore} color={r.color} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <span style={{ fontSize: 14, color: 'var(--color-text-primary)', fontWeight: 500 }}>{candidate.name}</span>
            <span style={{ fontSize: 12, color: 'var(--color-text-tertiary)' }}>{candidate.currentRole}</span>
            <span style={{ fontSize: 11, color: r.color, background: r.bg, border: `1px solid ${r.color}40`, borderRadius: 3, padding: '1px 7px' }}>
              {r.label}
            </span>
          </div>
          <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.6, marginBottom: candidate.gaps?.length ? 8 : 0 }}>
            {candidate.rationale}
          </p>
          {candidate.gaps?.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {candidate.gaps.map((gap, i) => (
                <span key={i} style={{ fontSize: 11, color: 'var(--color-text-tertiary)', background: 'var(--color-surface-alt)', border: '1px solid var(--color-border)', borderRadius: 3, padding: '1px 7px' }}>{gap}</span>
              ))}
            </div>
          )}
        </div>
      </div>
      <button onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full px-4 py-2.5"
        style={{ borderTop: '1px solid var(--color-border)', background: 'var(--color-surface-alt)' }}>
        <span style={{ fontSize: 12, color: 'var(--color-text-tertiary)' }}>Suggested conversation opener</span>
        {open ? <ChevronUp size={13} style={{ color: 'var(--color-text-tertiary)' }} />
               : <ChevronDown size={13} style={{ color: 'var(--color-text-tertiary)' }} />}
      </button>
      {open && (
        <div style={{ padding: '10px 16px 14px', borderTop: '1px solid var(--color-border)' }}>
          <blockquote style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.65, fontStyle: 'italic', borderLeft: '3px solid var(--color-accent)', paddingLeft: 12, margin: 0 }}>
            "{candidate.conversationStarter}"
          </blockquote>
        </div>
      )}
    </div>
  )
}

function RoleSection({ role }) {
  const [open, setOpen] = useState(true)
  return (
    <div style={{ border: '1px solid var(--color-border)', borderRadius: 6, overflow: 'hidden' }}>
      <button onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full px-5 py-4"
        style={{ background: 'var(--color-surface-alt)' }}>
        <div className="flex items-center gap-3">
          <span style={{ fontFamily: 'DM Serif Display, serif', fontSize: 15, color: 'var(--color-text-primary)' }}>{role.role}</span>
          <span style={{ fontSize: 12, color: 'var(--color-text-tertiary)' }}>
            {role.topCandidates?.length} candidate{role.topCandidates?.length !== 1 ? 's' : ''}
          </span>
        </div>
        {open ? <ChevronUp size={15} style={{ color: 'var(--color-text-tertiary)' }} />
               : <ChevronDown size={15} style={{ color: 'var(--color-text-tertiary)' }} />}
      </button>
      {open && (
        <div className="flex flex-col gap-3 p-4" style={{ background: 'var(--color-surface)' }}>
          {role.topCandidates?.map((c, i) => <CandidateCard key={i} candidate={c} />)}
        </div>
      )}
    </div>
  )
}

/* ─── Main page ──────────────────────────────────────────────────── */
export default function Grow() {
  const [panel, setPanel]             = useState('input')
  const [selectedRoles, setSelectedRoles]   = useState(new Set())
  const [selectedPeople, setSelectedPeople] = useState(new Set())
  const [roleFilter, setRoleFilter]         = useState('')
  const [peopleFilter, setPeopleFilter]     = useState('')
  const [loading, setLoading]         = useState(false)
  const [error, setError]             = useState(null)
  const [result, setResult]           = useState(growResult)

  function toggleRole(id) {
    setSelectedRoles(prev => { const s = new Set(prev); s.has(id) ? s.delete(id) : s.add(id); return s })
  }
  function toggleAllRoles(ids) {
    const allOn = ids.every(id => selectedRoles.has(id))
    setSelectedRoles(allOn ? new Set() : new Set(ids))
  }
  function togglePerson(id) {
    setSelectedPeople(prev => { const s = new Set(prev); s.has(id) ? s.delete(id) : s.add(id); return s })
  }
  function toggleAllPeople(ids) {
    const allOn = ids.every(id => selectedPeople.has(id))
    setSelectedPeople(allOn ? new Set() : new Set(ids))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setPanel('results')

    const roles = selectedRoles.size > 0
      ? openRolesDb.filter(r => selectedRoles.has(r.id))
      : openRolesDb

    const employees = selectedPeople.size > 0
      ? talentPoolDb.filter(p => selectedPeople.has(p.id))
      : talentPoolDb

    try {
      const text = await callClaude({
        system: GROW_SYSTEM_PROMPT,
        messages: [{ role: 'user', content: buildGrowUserPrompt({ roles, employees }) }],
        max_tokens: 2500,
      })
      setResult(JSON.parse(text))
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const roleColumns = [
    { key: 'title',      label: 'Role Title',  primary: true, wrap: true },
    { key: 'department', label: 'Department' },
    { key: 'level',      label: 'Level', badge: true },
  ]

  const peopleColumns = [
    { key: 'name',        label: 'Name',         primary: true },
    { key: 'currentRole', label: 'Current Role', wrap: true },
    { key: 'department',  label: 'Department' },
    { key: 'tenure',      label: 'Tenure', badge: true },
  ]

  return (
    <div style={{ maxWidth: 800 }}>
      <h2 style={{ fontSize: 26, marginBottom: 24 }}>Internal Talent Mobility Engine</h2>

      <Tabs
        active={panel}
        onChange={setPanel}
        tabs={[
          { id: 'input',   label: 'Talent Pool' },
          { id: 'results', label: 'Mobility Map' },
        ]}
      />

      {panel === 'input' && (
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">

          {/* Open roles table */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label style={{ fontSize: 13, color: 'var(--color-text-secondary)', fontWeight: 500 }}>
                Open Internal Roles
              </label>
              <span style={{ fontSize: 12, color: 'var(--color-text-tertiary)' }}>
                {selectedRoles.size > 0 ? `${selectedRoles.size} of ${openRolesDb.length} selected` : `${openRolesDb.length} roles`}
              </span>
            </div>
            <SelectableTable
              columns={roleColumns}
              rows={openRolesDb}
              selected={selectedRoles}
              onToggle={toggleRole}
              onToggleAll={toggleAllRoles}
              rowKey="id"
              filter={roleFilter}
              onFilterChange={setRoleFilter}
              filterPlaceholder="Filter roles..."
            />
          </div>

          {/* Employee table */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label style={{ fontSize: 13, color: 'var(--color-text-secondary)', fontWeight: 500 }}>
                Employee Talent Pool
              </label>
              <span style={{ fontSize: 12, color: 'var(--color-text-tertiary)' }}>
                {selectedPeople.size > 0 ? `${selectedPeople.size} of ${talentPoolDb.length} selected` : `${talentPoolDb.length} employees`}
              </span>
            </div>
            <SelectableTable
              columns={peopleColumns}
              rows={talentPoolDb}
              selected={selectedPeople}
              onToggle={togglePerson}
              onToggleAll={toggleAllPeople}
              rowKey="id"
              filter={peopleFilter}
              onFilterChange={setPeopleFilter}
              filterPlaceholder="Filter by name, role, or department..."
            />
          </div>

          <div className="flex items-center gap-3">
            <ModeIndicator selectedRoles={selectedRoles} selectedPeople={selectedPeople} />
            <button type="submit" disabled={loading} style={{
              fontSize: 13, fontWeight: 500, background: 'var(--color-accent)',
              color: 'white', padding: '8px 20px', borderRadius: 4, flexShrink: 0,
              opacity: loading ? 0.6 : 1, fontFamily: 'DM Sans, sans-serif',
            }}>
              Run Analysis →
            </button>
          </div>
        </form>
      )}

      {panel === 'results' && (
        <div>
          {loading && <LoadingState message="Mapping your talent pool to open roles..." />}
          {error && <ErrorBanner message={error} />}
          {!loading && !result && !error && (
            <div style={{ border: '1px solid var(--color-border)', borderRadius: 6, padding: 24, background: 'var(--color-surface)' }}>
              <p style={{ fontSize: 13, color: 'var(--color-text-tertiary)' }}>
                Select roles, employees, or both in the Talent Pool tab and run the analysis.
              </p>
            </div>
          )}
          {!loading && result && <MobilityResult result={result} />}
        </div>
      )}
    </div>
  )
}

/* ─── Mobility result ────────────────────────────────────────────── */
function MobilityResult({ result }) {
  return (
    <div className="flex flex-col gap-6">

      {result.quickWins?.length > 0 && (
        <div style={{ border: '1px solid var(--color-success)', borderRadius: 6, padding: 20, background: 'var(--color-surface)' }}>
          <div className="flex items-center gap-2 mb-3">
            <Zap size={14} style={{ color: 'var(--color-success)' }} />
            <span style={{ ...SECTION_LABEL, marginBottom: 0, color: 'var(--color-success)' }}>Quick Wins — Act This Week</span>
          </div>
          <div className="flex flex-col gap-3">
            {result.quickWins.map((w, i) => (
              <div key={i} style={{ background: 'var(--color-surface-alt)', borderRadius: 4, padding: '12px 14px' }}>
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span style={{ fontSize: 13, color: 'var(--color-text-primary)', fontWeight: 500 }}>{w.employee}</span>
                  <span style={{ fontSize: 12, color: 'var(--color-text-tertiary)' }}>→</span>
                  <span style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>{w.role}</span>
                </div>
                <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.55 }}>{w.action}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {result.roleMatches?.length > 0 && (
        <div>
          <span style={SECTION_LABEL}>Role-by-Role Candidate Map</span>
          <div className="flex flex-col gap-3">
            {result.roleMatches.map((role, i) => <RoleSection key={i} role={role} />)}
          </div>
        </div>
      )}

      {result.mobilityRisks?.length > 0 && (
        <div style={{ border: '1px solid var(--color-danger)', borderRadius: 6, padding: 20, background: 'var(--color-surface)' }}>
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle size={14} style={{ color: 'var(--color-danger)' }} />
            <span style={{ ...SECTION_LABEL, marginBottom: 0, color: 'var(--color-danger)' }}>Flight Risk Flags</span>
          </div>
          <div className="flex flex-col gap-4">
            {result.mobilityRisks.map((risk, i) => (
              <div key={i} style={{ borderBottom: i < result.mobilityRisks.length - 1 ? '1px solid var(--color-border)' : 'none', paddingBottom: i < result.mobilityRisks.length - 1 ? 14 : 0 }}>
                <p style={{ fontSize: 13, color: 'var(--color-text-primary)', fontWeight: 500, marginBottom: 4 }}>{risk.name}</p>
                <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.6, marginBottom: 6 }}>
                  <span style={{ color: 'var(--color-text-tertiary)' }}>Signal: </span>{risk.signal}
                </p>
                <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
                  <span style={{ color: 'var(--color-text-tertiary)' }}>Action: </span>{risk.recommendation}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {result.talentInsights?.length > 0 && (
        <div style={{ border: '1px solid var(--color-border)', borderRadius: 6, padding: 20, background: 'var(--color-surface)' }}>
          <span style={SECTION_LABEL}>Talent Pool Insights</span>
          <ul style={{ paddingLeft: 16, margin: 0 }}>
            {result.talentInsights.map((insight, i) => (
              <li key={i} style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.7, marginBottom: 6 }}>{insight}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
