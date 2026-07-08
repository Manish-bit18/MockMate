import api from './api'

export const reportService = {
  getById(id) {
    return api.get(`/api/reports/${id}`)
  },
}
