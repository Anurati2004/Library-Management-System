import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Layout from '../components/Layout'
import SearchBar from '../components/SearchBar'
import MemberTable from '../components/MemberTable'
import Pagination from '../components/Pagination'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'
import Modal from '../components/Modal'
import memberService from '../services/memberService'

const PAGE_SIZE = 6

export default function Members() {
  const [members, setMembers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [keyword, setKeyword] = useState('')
  const [page, setPage] = useState(1)
  const [memberToDelete, setMemberToDelete] = useState(null)
  const [deleteError, setDeleteError] = useState('')

  async function loadMembers() {
    setLoading(true)
    setError('')
    try {
      const data = await memberService.getAll()
      setMembers(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadMembers()
  }, [])

  const filtered = useMemo(() => {
    if (!keyword.trim()) return members
    const k = keyword.toLowerCase()
    return members.filter(
      (m) => m.name.toLowerCase().includes(k) || m.email.toLowerCase().includes(k)
    )
  }, [members, keyword])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const pageItems = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  function handleSearchChange(value) {
    setKeyword(value)
    setPage(1)
  }

  async function confirmDelete() {
    setDeleteError('')
    try {
      await memberService.remove(memberToDelete.id)
      setMemberToDelete(null)
      loadMembers()
    } catch (err) {
      setDeleteError(err.message)
    }
  }

  return (
    <Layout title="Members">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchBar value={keyword} onChange={handleSearchChange} placeholder="Search by name or email…" />
        <Link to="/members/add" className="btn-primary">
          + Add Member
        </Link>
      </div>

      {loading && <Loader label="Loading members…" />}
      {!loading && error && <ErrorMessage message={error} onRetry={loadMembers} />}

      {!loading && !error && (
        <>
          <MemberTable members={pageItems} onDelete={setMemberToDelete} />
          <div className="card mt-4">
            <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
          </div>
        </>
      )}

      <Modal
        open={!!memberToDelete}
        title="Delete this member?"
        onClose={() => setMemberToDelete(null)}
        footer={
          <>
            <button className="btn-secondary" onClick={() => setMemberToDelete(null)}>
              Cancel
            </button>
            <button className="btn-danger px-4 py-2 text-sm" onClick={confirmDelete}>
              Delete
            </button>
          </>
        }
      >
        <p>
          This will permanently remove <span className="font-medium text-ink">{memberToDelete?.name}</span> from the
          member list. This cannot be undone.
        </p>
        {deleteError && <ErrorMessage message={deleteError} />}
      </Modal>
    </Layout>
  )
}
