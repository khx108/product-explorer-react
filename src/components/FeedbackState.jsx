export function ErrorState({ message, onRetry }) {
  return (
    <div className="state-panel state-error" role="alert">
      <span className="state-icon">!</span>
      <h2>Something went wrong</h2>
      <p>{message || 'Please try again.'}</p>
      {onRetry && <button className="button button-dark" onClick={onRetry}>Try again</button>}
    </div>
  );
}

export function EmptyState({ title = 'Nothing to show yet', message, action }) {
  return (
    <div className="state-panel empty-state">
      <span className="empty-icon">⌕</span>
      <h2>{title}</h2>
      {message && <p>{message}</p>}
      {action}
    </div>
  );
}
