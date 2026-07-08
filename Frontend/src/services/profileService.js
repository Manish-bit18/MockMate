import api from './api'

export const profileService = {
  getStats() {
    return api.get('/api/auth/stats')
  },
}
