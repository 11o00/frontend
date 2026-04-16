import { defineStore } from 'pinia'
import { userApi } from '../api/user'

export const useUserStore = defineStore('user', {
  state: () => ({
    userInfo: uni.getStorageSync('userInfo') || null,
    token: uni.getStorageSync('token') || '',
    location: null
  }),

  getters: {
    isLoggedIn: (state) => !!state.token,
    userName: (state) => state.userInfo?.nickname || (state.token ? '用户' : '未登录')
  },

  actions: {
    async login(data) {
      try {
        const res = await userApi.login(data)
        if (res.code !== 200) {
          throw new Error(res.message || '登录失败')
        }
        this.token = res.data.token
        this.userInfo = res.data.userInfo
        uni.setStorageSync('token', res.data.token)
        uni.setStorageSync('userInfo', res.data.userInfo)
        return res
      } catch (error) {
        throw error
      }
    },

    async loginWithCode(code) {
      try {
        const res = await userApi.wxLogin(code)
        this.token = res.data.token
        this.userInfo = res.data.userInfo
        uni.setStorageSync('token', res.data.token)
        uni.setStorageSync('userInfo', res.data.userInfo)
        return res
      } catch (error) {
        throw error
      }
    },

    async register(data) {
      try {
        const res = await userApi.register(data)
        return res
      } catch (error) {
        throw error
      }
    },

    async sendSmsCode(phone, type = 'register') {
      try {
        const res = await userApi.sendSmsCode(phone, type)
        return res
      } catch (error) {
        throw error
      }
    },

    async resetPassword(data) {
      try {
        const res = await userApi.resetPassword(data)
        return res
      } catch (error) {
        throw error
      }
    },

    async logout() {
      try {
        await userApi.logout()
      } catch (error) {
        console.error('退出登录失败:', error)
      } finally {
        this.token = ''
        this.userInfo = null
        uni.removeStorageSync('token')
        uni.removeStorageSync('userInfo')
      }
    },

    async refreshToken() {
      try {
        const res = await userApi.refreshToken()
        this.token = res.data.token
        uni.setStorageSync('token', res.data.token)
        return res
      } catch (error) {
        this.logout()
        throw error
      }
    },

    async getProfile() {
      try {
        const res = await userApi.getProfile()
        this.userInfo = res.data
        uni.setStorageSync('userInfo', res.data)
        return res
      } catch (error) {
        throw error
      }
    },

    async updateProfile(data) {
      try {
        const res = await userApi.updateProfile(data)
        this.userInfo = res.data
        uni.setStorageSync('userInfo', res.data)
        return res
      } catch (error) {
        throw error
      }
    },

    async updateAvatar(avatar) {
      try {
        const res = await userApi.updateAvatar(avatar)
        this.userInfo = res.data
        uni.setStorageSync('userInfo', res.data)
        return res
      } catch (error) {
        throw error
      }
    },

    setLocation(location) {
      this.location = location
    },

    async getFollows(params) {
      try {
        return await userApi.getFollows(params)
      } catch (error) {
        throw error
      }
    },

    async followStall(stallId) {
      try {
        return await userApi.followStall(stallId)
      } catch (error) {
        throw error
      }
    },

    async unfollowStall(stallId) {
      try {
        return await userApi.unfollowStall(stallId)
      } catch (error) {
        throw error
      }
    },

    async getNotifications(params) {
      try {
        return await userApi.getNotifications(params)
      } catch (error) {
        throw error
      }
    },

    async markNotificationRead(notificationId) {
      try {
        return await userApi.markNotificationRead(notificationId)
      } catch (error) {
        throw error
      }
    },

    async markAllNotificationsRead() {
      try {
        return await userApi.markAllNotificationsRead()
      } catch (error) {
        throw error
      }
    }
  }
})
