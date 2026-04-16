import { defineStore } from 'pinia'
import { vendorApi } from '../api/vendor'

export const useVendorStore = defineStore('vendor', {
  state: () => ({
    vendorInfo: null,
    stalls: [],
    stats: null
  }),

  getters: {
    isVendor: (state) => !!state.vendorInfo,
    isVerified: (state) => state.vendorInfo?.status === 'approved'
  },

  actions: {
    async auth(data) {
      try {
        const res = await vendorApi.auth(data)
        this.vendorInfo = res
        uni.setStorageSync('vendorInfo', res)
        return res
      } catch (error) {
        throw error
      }
    },

    async getProfile() {
      try {
        const res = await vendorApi.getProfile()
        this.vendorInfo = res
        uni.setStorageSync('vendorInfo', res)
        return res
      } catch (error) {
        throw error
      }
    },

    async createStall(data) {
      try {
        return await vendorApi.createStall(data)
      } catch (error) {
        throw error
      }
    },

    async updateStall(id, data) {
      try {
        return await vendorApi.updateStall(id, data)
      } catch (error) {
        throw error
      }
    },

    async deleteStall(id) {
      try {
        return await vendorApi.deleteStall(id)
      } catch (error) {
        throw error
      }
    },

    async updateStallStatus(id, status) {
      try {
        return await vendorApi.updateStallStatus(id, status)
      } catch (error) {
        throw error
      }
    },

    async getStats() {
      try {
        const res = await vendorApi.getStats()
        this.stats = res
        return res
      } catch (error) {
        throw error
      }
    }
  }
})
