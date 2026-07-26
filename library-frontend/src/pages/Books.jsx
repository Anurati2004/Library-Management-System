import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout'
import SearchBar from '../components/SearchBar'
import BookTable from '../components/BookTable'
import Pagination from '../components/Pagination'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'
import Modal from '../components/Modal'
import bookService from '../services/bookService'

const PAGE_SIZE = 6

export default function Books() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [keyword, setKeyword] = useState('')
  const [page, setPage] = useState(1)
  const [bookToDelete, setBookToDelete] = useState(null)
  const [deleteError, setDeleteError] = useState('')

  async function loadBooks() {
    setLoading(true)
    setError('')
    try {
      const data = await bookService.getAll()
      setBooks(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadBooks()
  }, [])

  // Search runs client-side against the already-loaded list for instant
  // feedback; for large catalogs you could swap this for bookService.search().
  const filtered = useMemo(() => {
    if (!keyword.trim()) return books
    const k = keyword.toLowerCase()
    return books.filter(
      (b) =>
        b.title.toLowerCase().includes(k) ||
        b.author.toLowerCase().includes(k) ||
        (b.category || '').toLowerCase().includes(k)
    )
  }, [books, keyword])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  function handleSearchChange(value) {
    setKeyword(value)
    setPage(1)
  }

  async function confirmDelete() {
    setDeleteError('')
    try {
      await bookService.remove(bookToDelete.id)
      setBookToDelete(null)
      loadBooks()
    } catch (err) {
      setDeleteError(err.message)
    }
  }

  return (
    <Layout title="Books">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchBar value={keyword} onChange={handleSearchChange} placeholder="Search by title, author, category…" />
        <Link to="/books/add" className="btn-primary">
          + Add Book
        </Link>
      </div>

      {loading && <Loader label="Loading books…" />}
      {!loading && error && <ErrorMessage message={error} onRetry={loadBooks} />}

      {!loading && !error && (
        <>
          <BookTable books={pageItems} onDelete={setBookToDelete} />
          <div className="card mt-4">
            <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
          </div>
        </>
      )}

      <Modal
        open={!!bookToDelete}
        title="Delete this book?"
        onClose={() => setBookToDelete(null)}
        footer={
          <>
            <button className="btn-secondary" onClick={() => setBookToDelete(null)}>
              Cancel
            </button>
            <button className="btn-danger px-4 py-2 text-sm" onClick={confirmDelete}>
              Delete
            </button>
          </>
        }
      >
        <p>
          This will permanently remove <span className="font-medium text-ink">{bookToDelete?.title}</span> from the
          catalog. This cannot be undone.
        </p>
        {deleteError && <ErrorMessage message={deleteError} />}
      </Modal>
    </Layout>
  )
}
