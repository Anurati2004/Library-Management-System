export default function Modal({ open, title, children, onClose, footer }) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 px-4">
      <div className="w-full max-w-md rounded-lg bg-paper shadow-xl">
        <div className="flex items-center justify-between border-b border-ink50 px-5 py-4">
          <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
          <button
            onClick={onClose}
            className="text-ink/50 hover:text-ink"
            aria-label="Close dialog"
          >
            ✕
          </button>
        </div>
        <div className="px-5 py-4 text-sm text-ink/80">{children}</div>
        {footer && <div className="flex justify-end gap-2 border-t border-ink50 px-5 py-4">{footer}</div>}
      </div>
    </div>
  )
}
