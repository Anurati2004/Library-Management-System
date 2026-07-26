import { useEffect, useState } from 'react'
import Layout from '../components/Layout'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'
import Modal from '../components/Modal'
import borrowService from '../services/borrowService'

export default function ReturnBook() {
  const [active, setActive] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [recordToReturn, setRecordToReturn] = useState(null)
  const [returnError, setReturnError] = useState('')
  const [lastReturned, setLastReturned] = useState(null)

  async function loadActive() {
    setLoading(true)
    setError('')
    try {
      const data = await borrowService.getActive()
      setActive(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadActive()
  }, [])

  async function confirmReturn() {
    setReturnError('')
    try {
      const result = await borrowService.returnBook(recordToReturn.id)
      setLastReturned(result)
      setRecordToReturn(null)
      loadActive()
    } catch (err) {
      setReturnError(err.message)
    }
  }

  const today = new Date().toISOString().slice(0, 10)

  return (
    <Layout title="Return Book">
      {lastReturned && (
        <div className="mb-4 rounded-md border border-sage/30 bg-sage/5 px-4 py-3 text-sm text-sage">
          <span className="font-medium">{lastReturned.bookTitle}</span> was returned by{' '}
          <span className="font-medium">{lastReturned.memberName}</span>.{' '}
          {lastReturned.fineAmount > 0
            ? `A late fine of ₹${lastReturned.fineAmount.toFixed(2)} applies.`
            : 'It was returned on time — no fine.'}
        </div>
      )}

      {loading && <Loader label="Loading active loans…" />}
      {!loading && error && <ErrorMessage message={error} onRetry={loadActive} />}

      {!loading && !error && (
        <div className="card overflow-x-auto">
          {active.length === 0 ? (
            <p className="px-6 py-10 text-center text-sm text-ink/50">
              No books are currently on loan.
            </p>
          ) : (
            <table className="min-w-full divide-y divide-ink50 text-sm">
              <thead className="bg-ink50/50 text-left text-xs uppercase tracking-wide text-ink/60">
                <tr>
                  <th className="px-4 py-3">Book</th>
                  <th className="px-4 py-3">Member</th>
                  <th className="px-4 py-3">Borrowed</th>
                  <th className="px-4 py-3">Due</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink50">
                {active.map((r) => (
                  <tr key={r.id} className="hover:bg-parchment/60">
                    <td className="px-4 py-3 font-medium text-ink">{r.bookTitle}</td>
                    <td className="px-4 py-3 text-ink/70">{r.memberName}</td>
                    <td className="px-4 py-3 text-ink/70">{r.borrowDate}</td>
                    <td className="px-4 py-3">
                      <span className={r.dueDate < today ? 'font-medium text-rust' : 'text-ink/70'}>
                        {r.dueDate}
                        {r.dueDate < today ? ' (overdue)' : ''}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button className="btn-primary px-3 py-1.5 text-xs" onClick={() => setRecordToReturn(r)}>
                        Mark Returned
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      <Modal
        open={!!recordToReturn}
        title="Confirm return"
        onClose={() => setRecordToReturn(null)}
        footer={
          <>
            <button className="btn-secondary" onClick={() => setRecordToReturn(null)}>
              Cancel
            </button>
            <button className="btn-primary" onClick={confirmReturn}>
              Confirm Return
            </button>
          </>
        }
      >
        <p>
          Mark <span className="font-medium text-ink">{recordToReturn?.bookTitle}</span> as returned by{' '}
          <span className="font-medium text-ink">{recordToReturn?.memberName}</span>? Any late fine (₹10/day) will be
          calculated automatically.
        </p>
        {returnError && <ErrorMessage message={returnError} />}
      </Modal>
    </Layout>
  )
}
