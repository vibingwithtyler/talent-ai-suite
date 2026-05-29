export default function LoadingState({ message = 'Processing...' }) {
  return (
    <div
      className="loading-card rounded flex flex-col items-center justify-center gap-4 p-12"
      style={{ border: '1px solid var(--color-border)', background: 'var(--color-surface)', minHeight: 200 }}
    >
      <div className="spinner" />
      <p style={{ color: 'var(--color-text-secondary)', fontSize: 14 }}>{message}</p>
    </div>
  )
}
