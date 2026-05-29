import { useState } from 'react'
import { Plus, Trash2, AlertTriangle, CheckCircle, ChevronDown, ChevronUp, ArrowRight } from 'lucide-react'
import { callClaude } from '../utils/api'
import { HIRE_SYSTEM_PROMPT, buildHireUserPrompt } from '../prompts/hirePrompts'
import { jobReqsDb, candidatesDb } from '../mockData/hireDb'
import { interviewHistoryDb } from '../mockData/hireHistoryDb'
import LoadingState from '../components/LoadingState'
import ErrorBanner from '../components/ErrorBanner'

/* ─── Constants ──────────────────────────────────────────────────── */
const COVERAGE_COLORS = { strong: '#22c55e', moderate: '#3b82f6', weak: '#f59e0b', missing: '#374151' }
const COVERAGE_WIDTH  = { strong: '100%', moderate: '65%', weak: '35%', missing: '6%' }
const REC_COLOR = { hire: '#22c55e', no_hire: '#ef4444', hold: '#f59e0b' }
const REC_LABEL = { hire: 'HIRE', no_hire: 'NO HIRE', hold: 'HOLD' }
const REC_BG    = { hire: 'rgba(34,197,94,0.1)', no_hire: 'rgba(239,68,68,0.1)', hold: 'rgba(245,158,11,0.1)' }

const SECTION_LABEL = {
  fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em',
  color: 'var(--color-text-tertiary)', marginBottom: 8, display: 'block',
}

/* ─── Shared UI helpers ──────────────────────────────────────────── */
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

