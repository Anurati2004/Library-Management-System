import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'
import bookService from '../services/bookService'
import memberService from '../services/memberService'
import borrowService from '../services/borrowService'

export default function Dashboard() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [stats, setStats] = useState({
    totalBooks: 0,
    totalCopies: 0,
    availableCopies: 0,
    totalMembers: 0,
    activeBorrows: 0,
    overdue: 0,
  })
  const [recent, setRecent] = useState([])

  async function loadData() {
    setLoading(true)
    setError('')
    try {
      const [books, members, active, history] = await Promise.all([
        bookService.getAll(),
        memberService.getAll(),
        borrowService.getActive(),
        borrowService.getHistory(),
      ])

      const today = new Date().toISOString().slice(0, 10)
      const overdue = active.filter((r) => r.dueDate < today).length
      const totalCopies = books.reduce((sum, b) => sum + b.totalCopies, 0)
      const availableCopies = books.reduce((sum, b) => sum + b.availableCopies, 0)

      setStats({
        totalBooks: books.length,
        totalCopies,
        availableCopies,
        totalMembers: members.length,
        activeBorrows: active.length,
        overdue,
      })
      setRecent(history.slice(-5).reverse())
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const cards = [
    { label: 'Titles in catalog', value: stats.totalBooks, hint: `${stats.availableCopies} of ${stats.totalCopies} copies free`, to: '/books' },
    { label: 'Registered members', value: stats.totalMembers, hint: 'View all members', to: '/members' },
    { label: 'Books on loan', value: stats.activeBorrows, hint: 'Currently borrowed', to: '/history' },
    { label: 'Overdue loans', value: stats.overdue, hint: 'Past their due date', to: '/history', danger: true },
  ]

  return (
    <Layout title="Dashboard">
      {loading && <Loader label="Loading dashboard…" />}
      {!loading && error && <ErrorMessage message={error} onRetry={loadData} />}

      {!loading && !error && (
        <div className="space-y-8">
          <div>
            <p className="text-sm text-ink/60">
              A quick read on the shelves today — like the summary card at the front of a catalog drawer.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {cards.map((c) => (
              <Link
                key={c.label}
                to={c.to}
                className="card block p-5 transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <p className="text-xs uppercase tracking-wide text-ink/50">{c.label}</p>
                <p className={`mt-2 font-display text-3xl font-semibold ${c.danger && c.value > 0 ? 'text-rust' : 'text-ink'}`}>
                  {c.value}
                </p>
                <p className="mt-1 text-xs text-ink/50">{c.hint}</p>
              </Link>
            ))}
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <Link to="/borrow" className="btn-primary justify-center py-3">
              ➜ Borrow a Book
            </Link>
            <Link to="/return" className="btn-secondary justify-center py-3">
              ⟲ Return a Book
            </Link>
            <Link to="/books/add" className="btn-secondary justify-center py-3">
              + Add New Book
            </Link>
          </div>

          <div>
            <h2 className="mb-3 font-display text-lg font-semibold text-ink">Recent Activity</h2>
            <div className="card overflow-x-auto">
              {recent.length === 0 ? (
                <p className="px-6 py-8 text-center text-sm text-ink/50">No borrow activity yet.</p>
              ) : (
                <table className="min-w-full divide-y divide-ink50 text-sm">
                  <thead className="bg-ink50/50 text-left text-xs uppercase tracking-wide text-ink/60">
                    <tr>
                      <th className="px-4 py-3">Book</th>
                      <th className="px-4 py-3">Member</th>
                      <th className="px-4 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-ink50">
                    {recent.map((r) => (
                      <tr key={r.id}>
                        <td className="px-4 py-3 font-medium text-ink">{r.bookTitle}</td>
                        <td className="px-4 py-3 text-ink/70">{r.memberName}</td>
                        <td className="px-4 py-3 text-ink/70">{r.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </div>
      )}
    </Layout>
  )
}
