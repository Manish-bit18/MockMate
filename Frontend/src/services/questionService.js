import api from './api'

export const questionService = {
  generate(data) {
    return api.post('/api/questions/generate', data)
  },
}
