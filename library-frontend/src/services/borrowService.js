import api from './api'

const borrowService = {
  borrowBook: (payload) => api.post('/borrow', payload).then((res) => res.data),

  returnBook: (borrowRecordId) =>
    api.post('/borrow/return', { borrowRecordId }).then((res) => res.data),

  getHistory: () => api.get('/borrow/history').then((res) => res.data),

  getActive: () => api.get('/borrow/active').then((res) => res.data),

  getForMember: (memberId) =>
    api.get(`/borrow/member/${memberId}`).then((res) => res.data),
}

export default borrowService
