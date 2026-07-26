import { useState } from 'react'

const emptyBook = {
  title: '',
  author: '',
  isbn: '',
  category: '',
  publicationYear: '',
  totalCopies: '',
}

export default function BookForm({ initialValues, onSubmit, submitLabel = 'Save Book' }) {
  const [values, setValues] = useState({ ...emptyBook, ...initialValues })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
  }

  function validate() {
    const next = {}
    if (!values.title.trim()) next.title = 'Title is required'
    if (!values.author.trim()) next.author = 'Author is required'
    if (!values.isbn.trim()) next.isbn = 'ISBN is required'
    if (!values.publicationYear) next.publicationYear = 'Publication year is required'
    else if (values.publicationYear < 1000) next.publicationYear = 'Enter a valid year'
    if (!values.totalCopies) next.totalCopies = 'Total copies is required'
    else if (values.totalCopies < 1) next.totalCopies = 'Must be at least 1'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    try {
      await onSubmit({
        ...values,
        publicationYear: Number(values.publicationYear),
        totalCopies: Number(values.totalCopies),
      })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-5 p-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="form-label">Title</label>
          <input name="title" value={values.title} onChange={handleChange} className="form-input" />
          {errors.title && <p className="form-error">{errors.title}</p>}
        </div>

        <div>
          <label className="form-label">Author</label>
          <input name="author" value={values.author} onChange={handleChange} className="form-input" />
          {errors.author && <p className="form-error">{errors.author}</p>}
        </div>

        <div>
          <label className="form-label">ISBN</label>
          <input name="isbn" value={values.isbn} onChange={handleChange} className="form-input" />
          {errors.isbn && <p className="form-error">{errors.isbn}</p>}
        </div>

        <div>
          <label className="form-label">Category</label>
          <input name="category" value={values.category} onChange={handleChange} className="form-input" />
        </div>

        <div>
          <label className="form-label">Publication Year</label>
          <input
            type="number"
            name="publicationYear"
            value={values.publicationYear}
            onChange={handleChange}
            className="form-input"
          />
          {errors.publicationYear && <p className="form-error">{errors.publicationYear}</p>}
        </div>

        <div>
          <label className="form-label">Total Copies</label>
          <input
            type="number"
            name="totalCopies"
            value={values.totalCopies}
            onChange={handleChange}
            className="form-input"
          />
          {errors.totalCopies && <p className="form-error">{errors.totalCopies}</p>}
        </div>
      </div>

      <div className="flex justify-end gap-2 pt-2">
        <button type="submit" disabled={submitting} className="btn-primary">
          {submitting ? 'Saving…' : submitLabel}
        </button>
      </div>
    </form>
  )
}
