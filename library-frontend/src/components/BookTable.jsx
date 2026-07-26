import { Link } from 'react-router-dom'

export default function BookTable({ books, onDelete }) {
  if (books.length === 0) {
    return (
      <div className="card px-6 py-10 text-center text-sm text-ink/50">
        No books found. Try a different search, or add a new title.
      </div>
    )
  }

  return (
    <div className="card overflow-x-auto">
      <table className="min-w-full divide-y divide-ink50 text-sm">
        <thead className="bg-ink50/50 text-left text-xs uppercase tracking-wide text-ink/60">
          <tr>
            <th className="px-4 py-3">Title</th>
            <th className="px-4 py-3">Author</th>
            <th className="px-4 py-3">Category</th>
            <th className="px-4 py-3">Year</th>
            <th className="px-4 py-3">Copies</th>
            <th className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-ink50">
          {books.map((book) => (
            <tr key={book.id} className="hover:bg-parchment/60">
              <td className="px-4 py-3 font-medium text-ink">{book.title}</td>
              <td className="px-4 py-3 text-ink/70">{book.author}</td>
              <td className="px-4 py-3 text-ink/70">{book.category || '—'}</td>
              <td className="px-4 py-3 text-ink/70">{book.publicationYear}</td>
              <td className="px-4 py-3">
                <span
                  className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                    book.availableCopies > 0
                      ? 'bg-sage/10 text-sage'
                      : 'bg-rust/10 text-rust'
                  }`}
                >
                  {book.availableCopies} / {book.totalCopies} available
                </span>
              </td>
              <td className="px-4 py-3">
                <div className="flex justify-end gap-2">
                  <Link to={`/books/edit/${book.id}`} className="btn-secondary px-3 py-1.5 text-xs">
                    Edit
                  </Link>
                  <button onClick={() => onDelete(book)} className="btn-danger">
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
