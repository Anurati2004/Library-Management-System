import { useState } from 'react'

const emptyMember = {
  name: '',
  email: '',
  phone: '',
  address: '',
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function MemberForm({ initialValues, onSubmit, submitLabel = 'Save Member' }) {
  const [values, setValues] = useState({ ...emptyMember, ...initialValues })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  function handleChange(e) {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
  }

  function validate() {
    const next = {}
    if (!values.name.trim()) next.name = 'Name is required'
    if (!values.email.trim()) next.email = 'Email is required'
    else if (!emailPattern.test(values.email)) next.email = 'Enter a valid email address'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    setSubmitting(true)
    try {
      await onSubmit(values)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card space-y-5 p-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="form-label">Name</label>
          <input name="name" value={values.name} onChange={handleChange} className="form-input" />
          {errors.name && <p className="form-error">{errors.name}</p>}
        </div>

        <div>
          <label className="form-label">Email</label>
          <input name="email" value={values.email} onChange={handleChange} className="form-input" />
          {errors.email && <p className="form-error">{errors.email}</p>}
        </div>

        <div>
          <label className="form-label">Phone</label>
          <input name="phone" value={values.phone} onChange={handleChange} className="form-input" />
        </div>

        <div className="sm:col-span-2">
          <label className="form-label">Address</label>
          <textarea
            name="address"
            value={values.address}
            onChange={handleChange}
            rows={3}
            className="form-input"
          />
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
