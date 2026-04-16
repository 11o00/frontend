import request from '../utils/request'

export const adminApi = {
  login(data) {
    return request.post('/api/admin/login', data)
  },

  getUsers() {
    return request.get('/api/admin/users')
  },

  getVendors() {
    return request.get('/api/admin/vendors')
  },

  auditVendor(id, status) {
    return request.put(`/api/admin/vendor/${id}/status`, { status })
  },

  getStalls() {
    return request.get('/api/admin/stalls')
  },

  auditStall(id, status) {
    return request.put(`/api/admin/stall/${id}/status`, { status })
  },

  getStats() {
    return request.get('/api/admin/stats')
  }
}
