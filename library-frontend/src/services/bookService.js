import api from './api'

// All network calls related to Books live here so pages never call
// axios directly - keeps components clean and endpoints in one place.
const bookService = {
  getAll: () => api.get('/books').then((res) => res.data),

  getById: (id) => api.get(`/books/${id}`).then((res) => res.data),

  create: (book) => api.post('/books', book).then((res) => res.data),

  update: (id, book) => api.put(`/books/${id}`, book).then((res) => res.data),

  remove: (id) => api.delete(`/books/${id}`).then((res) => res.data),

  search: (keyword) =>
    api.get('/books/search', { params: { keyword } }).then((res) => res.data),
}

export default bookService
