import request from '../utils/request'

export const stallApi = {
  getNearby(data) {
    return request.post('/api/stall/nearby', data)
  },

  getDetail(id) {
    return request.get(`/api/stall/${id}`)
  },

  search(data) {
    return request.post('/api/stall/search', data)
  },

  rate(data) {
    return request.post('/api/stall/rate', data)
  },

  getCategories() {
    return request.get('/api/stall/categories')
  }
}
