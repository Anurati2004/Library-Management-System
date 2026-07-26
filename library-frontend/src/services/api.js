import axios from 'axios'

// Base URL of the Spring Boot backend.
export const API_BASE_URL = 'http://localhost:8080/api'

// A single shared Axios instance - every *Service.js file builds on this,
// so headers/base URL only need to be configured once.
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Normalizes backend error responses (see ErrorResponse.java) into a
// plain string message that components can show directly.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const backendMessage = error?.response?.data?.message
    const friendlyMessage = backendMessage || error.message || 'Something went wrong'
    return Promise.reject(new Error(friendlyMessage))
  }
)

export default api
