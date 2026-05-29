export default function ErrorBanner({ message }) {
  return (
    <div
      className="rounded p-4 mb-4"
      style={{
        border: '1px solid var(--color-danger)',
        background: 'rgba(239,68,68,0.08)',
      }}
    >
      <p style={{ color: 'var(--color-danger)', fontSize: 14 }}>{message}</p>
    </div>
  )
}
