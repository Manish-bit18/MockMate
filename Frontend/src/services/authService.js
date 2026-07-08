import api from './api'

export const authService = {
  register(data) {
    return api.post('/api/auth/register', data)
  },

  login(data) {
    return api.post('/api/auth/login', data)
  },

  getMe() {
    const userId = localStorage.getItem('token')
    return api.get('/api/auth/profile', { headers: { 'X-User-Id': userId } })
  },

  updateProfile(data) {
    return api.put('/api/auth/profile', data)
  },
}
