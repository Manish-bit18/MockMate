import api from './api'

export const interviewService = {
  generate(data) {
    return api.post('/api/interviews/generate', data)
  },

  getAll() {
    return api.get('/api/interviews')
  },

  getById(id) {
    return api.get(`/api/interviews/${id}`)
  },

  submit(id, data) {
    return api.post(`/api/interviews/${id}/submit`, data)
  },
}
