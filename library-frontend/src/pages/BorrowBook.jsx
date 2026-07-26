import { useEffect, useState } from 'react'
import Layout from '../components/Layout'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'
import bookService from '../services/bookService'
import memberService from '../services/memberService'
import borrowService from '../services/borrowService'

export default function BorrowBook() {
  const [books, setBooks] = useState([])
  const [members, setMembers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(null)

  const [bookId, setBookId] = useState('')
  const [memberId, setMemberId] = useState('')
  const [dueDays, setDueDays] = useState(14)

  async function loadData() {
    setLoading(true)
    setError('')
    try {
      const [b, m] = await Promise.all([bookService.getAll(), memberService.getAll()])
      setBooks(b)
      setMembers(m)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSuccess(null)
    if (!bookId || !memberId) {
      setError('Please select both a book and a member')
      return
    }
    setSubmitting(true)
    try {
      const record = await borrowService.borrowBook({
        bookId: Number(bookId),
        memberId: Number(memberId),
        dueDays: Number(dueDays) || 14,
      })
      setSuccess(record)
      setBookId('')
      setMemberId('')
      loadData()
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  const availableBooks = books.filter((b) => b.availableCopies > 0)

  return (
    <Layout title="Borrow Book">
      {loading && <Loader label="Loading books and members…" />}
      {!loading && error && books.length === 0 && <ErrorMessage message={error} onRetry={loadData} />}

      {!loading && (
        <div className="max-w-xl">
          {error && (
            <div className="mb-4">
              <ErrorMessage message={error} />
            </div>
          )}

          {success && (
            <div className="mb-4 rounded-md border border-sage/30 bg-sage/5 px-4 py-3 text-sm text-sage">
              <span className="font-medium">{success.bookTitle}</span> was borrowed by{' '}
              <span className="font-medium">{success.memberName}</span>. Due back{' '}
              <span className="font-medium">{success.dueDate}</span>.
            </div>
          )}

          <form onSubmit={handleSubmit} className="card space-y-5 p-6">
            <div>
              <label className="form-label">Book</label>
              <select value={bookId} onChange={(e) => setBookId(e.target.value)} className="form-input">
                <option value="">Select a book…</option>
                {availableBooks.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.title} — {b.availableCopies} available
                  </option>
                ))}
              </select>
              {availableBooks.length === 0 && (
                <p className="mt-1 text-xs text-ink/50">No books currently have available copies.</p>
              )}
            </div>

            <div>
              <label className="form-label">Member</label>
              <select value={memberId} onChange={(e) => setMemberId(e.target.value)} className="form-input">
                <option value="">Select a member…</option>
                {members.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.name} ({m.email})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="form-label">Loan period (days)</label>
              <input
                type="number"
                min={1}
                value={dueDays}
                onChange={(e) => setDueDays(e.target.value)}
                className="form-input"
              />
            </div>

            <div className="flex justify-end pt-2">
              <button type="submit" disabled={submitting} className="btn-primary">
                {submitting ? 'Borrowing…' : 'Confirm Borrow'}
              </button>
            </div>
          </form>
        </div>
      )}
    </Layout>
  )
}
