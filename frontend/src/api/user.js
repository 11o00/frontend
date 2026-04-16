import request from '../utils/request'

export const userApi = {
  login(data) {
    return request.post('/api/auth/login', data)
  },

  wxLogin(code) {
    return request.post('/api/auth/wx/login', { code })
  },

  register(data) {
    return request.post('/api/auth/register', data)
  },

  sendSmsCode(phone, type = 'register') {
    return request.post('/api/auth/sms/send', { phone, type })
  },

  resetPassword(data) {
    return request.post('/api/auth/password/reset', data)
  },

  logout() {
    return request.post('/api/auth/logout')
  },

  refreshToken() {
    return request.post('/api/auth/token/refresh')
  },

  getProfile() {
    return request.get('/api/user/profile')
  },

  updateProfile(data) {
    return request.put('/api/user/profile', data)
  },

  updateAvatar(avatar) {
    return request.put('/api/user/avatar', { avatar })
  },

  getFollows(params) {
    return request.get('/api/user/follows', { params })
  },

  followStall(stallId) {
    return request.post('/api/user/follow', { stallId })
  },

  unfollowStall(stallId) {
    return request.delete(`/api/user/follow/${stallId}`)
  },

  getNotifications(params) {
    return request.get('/api/user/notifications', { params })
  },

  markNotificationRead(notificationId) {
    return request.put(`/api/user/notifications/${notificationId}/read`)
  },

  markAllNotificationsRead() {
    return request.put('/api/user/notifications/read-all')
  }
}
