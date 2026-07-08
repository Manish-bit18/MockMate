import api from './api'

export const historyService = {
  getAll() {
    return api.get('/api/history')
  },

  delete(id) {
    return api.delete(`/api/history/${id}`)
  },
}
