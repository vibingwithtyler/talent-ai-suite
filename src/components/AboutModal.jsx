import { X } from 'lucide-react'

export default function AboutModal({ onClose }) {
  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50 p-4"
      style={{ background: 'rgba(0,0,0,0.75)' }}
      onClick={onClose}
    >
      <div
        className="rounded-lg p-8 w-full max-w-lg relative"
        style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)' }}
        onClick={e => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 hover:opacity-80 transition-opacity"
          style={{ color: 'var(--color-text-secondary)' }}
        >
          <X size={18} />
        </button>

        <h2 style={{ fontSize: 24, marginBottom: 2 }}>Meridian</h2>
        <p style={{ fontSize: 12, color: 'var(--color-text-tertiary)', letterSpacing: '0.05em', marginBottom: 16 }}>Talent AI Suite</p>

        <p style={{ color: 'var(--color-text-secondary)', fontSize: 14, lineHeight: 1.6, marginBottom: 20 }}>
          A portfolio-grade application demonstrating applied AI across the full employee lifecycle —
          from structured hiring decisions to personalized onboarding and internal career growth.
        </p>

        <p style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--color-text-tertiary)', marginBottom: 8 }}>
          AI Techniques Demonstrated
        </p>
        <ul style={{ color: 'var(--color-text-secondary)', fontSize: 13, lineHeight: 1.9, marginBottom: 20, paddingLeft: 16 }}>
          <li>Structured prompting with JSON schema enforcement</li>
          <li>Multi-turn conversation state management</li>
          <li>Bias detection through targeted prompt vocabulary</li>
          <li>Semantic career matching beyond keyword overlap</li>
          <li>Agentic plan refinement with iterative feedback</li>
        </ul>

        <div className="flex flex-col gap-2">
          <p style={{ fontSize: 14, color: 'var(--color-text-secondary)' }}>
            Built by{' '}
            <a
              href="https://tylervibes.com"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: 'var(--color-accent)' }}
            >
              Tyler White
            </a>
          </p>
          <a
            href="https://github.com/vibingwithtyler/talent-ai-suite"
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontSize: 13, color: 'var(--color-info)' }}
          >
            GitHub Repository →
          </a>
          <p style={{ fontSize: 12, color: 'var(--color-text-tertiary)', marginTop: 4 }}>
            Built as a portfolio piece to demonstrate AI product prototyping fluency
          </p>
        </div>
      </div>
    </div>
  )
}
