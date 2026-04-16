import request from '../utils/request'

export const vendorApi = {
  auth(data) {
    return request.post('/api/vendor/auth', data)
  },

  getProfile() {
    return request.get('/api/vendor/profile')
  },

  createStall(data) {
    return request.post('/api/stall', data)
  },

  updateStall(id, data) {
    return request.put(`/api/stall/${id}`, data)
  },

  deleteStall(id) {
    return request.delete(`/api/stall/${id}`)
  },

  updateStallStatus(id, status) {
    return request.put(`/api/stall/${id}/status`, { status })
  },

  getStats() {
    return request.get('/api/vendor/stats')
  }
}
