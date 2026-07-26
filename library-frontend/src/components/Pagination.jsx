export default function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <div className="flex items-center justify-between border-t border-ink50 px-4 py-3">
      <button
        className="btn-secondary"
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
      >
        ← Prev
      </button>

      <div className="flex gap-1">
        {pages.map((p) => (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            className={`h-8 w-8 rounded-md text-sm font-medium transition ${
              p === page ? 'bg-ink text-paper' : 'text-ink/70 hover:bg-ink50'
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      <button
        className="btn-secondary"
        disabled={page === totalPages}
        onClick={() => onPageChange(page + 1)}
      >
        Next →
      </button>
    </div>
  )
}
