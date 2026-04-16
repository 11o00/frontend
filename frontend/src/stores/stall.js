import { defineStore } from 'pinia'
import { stallApi } from '../api/stall'

export const useStallStore = defineStore('stall', {
  state: () => ({
    nearbyStalls: [],
    currentStall: null,
    categories: [],
    searchResults: []
  }),

  getters: {
    openStalls: (state) => state.nearbyStalls.filter(s => s.status === 'open')
  },

  actions: {
    async getNearby(data) {
      try {
        const res = await stallApi.getNearby(data)
        this.nearbyStalls = res
        return res
      } catch (error) {
        throw error
      }
    },

    async getDetail(id) {
      try {
        const res = await stallApi.getDetail(id)
        this.currentStall = res
        return res
      } catch (error) {
        throw error
      }
    },

    async search(data) {
      try {
        const res = await stallApi.search(data)
        this.searchResults = res
        return res
      } catch (error) {
        throw error
      }
    },

    async rate(data) {
      try {
        return await stallApi.rate(data)
      } catch (error) {
        throw error
      }
    },

    async getCategories() {
      try {
        const res = await stallApi.getCategories()
        this.categories = res
        return res
      } catch (error) {
        throw error
      }
    }
  }
})
