import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import Layout from '../components/Layout'
import MemberForm from '../components/MemberForm'
import ErrorMessage from '../components/ErrorMessage'
import memberService from '../services/memberService'

export default function AddMember() {
  const navigate = useNavigate()
  const [error, setError] = useState('')

  async function handleSubmit(values) {
    setError('')
    try {
      await memberService.create(values)
      navigate('/members')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <Layout title="Add Member">
      <div className="mb-4">
        <Link to="/members" className="text-sm text-ink/60 hover:text-ink">
          ← Back to Members
        </Link>
      </div>
      {error && (
        <div className="mb-4">
          <ErrorMessage message={error} />
        </div>
      )}
      <MemberForm onSubmit={handleSubmit} submitLabel="Add Member" />
    </Layout>
  )
}
