import { useEffect, useState } from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import Layout from '../components/Layout'
import BookForm from '../components/BookForm'
import Loader from '../components/Loader'
import ErrorMessage from '../components/ErrorMessage'
import bookService from '../services/bookService'

export default function EditBook() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    bookService
      .getById(id)
      .then(setBook)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [id])

  async function handleSubmit(values) {
    setError('')
    try {
      await bookService.update(id, values)
      navigate('/books')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <Layout title="Edit Book">
      <div className="mb-4">
        <Link to="/books" className="text-sm text-ink/60 hover:text-ink">
          ← Back to Books
        </Link>
      </div>

      {loading && <Loader label="Loading book…" />}
      {!loading && error && !book && <ErrorMessage message={error} />}

      {!loading && book && (
        <>
          {error && (
            <div className="mb-4">
              <ErrorMessage message={error} />
            </div>
          )}
          <BookForm initialValues={book} onSubmit={handleSubmit} submitLabel="Save Changes" />
        </>
      )}
    </Layout>
  )
}
