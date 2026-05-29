import { useState, useEffect } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { callClaude } from '../utils/api'
import { ONBOARD_SYSTEM_PROMPT, buildOnboardUserPrompt, buildOnboardRefinementPrompt } from '../prompts/onboardPrompts'
import { newHiresDb } from '../mockData/onboardDb'
import { onboardResult } from '../mockData/onboardResult'
import LoadingState from '../components/LoadingState'
import ErrorBanner from '../components/ErrorBanner'

const RESOURCE_TYPE_COLORS = {
  book:   '#3b82f6',
  doc:    '#a3a3a3',
  person: '#22c55e',
  tool:   '#f59e0b',
}

const SECTION_LABEL = {
  fontSize: 11,
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  color: 'var(--color-text-tertiary)',
  marginBottom: 8,
  display: 'block',
}

const LEARNING_STYLE_SHORT = {
  'Project-first (learn by doing)':       'Project-first',
  'Reading-heavy (docs/async)':           'Reading-heavy',
  'Meeting-heavy (relationship-first)':   'Meeting-heavy',
}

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

function NewHireTable({ selectedId, onSelect, filter, onFilterChange }) {
  const filtered = newHiresDb.filter(h => {
    const q = filter.toLowerCase()
    return !q || h.name.toLowerCase().includes(q) || h.role.toLowerCase().includes(q) || h.team.toLowerCase().includes(q)
  })

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <label style={{ fontSize: 13, color: 'var(--color-text-secondary)', fontWeight: 500 }}>
          New Hire Roster
        </label>
        <span style={{ fontSize: 12, color: 'var(--color-text-tertiary)' }}>
          {selectedId ? '1 selected' : `${newHiresDb.length} employees`}
        </span>
      </div>
      <div style={{ marginBottom: 8 }}>
        <input
          value={filter}
          onChange={e => onFilterChange(e.target.value)}
          placeholder="Filter by name, role, or team..."
          style={{
            width: '100%',
            background: 'var(--color-surface-alt)',
            border: '1px solid var(--color-border)',
            color: 'var(--color-text-primary)',
            borderRadius: 4,
            padding: '7px 12px',
            fontSize: 13,
            fontFamily: 'DM Sans, sans-serif',
          }}
        />
      </div>
      <div style={{ border: '1px solid var(--color-border)', borderRadius: 6, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto', maxHeight: 280, overflowY: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ background: 'var(--color-surface-alt)', position: 'sticky', top: 0, zIndex: 1 }}>
                {['Name', 'Role & Level', 'Team / Org', 'Weeks Since Hire', 'Learning Style'].map(h => (
                  <th key={h} style={{
                    textAlign: 'left', padding: '9px 12px 9px 0', paddingLeft: h === 'Name' ? 12 : 0,
                    color: 'var(--color-text-tertiary)', fontSize: 11,
                    textTransform: 'uppercase', letterSpacing: '0.08em',
                    borderBottom: '1px solid var(--color-border)', whiteSpace: 'nowrap',
                  }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr><td colSpan={5} style={{ padding: '16px 12px', color: 'var(--color-text-tertiary)', fontSize: 13 }}>No results</td></tr>
              )}
              {filtered.map((hire, i) => {
                const isSelected = selectedId === hire.id
                return (
                  <tr
                    key={hire.id}
                    onClick={() => onSelect(isSelected ? null : hire.id)}
                    style={{
                      background: isSelected ? 'rgba(229,9,20,0.06)' : 'var(--color-surface)',
                      borderBottom: i < filtered.length - 1 ? '1px solid var(--color-border-subtle)' : 'none',
                      cursor: 'pointer',
                      transition: 'background 150ms ease-out',
                    }}
                    onMouseEnter={e => { if (!isSelected) e.currentTarget.style.background = 'var(--color-surface-alt)' }}
                    onMouseLeave={e => { e.currentTarget.style.background = isSelected ? 'rgba(229,9,20,0.06)' : 'var(--color-surface)' }}
                  >
                    <td style={{ padding: '10px 12px', color: 'var(--color-text-primary)', fontWeight: 500, whiteSpace: 'nowrap' }}>{hire.name}</td>
                    <td style={{ padding: '10px 12px 10px 0', color: 'var(--color-text-secondary)', maxWidth: 220 }}>{hire.role}</td>
                    <td style={{ padding: '10px 12px 10px 0', color: 'var(--color-text-secondary)', whiteSpace: 'nowrap' }}>{hire.team.split(',')[0]}</td>
                    <td style={{ padding: '10px 12px 10px 0', color: 'var(--color-text-secondary)', whiteSpace: 'nowrap' }}>
                      <span style={{ fontSize: 11, padding: '2px 7px', borderRadius: 3, background: 'var(--color-surface-alt)', border: '1px solid var(--color-border)' }}>
                        {hire.startDate}
                      </span>
                    </td>
                    <td style={{ padding: '10px 12px 10px 0', color: 'var(--color-text-secondary)', whiteSpace: 'nowrap' }}>
                      {LEARNING_STYLE_SHORT[hire.learningStyle] || hire.learningStyle}
                    </td>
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

function PhaseCard({ phase }) {
  const [open, setOpen] = useState(true)
  return (
    <div style={{ border: '1px solid var(--color-border)', borderRadius: 6, overflow: 'hidden', background: 'var(--color-surface)' }}>
      <button onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full px-5 py-4"
        style={{ background: 'var(--color-surface-alt)' }}>
        <span style={{ fontFamily: 'DM Serif Display, serif', fontSize: 16, color: 'var(--color-text-primary)' }}>{phase.label}</span>
        {open ? <ChevronUp size={16} style={{ color: 'var(--color-text-tertiary)' }} />
               : <ChevronDown size={16} style={{ color: 'var(--color-text-tertiary)' }} />}
      </button>
      {open && (
        <div className="p-5">
          {phase.weeks?.map(week => (
            <div key={week.week} style={{ marginBottom: 20 }}>
              <div className="flex items-center gap-2 mb-2">
                <span style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-accent)', fontWeight: 600 }}>Week {week.week}</span>
                <span style={{ fontSize: 14, color: 'var(--color-text-primary)', fontWeight: 500 }}>{week.theme}</span>
              </div>
              <div className="flex flex-col gap-3">
                <div>
                  <span style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-tertiary)' }}>Goals</span>
                  <ul style={{ margin: '4px 0 0', paddingLeft: 16 }}>
                    {week.goals?.map((g, i) => <li key={i} style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.65 }}>{g}</li>)}
                  </ul>
                </div>
                <div>
                  <span style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-tertiary)' }}>Actions</span>
                  <ul style={{ margin: '4px 0 0', paddingLeft: 16 }}>
                    {week.actions?.map((a, i) => <li key={i} style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.65 }}>{a}</li>)}
                  </ul>
                </div>
              </div>
            </div>
          ))}
          {phase.milestones?.map((m, i) => (
            <div key={i} style={{ marginBottom: 16, paddingBottom: 16, borderBottom: i < phase.milestones.length - 1 ? '1px solid var(--color-border-subtle)' : 'none' }}>
              <p style={{ fontSize: 14, color: 'var(--color-text-primary)', fontWeight: 500, marginBottom: 4 }}>{m.title}</p>
              <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.6, marginBottom: 6 }}>{m.description}</p>
              <p style={{ fontSize: 12 }}>
                <span style={{ color: 'var(--color-text-tertiary)' }}>Success looks like: </span>
                <span style={{ color: 'var(--color-success)' }}>{m.successLooks}</span>
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default function Onboard() {
  const [panel, setPanel]           = useState('input')
  const [selectedHireId, setSelectedHireId] = useState(newHiresDb[0].id)
  const [tableFilter, setTableFilter] = useState('')
  const [background, setBackground] = useState(newHiresDb[0].background)
  const [stakeholders, setStakeholders] = useState(newHiresDb[0].stakeholders)
  const [deliverable, setDeliverable] = useState(newHiresDb[0].deliverable)
  const [messages, setMessages]     = useState([])
  const [loading, setLoading]       = useState(false)
  const [error, setError]           = useState(null)
  const [result, setResult]         = useState(null)
  const [refinement, setRefinement] = useState('')
  const [refining, setRefining]     = useState(false)

  useEffect(() => {
    if (!selectedHireId) return
    const hire = newHiresDb.find(h => h.id === selectedHireId)
    if (hire) {
      setBackground(hire.background)
      setStakeholders(hire.stakeholders)
      setDeliverable(hire.deliverable)
    }
  }, [selectedHireId])

  function getSelectedHire() {
    return newHiresDb.find(h => h.id === selectedHireId)
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const hire = getSelectedHire()
    if (!hire) return
    setLoading(true)
    setError(null)
    setMessages([])
    setPanel('results')
    try {
      const profile = {
        name: hire.name,
        role: hire.role,
        team: hire.team,
        learningStyle: hire.learningStyle,
        background,
        stakeholders,
        deliverable,
      }
      const userContent = buildOnboardUserPrompt(profile)
      const msgs = [{ role: 'user', content: userContent }]
      const text = await callClaude({ system: ONBOARD_SYSTEM_PROMPT, messages: msgs, max_tokens: 2500 })
      setMessages([...msgs, { role: 'assistant', content: text }])
      setResult(JSON.parse(text))
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleRefine(e) {
    e.preventDefault()
    if (!refinement.trim()) return
    setRefining(true)
    setError(null)
    try {
      const nextMsgs = [...messages, { role: 'user', content: buildOnboardRefinementPrompt(refinement) }]
      const text = await callClaude({ system: ONBOARD_SYSTEM_PROMPT, messages: nextMsgs, max_tokens: 2500 })
      setMessages([...nextMsgs, { role: 'assistant', content: text }])
      setResult(JSON.parse(text))
      setRefinement('')
    } catch (err) {
      setError(err.message)
    } finally {
      setRefining(false)
    }
  }

  const inputStyle = {
    width: '100%',
    background: 'var(--color-surface-alt)',
    border: '1px solid var(--color-border)',
    color: 'var(--color-text-primary)',
    borderRadius: 4,
    padding: '8px 12px',
    fontSize: 14,
    fontFamily: 'DM Sans, sans-serif',
  }

  const selectedHire = getSelectedHire()

  return (
    <div style={{ maxWidth: 800 }}>
      <h2 style={{ fontSize: 26, marginBottom: 24 }}>Onboarding Experience Architect</h2>

      <Tabs active={panel} onChange={setPanel} tabs={[
        { id: 'input',   label: 'Profile' },
        { id: 'results', label: 'Plan' },
      ]} />

      {panel === 'input' && (
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <NewHireTable
            selectedId={selectedHireId}
            onSelect={setSelectedHireId}
            filter={tableFilter}
            onFilterChange={setTableFilter}
          />

          {selectedHire && (
            <div style={{ border: '1px solid var(--color-border)', borderRadius: 6, background: 'var(--color-surface)', overflow: 'hidden' }}>
              <div style={{ padding: '12px 16px', background: 'var(--color-surface-alt)', borderBottom: '1px solid var(--color-border)' }}>
                <span style={{ fontSize: 13, color: 'var(--color-text-primary)', fontWeight: 500 }}>{selectedHire.name}</span>
                <span style={{ fontSize: 12, color: 'var(--color-text-tertiary)', marginLeft: 10 }}>{selectedHire.role}</span>
              </div>
              <div className="flex flex-col gap-5 p-5">
                <div>
                  <label style={{ fontSize: 13, color: 'var(--color-text-secondary)', display: 'block', marginBottom: 6 }}>Prior Background</label>
                  <textarea value={background} onChange={e => setBackground(e.target.value)}
                    rows={4} style={{ ...inputStyle, resize: 'vertical' }} />
                </div>
                <div>
                  <label style={{ fontSize: 13, color: 'var(--color-text-secondary)', display: 'block', marginBottom: 6 }}>
                    Key Stakeholders <span style={{ color: 'var(--color-text-tertiary)' }}>(one per line)</span>
                  </label>
                  <textarea value={stakeholders} onChange={e => setStakeholders(e.target.value)}
                    rows={4} style={{ ...inputStyle, resize: 'vertical' }} />
                </div>
                <div>
                  <label style={{ fontSize: 13, color: 'var(--color-text-secondary)', display: 'block', marginBottom: 6 }}>Primary 90-Day Deliverable</label>
                  <textarea value={deliverable} onChange={e => setDeliverable(e.target.value)}
                    rows={3} style={{ ...inputStyle, resize: 'vertical' }} />
                </div>
              </div>
            </div>
          )}

          {!selectedHire && (
            <div style={{ padding: 16, borderRadius: 6, border: '1px solid var(--color-border)', background: 'var(--color-surface)' }}>
              <p style={{ fontSize: 13, color: 'var(--color-text-tertiary)' }}>Select a new hire from the roster above to fill in their profile details.</p>
            </div>
          )}

          <div className="flex gap-3 pt-1">
            <button type="submit" disabled={loading || !selectedHire} style={{
              fontSize: 13, fontWeight: 500, background: 'var(--color-accent)',
              color: 'white', padding: '8px 20px', borderRadius: 4,
              opacity: (loading || !selectedHire) ? 0.5 : 1,
              fontFamily: 'DM Sans, sans-serif',
            }}>Generate Plan →</button>
          </div>
        </form>
      )}

      {panel === 'results' && (
        <div>
          {(loading || refining) && <LoadingState message="Architecting your onboarding plan..." />}
          {error && <ErrorBanner message={error} />}
          {!loading && !refining && !result && !error && (
            <div style={{ border: '1px solid var(--color-border)', borderRadius: 6, padding: 24, background: 'var(--color-surface)' }}>
              <p style={{ fontSize: 13, color: 'var(--color-text-tertiary)' }}>
                Select a new hire in the Profile tab to generate their plan.
              </p>
            </div>
          )}
          {!loading && !refining && result && <OnboardResult result={result} />}

          {result && !loading && !refining && (
            <form onSubmit={handleRefine} className="flex gap-2 mt-5">
              <input value={refinement} onChange={e => setRefinement(e.target.value)}
                placeholder="Refine this plan... e.g. make week 1 more relationship-focused"
                style={{
                  flex: 1, background: 'var(--color-surface-alt)',
                  border: '1px solid var(--color-border)', color: 'var(--color-text-primary)',
                  borderRadius: 4, padding: '8px 12px', fontSize: 13,
                  fontFamily: 'DM Sans, sans-serif',
                }} />
              <button type="submit" style={{
                fontSize: 13, background: 'var(--color-surface-alt)',
                color: 'var(--color-text-secondary)', padding: '8px 16px',
                border: '1px solid var(--color-border)', borderRadius: 4,
                fontFamily: 'DM Sans, sans-serif', whiteSpace: 'nowrap',
              }}>Refine →</button>
            </form>
          )}
        </div>
      )}
    </div>
  )
}

function OnboardResult({ result }) {
  return (
    <div className="flex flex-col gap-5">
      {result.phases?.map((phase, i) => <PhaseCard key={i} phase={phase} />)}

      {result.stakeholders?.length > 0 && (
        <div style={{ border: '1px solid var(--color-border)', borderRadius: 6, padding: 20, background: 'var(--color-surface)' }}>
          <span style={SECTION_LABEL}>Stakeholder Map</span>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
              <thead>
                <tr>
                  {['Name', 'Role', 'Meet By', 'Why It Matters'].map(h => (
                    <th key={h} style={{ textAlign: 'left', padding: '6px 12px 6px 0', color: 'var(--color-text-tertiary)', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.08em', borderBottom: '1px solid var(--color-border)' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {result.stakeholders.map((s, i) => (
                  <tr key={i}>
                    <td style={{ padding: '10px 12px 10px 0', color: 'var(--color-text-primary)', fontWeight: 500, whiteSpace: 'nowrap' }}>{s.name}</td>
                    <td style={{ padding: '10px 12px 10px 0', color: 'var(--color-text-secondary)', whiteSpace: 'nowrap' }}>{s.role}</td>
                    <td style={{ padding: '10px 12px 10px 0', color: 'var(--color-text-secondary)', whiteSpace: 'nowrap' }}>{s.meetBy}</td>
                    <td style={{ padding: '10px 0', color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>{s.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {result.resources?.length > 0 && (
        <div style={{ border: '1px solid var(--color-border)', borderRadius: 6, padding: 20, background: 'var(--color-surface)' }}>
          <span style={SECTION_LABEL}>Recommended Resources</span>
          <div className="flex flex-col gap-3">
            {result.resources.map((r, i) => (
              <div key={i} className="flex items-start gap-3">
                <span style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.05em', color: RESOURCE_TYPE_COLORS[r.type] || '#a3a3a3', border: `1px solid ${RESOURCE_TYPE_COLORS[r.type] || '#a3a3a3'}`, padding: '2px 6px', borderRadius: 3, flexShrink: 0, marginTop: 1 }}>{r.type}</span>
                <div>
                  <p style={{ fontSize: 13, color: 'var(--color-text-primary)', fontWeight: 500 }}>{r.title}</p>
                  <p style={{ fontSize: 12, color: 'var(--color-text-secondary)', lineHeight: 1.5, marginTop: 2 }}>{r.rationale}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {result.watchouts?.length > 0 && (
        <div style={{ border: '1px solid var(--color-warning)', borderRadius: 6, padding: 20, background: 'var(--color-surface)' }}>
          <span style={SECTION_LABEL}>Watch Outs</span>
          <ul style={{ paddingLeft: 16, margin: 0 }}>
            {result.watchouts.map((w, i) => (
              <li key={i} style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.65, marginBottom: 4 }}>{w}</li>
            ))}
          </ul>
        </div>
      )}

      {result.successMetrics?.length > 0 && (
        <div style={{ border: '1px solid var(--color-border)', borderRadius: 6, padding: 20, background: 'var(--color-surface)' }}>
          <span style={SECTION_LABEL}>Success Metrics</span>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {result.successMetrics.map((m, i) => (
              <div key={i} style={{ background: 'var(--color-surface-alt)', borderRadius: 4, padding: '12px 14px' }}>
                <p style={{ fontSize: 13, color: 'var(--color-text-primary)', fontWeight: 500, marginBottom: 4 }}>{m.milestone}</p>
                <p style={{ fontSize: 12, color: 'var(--color-text-secondary)', lineHeight: 1.5 }}>{m.metric}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
