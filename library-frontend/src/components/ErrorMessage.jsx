export default function ErrorMessage({ message, onRetry }) {
  if (!message) return null

  return (
    <div className="flex items-start justify-between gap-4 rounded-md border border-rust/30 bg-rust/5 px-4 py-3 text-sm text-rust">
      <div className="flex items-start gap-2">
        <span aria-hidden="true">⚠</span>
        <span>{message}</span>
      </div>
      {onRetry && (
        <button onClick={onRetry} className="shrink-0 font-medium underline hover:no-underline">
          Try again
        </button>
      )}
    </div>
  )
}
