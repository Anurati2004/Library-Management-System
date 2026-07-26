import { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import Layout from '../components/Layout'
import MemberForm from '../components/MemberForm'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'
import memberService from '../services/memberService'

export default function EditMember() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [member, setMember] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    memberService
      .getById(id)
      .then(setMember)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  async function handleSubmit(values) {
    setError('')
    try {
      await memberService.update(id, values)
      navigate('/members')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <Layout title="Edit Member">
      <div className="mb-4">
        <Link to="/members" className="text-sm text-ink/60 hover:text-ink">
          ← Back to Members
        </Link>
      </div>

      {loading && <Loader label="Loading member…" />}
      {!loading && error && !member && <ErrorMessage message={error} />}

      {!loading && member && (
        <>
          {error && (
            <div className="mb-4">
              <ErrorMessage message={error} />
            </div>
          )}
          <MemberForm initialValues={member} onSubmit={handleSubmit} submitLabel="Save Changes" />
        </>
      )}
    </Layout>
  )
}
