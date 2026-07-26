import { useNavigate, Link } from 'react-router-dom'
import { useState } from 'react'
import Layout from '../components/Layout'
import BookForm from '../components/BookForm'
import ErrorMessage from '../components/ErrorMessage'
import bookService from '../services/bookService'

export default function AddBook() {
  const navigate = useNavigate()
  const [error, setError] = useState('')

  async function handleSubmit(values) {
    setError('')
    try {
      await bookService.create(values)
      navigate('/books')
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <Layout title="Add Book">
      <div className="mb-4">
        <Link to="/books" className="text-sm text-ink/60 hover:text-ink">
          ← Back to Books
        </Link>
      </div>
      {error && (
        <div className="mb-4">
          <ErrorMessage message={error} />
        </div>
      )}
      <BookForm onSubmit={handleSubmit} submitLabel="Add Book" />
    </Layout>
  )
}
