import { useEffect, useMemo, useState } from 'react'
import Layout from '../components/Layout'
import SearchBar from '../components/SearchBar'
import BorrowHistoryTable from '../components/BorrowHistoryTable'
import Pagination from '../components/Pagination'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'
import borrowService from '../services/borrowService'

const PAGE_SIZE = 8
const STATUS_FILTERS = ['ALL', 'BORROWED', 'RETURNED']

export default function BorrowHistory() {
  const [records, setRecords] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [keyword, setKeyword] = useState('')
  const [status, setStatus] = useState('ALL')
  const [page, setPage] = useState(1)

  async function loadHistory() {
    setLoading(true)
    setError('')
    try {
      const data = await borrowService.getHistory()
      setRecords(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadHistory()
  }, [])

  const filtered = useMemo(() => {
    let list = records
    if (status !== 'ALL') {
      list = list.filter((r) => r.status === status)
    }
    if (keyword.trim()) {
      const k = keyword.toLowerCase()
      list = list.filter(
        (r) => r.bookTitle.toLowerCase().includes(k) || r.memberName.toLowerCase().includes(k)
      )
    }
    return [...list].sort((a, b) => (a.borrowDate < b.borrowDate ? 1 : -1))
  }, [records, keyword, status])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  function handleSearchChange(value) {
    setKeyword(value)
    setPage(1)
  }

  return (
    <Layout title="Borrow History">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchBar value={keyword} onChange={handleSearchChange} placeholder="Search by book or member…" />
        <div className="flex gap-1">
          {STATUS_FILTERS.map((s) => (
            <button
              key={s}
              onClick={() => {
                setStatus(s)
                setPage(1)
              }}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition ${
                status === s ? 'bg-ink text-paper' : 'bg-paper text-ink/60 border border-ink50 hover:bg-ink50'
              }`}
            >
              {s === 'ALL' ? 'All' : s.charAt(0) + s.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
      </div>

      {loading && <Loader label="Loading borrow history…" />}
      {!loading && error && <ErrorMessage message={error} onRetry={loadHistory} />}

      {!loading && !error && (
        <>
          <BorrowHistoryTable records={pageItems} />
          <div className="card mt-4">
            <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
          </div>
        </>
      )}
    </Layout>
  )
}
