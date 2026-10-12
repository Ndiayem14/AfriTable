export default function EmptyState({ title, message, actionLabel, onAction, children }) {
  return (
    <div className="empty">
      <h3>{title}</h3>
      <p className="muted">{message}</p>
      {actionLabel && (
        <button type="button" className="btn" onClick={onAction}>{actionLabel}</button>
      )}
      {children}
    </div>
  )
}