function ConfidenceArc({ value, color }) {
  const r = 20, circ = 2 * Math.PI * r, dash = (value / 100) * circ
  return (
    <div style={{ position: 'relative', width: 50, height: 50, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
      <svg width={50} height={50} style={{ transform: 'rotate(-90deg)', position: 'absolute' }}>
        <circle cx={25} cy={25} r={r} fill="none" stroke="#2e2e2e" strokeWidth={2} />
        <circle cx={25} cy={25} r={r} fill="none" stroke={color} strokeWidth={2}
          strokeDasharray={`${dash} ${circ - dash}`} strokeLinecap="round" />
      </svg>
      <span style={{ fontSize: 11, fontWeight: 600, color, position: 'relative', zIndex: 1 }}>{value}%</span>
    </div>
  )
}

function RecBadge({ rec }) {
  if (!rec) return null
  return (
    <span style={{
      fontSize: 11, fontWeight: 600, color: REC_COLOR[rec],
      background: REC_BG[rec], border: `1px solid ${REC_COLOR[rec]}40`,
      borderRadius: 3, padding: '2px 8px', letterSpacing: '0.05em',
    }}>{REC_LABEL[rec]}</span>
  )
}

/* ─── Role status ────────────────────────────────────────────────── */
function getRoleStatus(roleId) {
  const candidates = candidatesDb.filter(c => c.roleId === roleId)
  if (candidates.length === 0)
    return { label: 'Open',           color: 'var(--color-text-tertiary)', bg: 'var(--color-surface-alt)' }
  if (candidates.some(c => c.stage === 'Offer Extended'))
    return { label: 'Offer Extended', color: 'var(--color-success)',       bg: 'rgba(34,197,94,0.1)' }
  if (candidates.some(c => c.stage === 'Phone Screen' || c.stage === 'Onsite'))
    return { label: 'Interviewing',   color: 'var(--color-warning)',       bg: 'rgba(245,158,11,0.1)' }
  if (candidates.some(c => c.stage === 'Debrief' || c.stage === 'Pending Decision'))
    return { label: 'In Debrief',     color: 'var(--color-info)',          bg: 'rgba(59,130,246,0.1)' }
  return   { label: 'Closed',         color: 'var(--color-text-tertiary)', bg: 'var(--color-surface-alt)' }
}

/* ─── Selectable table (single-select) ──────────────────────────── */
function SelectableTable({ columns, rows, selectedId, onSelect, filter, onFilterChange, filterPlaceholder, emptyMessage }) {
  const filtered = filter
    ? rows.filter(r => columns.some(c => String(r[c.key] ?? (c.status ? r[c.key]?.label : '') ?? '').toLowerCase().includes(filter.toLowerCase())))
    : rows

  return (
    <div>
      {onFilterChange && (
        <div style={{ marginBottom: 8 }}>
          <input value={filter || ''} onChange={e => onFilterChange(e.target.value)}
            placeholder={filterPlaceholder || 'Filter...'}
            style={{ width: '100%', background: 'var(--color-surface-alt)', border: '1px solid var(--color-border)', color: 'var(--color-text-primary)', borderRadius: 4, padding: '7px 12px', fontSize: 13, fontFamily: 'DM Sans, sans-serif' }} />
        </div>
      )}
      <div style={{ border: '1px solid var(--color-border)', borderRadius: 6, overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto', maxHeight: 220, overflowY: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ background: 'var(--color-surface-alt)', position: 'sticky', top: 0, zIndex: 1 }}>
                {columns.map(col => (
                  <th key={col.key} style={{ textAlign: 'left', padding: '9px 12px 9px 0', paddingLeft: col.first ? 12 : 0, color: 'var(--color-text-tertiary)', fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.08em', borderBottom: '1px solid var(--color-border)', whiteSpace: 'nowrap', width: col.width }}>
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr><td colSpan={columns.length} style={{ padding: '14px 12px', color: 'var(--color-text-tertiary)', fontSize: 13 }}>{emptyMessage || 'No results'}</td></tr>
              )}
              {filtered.map((row, i) => {
                const isSelected = selectedId === row.id
                return (
                  <tr key={row.id} onClick={() => onSelect(isSelected ? null : row.id)}
                    style={{ background: isSelected ? 'rgba(229,9,20,0.06)' : 'var(--color-surface)', borderBottom: i < filtered.length - 1 ? '1px solid var(--color-border-subtle)' : 'none', cursor: 'pointer', transition: 'background 150ms ease-out' }}
                    onMouseEnter={e => { if (!isSelected) e.currentTarget.style.background = 'var(--color-surface-alt)' }}
                    onMouseLeave={e => { e.currentTarget.style.background = isSelected ? 'rgba(229,9,20,0.06)' : 'var(--color-surface)' }}>
                    {columns.map(col => (
                      <td key={col.key} style={{ padding: '9px 12px 9px 0', paddingLeft: col.first ? 12 : 0, color: col.primary ? 'var(--color-text-primary)' : 'var(--color-text-secondary)', fontWeight: col.primary ? 500 : 400, verticalAlign: 'middle', whiteSpace: col.wrap ? 'normal' : 'nowrap' }}>
                        {col.status ? (
                          <span style={{ fontSize: 11, fontWeight: 500, color: row[col.key].color, background: row[col.key].bg, border: `1px solid ${row[col.key].color}40`, borderRadius: 3, padding: '2px 8px', whiteSpace: 'nowrap' }}>
                            {row[col.key].label}
                          </span>
                        ) : col.decision ? (
                          row[col.key] ? <RecBadge rec={row[col.key]} /> : <span style={{ fontSize: 12, color: 'var(--color-text-tertiary)' }}>—</span>
                        ) : col.confidence ? (
                          row.interviewResult ? (
                            <span style={{ fontSize: 13, color: REC_COLOR[row.interviewResult], fontWeight: 500 }}>{row[col.key]}%</span>
                          ) : <span style={{ fontSize: 12, color: 'var(--color-text-tertiary)' }}>—</span>
                        ) : col.badge ? (
                          <span style={{ fontSize: 11, padding: '2px 7px', borderRadius: 3, background: 'var(--color-surface-alt)', border: '1px solid var(--color-border)', color: 'var(--color-text-secondary)' }}>{row[col.key]}</span>
                        ) : col.count ? (
                          <span style={{ fontSize: 12, color: row[col.key] > 0 ? 'var(--color-text-secondary)' : 'var(--color-text-tertiary)' }}>{row[col.key] > 0 ? row[col.key] : '—'}</span>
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

/* ─── Synthesis result display ───────────────────────────────────── */
function SynthesisResult({ result }) {
  const recColor = REC_COLOR[result.recommendation] || '#a3a3a3'
  return (
    <div className="flex flex-col gap-4">
      <div style={{ border: '1px solid var(--color-border)', borderRadius: 6, padding: 20, background: 'var(--color-surface)' }}>
        <span style={SECTION_LABEL}>Recommendation</span>
        <div className="flex items-center gap-4">
          <span style={{ fontSize: 22, fontWeight: 700, color: recColor, fontFamily: 'DM Serif Display, serif', letterSpacing: 1 }}>{REC_LABEL[result.recommendation]}</span>
          <ConfidenceArc value={result.confidence} color={recColor} />
        </div>
      </div>
      <div style={{ border: '1px solid var(--color-border)', borderRadius: 6, padding: 20, background: 'var(--color-surface)' }}>
        <span style={SECTION_LABEL}>What the panel actually agreed on</span>
        <p style={{ fontSize: 14, color: 'var(--color-text-secondary)', lineHeight: 1.65 }}>{result.signalSummary}</p>
      </div>
      {result.competencyCoverage?.length > 0 && (
        <div style={{ border: '1px solid var(--color-border)', borderRadius: 6, padding: 20, background: 'var(--color-surface)' }}>
          <span style={SECTION_LABEL}>Competency Coverage</span>
          <div className="flex flex-col gap-3">
            {result.competencyCoverage.map(({ competency, coverage }) => (
              <div key={competency}>
                <div className="flex items-center justify-between mb-1.5">
                  <span style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>{competency}</span>
                  <span style={{ fontSize: 11, color: COVERAGE_COLORS[coverage], textTransform: 'capitalize' }}>{coverage}</span>
                </div>
                <div style={{ height: 4, background: 'var(--color-surface-alt)', borderRadius: 2 }}>
                  <div style={{ height: '100%', borderRadius: 2, background: COVERAGE_COLORS[coverage], width: COVERAGE_WIDTH[coverage] || '6%', transition: 'width 0.4s ease-out' }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      <div style={{ border: `1px solid ${result.biasFlags?.length ? 'var(--color-danger)' : 'var(--color-border)'}`, borderRadius: 6, padding: 20, background: 'var(--color-surface)' }}>
        <span style={SECTION_LABEL}>Bias & Consistency Flags</span>
        {result.biasFlags?.length ? (
          <div className="flex flex-col gap-2">
            {result.biasFlags.map((flag, i) => (
              <div key={i} className="flex items-start gap-2">
                <AlertTriangle size={13} style={{ color: 'var(--color-danger)', marginTop: 2, flexShrink: 0 }} />
                <span style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.55 }}>{flag}</span>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <CheckCircle size={13} style={{ color: 'var(--color-success)' }} />
            <span style={{ fontSize: 13, color: 'var(--color-success)' }}>No bias flags detected</span>
          </div>
        )}
      </div>
      {result.minoritySignal && (
        <div style={{ border: '1px solid var(--color-warning)', borderRadius: 6, padding: 20, background: 'var(--color-surface)' }}>
          <span style={SECTION_LABEL}>Minority Signal</span>
          <p style={{ fontSize: 12, color: 'var(--color-text-tertiary)', marginBottom: 6 }}>One interviewer noticed something others missed:</p>
          <p style={{ fontSize: 14, color: 'var(--color-text-secondary)', lineHeight: 1.65 }}>{result.minoritySignal}</p>
        </div>
      )}
      {result.calibrationQuestions?.length > 0 && (
        <div style={{ border: '1px solid var(--color-border)', borderRadius: 6, padding: 20, background: 'var(--color-surface)' }}>
          <span style={SECTION_LABEL}>Questions to ask in your debrief</span>
          <ol style={{ paddingLeft: 18, margin: 0 }}>
            {result.calibrationQuestions.map((q, i) => (
              <li key={i} style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.65, marginBottom: 6 }}>{q}</li>
            ))}
          </ol>
        </div>
      )}
    </div>
  )
}

/* ─── History tab ────────────────────────────────────────────────── */
function HistoryTab() {
  const [expandedId, setExpandedId] = useState(null)
  const [roleFilter, setRoleFilter] = useState('')

  const roles = jobReqsDb.filter(r => r.interviewCount > 0)
  const filteredRoles = roleFilter
    ? roles.filter(r => r.title.toLowerCase().includes(roleFilter.toLowerCase()) || r.department.toLowerCase().includes(roleFilter.toLowerCase()))
    : roles

  return (
    <div className="flex flex-col gap-3">
      <div style={{ marginBottom: 4 }}>
        <input value={roleFilter} onChange={e => setRoleFilter(e.target.value)}
          placeholder="Filter by role or department..."
          style={{ width: '100%', background: 'var(--color-surface-alt)', border: '1px solid var(--color-border)', color: 'var(--color-text-primary)', borderRadius: 4, padding: '7px 12px', fontSize: 13, fontFamily: 'DM Sans, sans-serif' }} />
      </div>
      {filteredRoles.map(role => {
        const interviews = interviewHistoryDb.filter(ih => ih.roleId === role.id)
        const hireCount = interviews.filter(i => i.recommendation === 'hire').length
        const [roleOpen, setRoleOpen] = useState(true)
        return (
          <div key={role.id} style={{ border: '1px solid var(--color-border)', borderRadius: 6, overflow: 'hidden' }}>
            <button onClick={() => setRoleOpen(!roleOpen)}
              className="flex items-center justify-between w-full px-5 py-4"
              style={{ background: 'var(--color-surface-alt)' }}>
              <div className="flex items-center gap-3 flex-wrap">
                <span style={{ fontFamily: 'DM Serif Display, serif', fontSize: 15, color: 'var(--color-text-primary)' }}>{role.title}</span>
                <span style={{ fontSize: 11, color: 'var(--color-text-tertiary)' }}>{role.department}</span>
                <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 3, background: 'var(--color-surface)', border: '1px solid var(--color-border)', color: 'var(--color-text-secondary)' }}>
                  {interviews.length} interview{interviews.length !== 1 ? 's' : ''}
                </span>
                <span style={{ fontSize: 11, color: 'var(--color-success)' }}>{hireCount} hire{hireCount !== 1 ? 's' : ''}</span>
              </div>
              {roleOpen ? <ChevronUp size={15} style={{ color: 'var(--color-text-tertiary)', flexShrink: 0 }} />
                        : <ChevronDown size={15} style={{ color: 'var(--color-text-tertiary)', flexShrink: 0 }} />}
            </button>
            {roleOpen && (
              <div style={{ background: 'var(--color-surface)' }}>
                {interviews.map((interview) => {
                  const isExpanded = expandedId === interview.id
                  return (
                    <div key={interview.id} style={{ borderTop: '1px solid var(--color-border-subtle)' }}>
                      <button onClick={() => setExpandedId(isExpanded ? null : interview.id)}
                        className="flex items-center justify-between w-full px-5 py-3 text-left"
                        onMouseEnter={e => { if (!isExpanded) e.currentTarget.style.background = 'var(--color-surface-alt)' }}
                        onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}>
                        <div className="flex items-center gap-3 flex-wrap">
                          <span style={{ fontSize: 13, color: 'var(--color-text-primary)', fontWeight: 500, minWidth: 140 }}>{interview.candidateName}</span>
                          <span style={{ fontSize: 12, color: 'var(--color-text-tertiary)' }}>{interview.company}</span>
                          <RecBadge rec={interview.recommendation} />
                          <ConfidenceArc value={interview.confidence} color={REC_COLOR[interview.recommendation] || '#a3a3a3'} />
                          <span style={{ fontSize: 12, color: 'var(--color-text-tertiary)' }}>{interview.date}</span>
                        </div>
                        <div className="flex items-center gap-2" style={{ flexShrink: 0 }}>
                          <span style={{ fontSize: 12, color: 'var(--color-text-tertiary)' }}>{isExpanded ? 'Hide' : 'View synthesis'}</span>
                          {isExpanded ? <ChevronUp size={13} style={{ color: 'var(--color-text-tertiary)' }} />
                                      : <ChevronDown size={13} style={{ color: 'var(--color-text-tertiary)' }} />}
                        </div>
                      </button>
                      {isExpanded && (
                        <div style={{ padding: '4px 20px 20px', borderTop: '1px solid var(--color-border-subtle)' }}>
                          <SynthesisResult result={{ ...interview.synthesis, recommendation: interview.recommendation, confidence: interview.confidence }} />
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        )
      })}
      {filteredRoles.length === 0 && (
        <div style={{ padding: 24, border: '1px solid var(--color-border)', borderRadius: 6, background: 'var(--color-surface)' }}>
          <p style={{ fontSize: 13, color: 'var(--color-text-tertiary)' }}>No interview history matches that filter.</p>
        </div>
      )}
    </div>
  )
}

/* ─── Main page ──────────────────────────────────────────────────── */
export default function Hire() {
  const [panel, setPanel]                       = useState('input')
  const [selectedRoleId, setSelectedRoleId]     = useState(null)
  const [selectedCandidateId, setSelectedCandidateId] = useState(null)
  const [roleFilter, setRoleFilter]             = useState('')
  const [candidateFilter, setCandidateFilter]   = useState('')
  const [debriefs, setDebriefs]                 = useState(['', ''])
  const [loading, setLoading]                   = useState(false)
  const [error, setError]                       = useState(null)
  const [result, setResult]                     = useState(null)
  const [viewingExisting, setViewingExisting]   = useState(false)
  // Stores full result objects keyed by candidateId so the table updates live
  const [liveResults, setLiveResults]           = useState({})

  const selectedRole      = jobReqsDb.find(r => r.id === selectedRoleId)
  const selectedCandidate = candidatesDb.find(c => c.id === selectedCandidateId)

  // Resolve existing result for selected candidate (live session first, then history)
  function getExistingResult(candidateId, roleId) {
    if (!candidateId) return null
    if (liveResults[candidateId]) return liveResults[candidateId]
    const h = interviewHistoryDb.find(ih => ih.candidateId === candidateId && ih.roleId === roleId)
    return h ? { ...h.synthesis, recommendation: h.recommendation, confidence: h.confidence } : null
  }

  const visibleCandidates = (selectedRoleId
    ? candidatesDb.filter(c => c.roleId === selectedRoleId)
    : candidatesDb
  ).map(c => {
    const resolved = getExistingResult(c.id, c.roleId)
    return {
      ...c,
      interviewResult:     resolved?.recommendation || null,
      interviewConfidence: resolved?.confidence     || null,
    }
  })

  function handleSelectRole(id) {
    setSelectedRoleId(id)
    setSelectedCandidateId(null)
  }

  function addDebrief()        { if (debriefs.length < 5) setDebriefs([...debriefs, '']) }
  function removeDebrief(i)    { if (debriefs.length > 2) setDebriefs(debriefs.filter((_, idx) => idx !== i)) }
  function updateDebrief(i, v) { const n = [...debriefs]; n[i] = v; setDebriefs(n) }

  function handleDebriefButton() {
    const existing = getExistingResult(selectedCandidateId, selectedRoleId)
    if (existing) {
      setResult(existing)
      setViewingExisting(true)
    } else {
      setDebriefs(['', ''])
      setResult(null)
      setError(null)
      setViewingExisting(false)
    }
    setPanel('debrief')
  }

  function handleRerunDebrief() {
    setDebriefs(['', ''])
    setResult(null)
    setError(null)
    setViewingExisting(false)
  }

  async function handleSynthesize(e) {
    e.preventDefault()
    if (!selectedRole) return
    setLoading(true)
    setError(null)
    try {
      const text = await callClaude({
        system: HIRE_SYSTEM_PROMPT,
        messages: [{ role: 'user', content: buildHireUserPrompt({ roleTitle: selectedRole.title, competencies: selectedRole.competencies, debriefs: debriefs.filter(Boolean) }) }],
        max_tokens: 1500,
      })
      const parsed = JSON.parse(text)
      setResult(parsed)
      setViewingExisting(false)
      if (selectedCandidateId) {
        setLiveResults(prev => ({ ...prev, [selectedCandidateId]: parsed }))
      }
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const enrichedRoles = jobReqsDb.map(r => ({ ...r, roleStatus: getRoleStatus(r.id) }))

  const roleColumns = [
    { key: 'title',          label: 'Role Title',  primary: true, first: true, wrap: true },
    { key: 'department',     label: 'Department' },
    { key: 'level',          label: 'Level',       badge: true },
    { key: 'interviewCount', label: 'Loops Done',  count: true, width: 90 },
    { key: 'roleStatus',     label: 'Status',      status: true },
  ]

  const candidateColumns = [
    { key: 'name',                label: 'Candidate',      primary: true, first: true },
    { key: 'company',             label: 'Current Co.' },
    { key: 'source',              label: 'Source',         badge: true },
    { key: 'stage',               label: 'Stage',          badge: true },
    { key: 'interviewResult',     label: 'Recommendation', decision: true },
    { key: 'interviewConfidence', label: 'Confidence',     confidence: true },
  ]

  const inputStyle = {
    width: '100%', background: 'var(--color-surface-alt)',
    border: '1px solid var(--color-border)', color: 'var(--color-text-primary)',
    borderRadius: 4, padding: '8px 12px', fontSize: 14, fontFamily: 'DM Sans, sans-serif',
  }

  const canProceed        = !!selectedRoleId && !!selectedCandidateId
  const candidateHasResult = !!getExistingResult(selectedCandidateId, selectedRoleId)

  return (
    <div style={{ maxWidth: 800 }}>
      <h2 style={{ fontSize: 26, marginBottom: 24 }}>The Loop</h2>

      <Tabs active={panel} onChange={setPanel} tabs={[
        { id: 'input',   label: 'Setup' },
        { id: 'debrief', label: 'Debrief' },
        { id: 'history', label: 'Interview History' },
      ]} />

      {/* ── Setup tab ── */}
      {panel === 'input' && (
        <div className="flex flex-col gap-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <label style={{ fontSize: 13, color: 'var(--color-text-secondary)', fontWeight: 500 }}>Open Job Requisitions</label>
              <span style={{ fontSize: 12, color: 'var(--color-text-tertiary)' }}>
                {selectedRoleId ? '1 selected' : `${jobReqsDb.length} open reqs`}
              </span>
            </div>
            <SelectableTable columns={roleColumns} rows={enrichedRoles} selectedId={selectedRoleId}
              onSelect={handleSelectRole} filter={roleFilter} onFilterChange={setRoleFilter} filterPlaceholder="Filter roles..." />
          </div>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label style={{ fontSize: 13, color: 'var(--color-text-secondary)', fontWeight: 500 }}>
                Candidate
                {selectedRole && <span style={{ color: 'var(--color-text-tertiary)', fontWeight: 400 }}> — {selectedRole.title}</span>}
              </label>
              <span style={{ fontSize: 12, color: 'var(--color-text-tertiary)' }}>
                {selectedCandidateId ? '1 selected' : `${visibleCandidates.length} candidate${visibleCandidates.length !== 1 ? 's' : ''}`}
              </span>
            </div>
            <SelectableTable columns={candidateColumns} rows={visibleCandidates} selectedId={selectedCandidateId}
              onSelect={setSelectedCandidateId} filter={candidateFilter} onFilterChange={setCandidateFilter}
              filterPlaceholder="Filter candidates..."
              emptyMessage={selectedRoleId ? "No candidates on file for this role yet." : "Select a role above to see its candidates."} />
          </div>

          <div className="flex items-center gap-4 pt-1">
            <button
              onClick={handleDebriefButton}
              disabled={!canProceed}
              className="flex items-center gap-2"
              style={{
                fontSize: 13, fontWeight: 500,
                background: canProceed ? (candidateHasResult ? 'var(--color-surface-alt)' : 'var(--color-accent)') : 'var(--color-surface-alt)',
                color: canProceed ? (candidateHasResult ? 'var(--color-text-primary)' : 'white') : 'var(--color-text-tertiary)',
                border: canProceed && candidateHasResult ? '1px solid var(--color-border)' : canProceed ? 'none' : '1px solid var(--color-border)',
                padding: '9px 20px', borderRadius: 4, fontFamily: 'DM Sans, sans-serif',
                transition: 'all 200ms ease-out',
              }}>
              {candidateHasResult ? 'View Synthesis' : 'Start Debrief'}
              <ArrowRight size={14} />
            </button>
            {!canProceed && (
              <span style={{ fontSize: 12, color: 'var(--color-text-tertiary)' }}>
                {!selectedRoleId ? 'Select a role and candidate to continue' : 'Select a candidate to continue'}
              </span>
            )}
          </div>
        </div>
      )}

      {/* ── Debrief tab ── */}
      {panel === 'debrief' && (
        <div>
          {/* Context card */}
          {selectedCandidate && selectedRole ? (
            <div style={{ border: '1px solid var(--color-border)', borderRadius: 6, padding: '14px 18px', background: 'var(--color-surface-alt)', marginBottom: 24 }}>
              <div className="flex items-start justify-between">
                <div>
                  <p style={{ fontSize: 15, color: 'var(--color-text-primary)', fontWeight: 500, marginBottom: 3 }}>
                    {selectedCandidate.name}
                    <span style={{ fontSize: 12, color: 'var(--color-text-tertiary)', fontWeight: 400, marginLeft: 10 }}>
                      {selectedCandidate.company} · {selectedCandidate.source}
                    </span>
                  </p>
                  <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginBottom: 6 }}>
                    Interviewing for: <strong style={{ color: 'var(--color-text-primary)' }}>{selectedRole.title}</strong>
                  </p>
                  <p style={{ fontSize: 12, color: 'var(--color-text-tertiary)' }}>
                    <span style={{ textTransform: 'uppercase', letterSpacing: '0.06em', marginRight: 6 }}>Competencies</span>
                    {selectedRole.competencies}
                  </p>
                </div>
                <button onClick={() => setPanel('input')}
                  style={{ fontSize: 12, color: 'var(--color-text-tertiary)', flexShrink: 0, marginLeft: 16 }}>
                  ← Change
                </button>
              </div>
            </div>
          ) : (
            <div style={{ border: '1px solid var(--color-border)', borderRadius: 6, padding: 24, background: 'var(--color-surface)', marginBottom: 24 }}>
              <p style={{ fontSize: 14, color: 'var(--color-text-secondary)', marginBottom: 8 }}>No candidate selected.</p>
              <button onClick={() => setPanel('input')} style={{ fontSize: 13, color: 'var(--color-accent)' }}>← Go to Setup</button>
            </div>
          )}

          {/* Viewing existing synthesis */}
          {selectedCandidate && selectedRole && viewingExisting && result && (
            <div>
              <div className="flex items-center justify-between mb-5">
                <span style={{ fontSize: 12, color: 'var(--color-text-tertiary)' }}>Showing saved synthesis</span>
                <button onClick={handleRerunDebrief}
                  style={{ fontSize: 12, color: 'var(--color-text-secondary)', border: '1px solid var(--color-border)', padding: '5px 12px', borderRadius: 4, background: 'transparent', fontFamily: 'DM Sans, sans-serif' }}>
                  Re-run Debrief
                </button>
              </div>
              <SynthesisResult result={result} />
            </div>
          )}

          {/* New debrief form */}
          {selectedCandidate && selectedRole && !viewingExisting && (
            <form onSubmit={handleSynthesize} className="flex flex-col gap-5">
              <div>
                <label style={{ fontSize: 13, color: 'var(--color-text-secondary)', display: 'block', marginBottom: 10 }}>
                  Interviewer Debriefs
                </label>
                <div className="flex flex-col gap-4">
                  {debriefs.map((d, i) => (
                    <div key={i}>
                      <div className="flex items-center justify-between mb-1.5">
                        <span style={{ fontSize: 11, color: 'var(--color-text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                          Interviewer {i + 1}
                        </span>
                        {debriefs.length > 2 && (
                          <button type="button" onClick={() => removeDebrief(i)} className="hover:opacity-80" style={{ color: 'var(--color-text-tertiary)' }}>
                            <Trash2 size={13} />
                          </button>
                        )}
                      </div>
                      <textarea value={d} onChange={e => updateDebrief(i, e.target.value)} rows={5}
                        placeholder="Paste interviewer feedback here..."
                        style={{ ...inputStyle, resize: 'vertical' }} />
                    </div>
                  ))}
                  {debriefs.length < 5 && (
                    <button type="button" onClick={addDebrief}
                      className="flex items-center gap-2 hover:opacity-80"
                      style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>
                      <Plus size={14} /> Add Interviewer
                    </button>
                  )}
                </div>
              </div>
              <div className="flex gap-3 pt-1">
                <button type="submit" disabled={loading} style={{
                  fontSize: 13, fontWeight: 500, background: 'var(--color-accent)',
                  color: 'white', padding: '9px 20px', borderRadius: 4,
                  opacity: loading ? 0.6 : 1, fontFamily: 'DM Sans, sans-serif',
                }}>Synthesize Feedback →</button>
              </div>
            </form>
          )}

          {loading && <div style={{ marginTop: 24 }}><LoadingState message="Synthesizing interviewer feedback..." /></div>}
          {error && <div style={{ marginTop: 24 }}><ErrorBanner message={error} /></div>}
          {!loading && !viewingExisting && result && (
            <div style={{ marginTop: 32 }}>
              <div style={{ height: 1, background: 'var(--color-border)', marginBottom: 24 }} />
              <SynthesisResult result={result} />
            </div>
          )}
        </div>
      )}

      {/* ── History tab ── */}
      {panel === 'history' && <HistoryTab />}
    </div>
  )
}
