import axios from 'axios'
import { API_BASE_URL } from '../utils/constants'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    const userStr = localStorage.getItem('user')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    if (userStr) {
      try {
        const user = JSON.parse(userStr)
        if (user.id) {
          config.headers['X-User-Id'] = user.id
        }
      } catch { /* ignore parse errors */ }
    }
    return config
  },
  (error) => Promise.reject(error)
)

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default api
