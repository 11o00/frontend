<template>
  <view class="admin-dashboard">
    <!-- 顶部导航栏 -->
    <view class="admin-header">
      <view class="header-left">
        <view class="logo-section">
          <view class="admin-logo">🎯</view>
          <text class="admin-title">觅摊管理平台</text>
        </view>
      </view>
      <view class="header-right">
        <view class="notification-icon" @click="showNotifications">
          <text class="icon">🔔</text>
          <view v-if="unreadCount > 0" class="badge">{{ unreadCount }}</view>
        </view>
        <view class="admin-info">
          <image class="admin-avatar" src="/static/logo.png" mode="aspectFill"></image>
          <text class="admin-name">管理员</text>
        </view>
      </view>
    </view>

    <!-- 侧边栏导航 -->
    <view class="admin-sidebar">
      <view class="sidebar-menu">
        <view 
          class="menu-item" 
          :class="{ active: currentMenu === 'dashboard' }"
          @click="switchMenu('dashboard')"
        >
          <text class="menu-icon">📊</text>
          <text class="menu-text">数据概览</text>
        </view>
        <view 
          class="menu-item" 
          :class="{ active: currentMenu === 'users' }"
          @click="switchMenu('users')"
        >
          <text class="menu-icon">👥</text>
          <text class="menu-text">用户管理</text>
        </view>
        <view 
          class="menu-item" 
          :class="{ active: currentMenu === 'vendors' }"
          @click="switchMenu('vendors')"
        >
          <text class="menu-icon">🏪</text>
          <text class="menu-text">摊主管理</text>
        </view>
        <view 
          class="menu-item" 
          :class="{ active: currentMenu === 'stalls' }"
          @click="switchMenu('stalls')"
        >
          <text class="menu-icon">📍</text>
          <text class="menu-text">摊位管理</text>
        </view>
        <view 
          class="menu-item" 
          :class="{ active: currentMenu === 'reviews' }"
          @click="switchMenu('reviews')"
        >
          <text class="menu-icon">⭐</text>
          <text class="menu-text">评价管理</text>
        </view>
        <view 
          class="menu-item" 
          :class="{ active: currentMenu === 'settings' }"
          @click="switchMenu('settings')"
        >
          <text class="menu-icon">⚙️</text>
          <text class="menu-text">系统设置</text>
        </view>
      </view>
    </view>

    <!-- 主内容区域 -->
    <view class="admin-main">
      <!-- 页面标题 -->
      <view class="page-header">
        <text class="page-title">评价管理</text>
        <text class="page-desc">管理平台评价，查看评价内容和处理举报</text>
      </view>

      <!-- 搜索和筛选 -->
      <view class="search-filter">
        <view class="search-box" :class="{ searching: isSearching, 'has-results': !!actualSearchKeyword }">
          <text class="search-icon-left">🔍</text>
          <input
            v-model="searchKeyword"
            class="search-input"
            placeholder="搜索用户昵称、手机号、评价内容"
            confirm-type="search"
            @input="handleInput"
            @confirm="submitSearchSafe"
          />
          <view class="search-actions">
            <text v-if="isSearching" class="search-loading">⏳</text>
            <text v-if="searchKeyword" class="search-clear" @click="clearSearch">✕</text>
          </view>
        </view>
        <view v-if="showSuggestions && suggestions.length > 0" class="search-suggestions">
          <view
            v-for="review in suggestions"
            :key="review.id"
            class="suggestion-item"
            @click="selectSuggestion(review)"
          >
            <view class="suggestion-avatar suggestion-rating">{{ review.rating }}★</view>
            <view class="suggestion-info">
              <text class="suggestion-name">{{ review.userName }} · {{ review.stallName }}</text>
              <text class="suggestion-phone">{{ review.content }}</text>
            </view>
            <text class="suggestion-type">{{ statusMap[review.status] }}</text>
          </view>
        </view>
        <view v-if="actualSearchKeyword && filteredReviews.length > 0" class="search-result-tip">
          <text class="tip-icon">✓</text>
          <text class="tip-text">找到 <text class="highlight">{{ filteredReviews.length }}</text> 条匹配"<text class="highlight">{{ actualSearchKeyword }}</text>"的评价</text>
          <text class="tip-detail">（共 {{ allReviews.length }} 条）</text>
        </view>
        <view v-if="actualSearchKeyword && filteredReviews.length === 0" class="search-result-tip empty">
          <text class="tip-icon">✗</text>
          <text class="tip-text">未找到匹配"<text class="highlight">{{ actualSearchKeyword }}</text>"的评价</text>
          <text class="tip-suggest">可尝试用户昵称、手机号或评价关键词</text>
        </view>
        <view class="filter-options">
          <view class="filter-item">
            <text class="filter-label">评分:</text>
            <view class="filter-select" @click="showRatingPicker = true">
              <text class="select-text">{{ ratingFilter === '' ? '全部' : ratingFilter + '星' }}</text>
              <text class="select-arrow">▼</text>
            </view>
          </view>
          <view class="filter-item">
            <text class="filter-label">状态:</text>
            <view class="filter-select" @click="showStatusPicker = true">
              <text class="select-text">{{ statusFilter === '' ? '全部' : statusMap[statusFilter] }}</text>
              <text class="select-arrow">▼</text>
            </view>
          </view>
          <view class="filter-item">
            <text class="filter-label">评价时间:</text>
            <view class="filter-select" @click="showTimePicker = true">
              <text class="select-text">{{ timeFilter === '' ? '全部' : timeMap[timeFilter] }}</text>
              <text class="select-arrow">▼</text>
            </view>
          </view>
          <button class="reset-btn" @click="resetFilters">重置</button>
        </view>
      </view>

      <view v-if="showRatingPicker" class="picker-overlay" @click="showRatingPicker = false">
        <view class="picker-menu" @click.stop>
          <view class="picker-item" :class="{ active: ratingFilter === '' }" @click="selectRating('')"><text>全部</text></view>
          <view v-for="n in 5" :key="n" class="picker-item" :class="{ active: ratingFilter === n }" @click="selectRating(n)"><text>{{ n }}星</text></view>
        </view>
      </view>
      <view v-if="showStatusPicker" class="picker-overlay" @click="showStatusPicker = false">
        <view class="picker-menu" @click.stop>
          <view class="picker-item" :class="{ active: statusFilter === '' }" @click="selectStatus('')"><text>全部</text></view>
          <view class="picker-item" :class="{ active: statusFilter === 'normal' }" @click="selectStatus('normal')"><text>正常</text></view>
          <view class="picker-item" :class="{ active: statusFilter === 'reported' }" @click="selectStatus('reported')"><text>已举报</text></view>
          <view class="picker-item" :class="{ active: statusFilter === 'deleted' }" @click="selectStatus('deleted')"><text>已删除</text></view>
        </view>
      </view>
      <view v-if="showTimePicker" class="picker-overlay" @click="showTimePicker = false">
        <view class="picker-menu" @click.stop>
          <view class="picker-item" :class="{ active: timeFilter === '' }" @click="selectTime('')"><text>全部</text></view>
          <view class="picker-item" :class="{ active: timeFilter === '7d' }" @click="selectTime('7d')"><text>近7天</text></view>
          <view class="picker-item" :class="{ active: timeFilter === '30d' }" @click="selectTime('30d')"><text>近30天</text></view>
          <view class="picker-item" :class="{ active: timeFilter === '90d' }" @click="selectTime('90d')"><text>近90天</text></view>
          <view class="picker-item" :class="{ active: timeFilter === '365d' }" @click="selectTime('365d')"><text>近一年</text></view>
        </view>
      </view>

      <!-- 操作按钮 -->
      <view class="action-buttons">
        <button class="action-btn primary" @click="exportReviews">导出评价</button>
        <button class="action-btn secondary" @click="batchActions">批量操作</button>
      </view>

      <!-- 评价列表 -->
      <view class="users-table">
        <view class="table-header">
          <view class="table-cell checkbox">
            <checkbox v-model="selectAll" @change="selectAllReviews"></checkbox>
          </view>
          <view class="table-cell">评价ID</view>
          <view class="table-cell">评价内容</view>
          <view class="table-cell">用户</view>
          <view class="table-cell">摊位</view>
          <view class="table-cell">评分</view>
          <view class="table-cell">状态</view>
          <view class="table-cell">操作</view>
        </view>
        <view class="table-body">
          <view 
            class="table-row" 
            v-for="review in pagedReviews" 
            :key="review.id"
          >
            <view class="table-cell checkbox">
              <checkbox v-model="review.selected"></checkbox>
            </view>
            <view class="table-cell">{{ review.id }}</view>
            <view class="table-cell">
              <text class="review-content">{{ review.content }}</text>
              <text class="review-time">{{ review.createTime }}</text>
            </view>
            <view class="table-cell">
              <text class="user-nickname">{{ review.userName }}</text>
              <text class="user-phone-row">{{ review.userPhone }}</text>
            </view>
            <view class="table-cell">{{ review.stallName }}</view>
            <view class="table-cell">
              <view class="rating-stars">
                <text v-for="i in 5" :key="i" class="star" :class="{ active: i <= review.rating }">{{ i <= review.rating ? '★' : '☆' }}</text>
              </view>
            </view>
            <view class="table-cell">
              <view class="status-badge" :class="review.status">
                {{ statusMap[review.status] }}
              </view>
            </view>
            <view class="table-cell actions">
              <button class="action-btn small primary" @click="viewReviewDetail(review)">查看</button>
              <button class="action-btn small secondary" @click="editReview(review)">编辑</button>
              <button class="action-btn small danger" @click="deleteReview(review)">删除</button>
            </view>
          </view>
          <view v-if="filteredReviews.length === 0" class="empty-state">
            <text class="empty-icon">🔍</text>
            <text class="empty-text">暂无匹配的评价</text>
            <button class="empty-btn" @click="resetFilters">清除筛选</button>
          </view>
        </view>
      </view>

      <!-- 分页 -->
      <view v-if="filteredReviews.length > 0" class="pagination">
        <view class="page-info">
          <text>共 {{ filteredReviews.length }} 条记录</text>
        </view>
        <view class="page-controls">
          <button 
            class="page-btn" 
            :disabled="currentPage === 1"
            @click="changePage(currentPage - 1)"
          >上一页</button>
          <view class="page-numbers">
            <button 
              class="page-number" 
              v-for="num in displayedPages" 
              :key="num"
              :class="{ active: num === currentPage }"
              @click="changePage(num)"
            >{{ num }}</button>
          </view>
          <button 
            class="page-btn" 
            :disabled="currentPage === totalPages"
            @click="changePage(currentPage + 1)"
          >下一页</button>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted, computed, watch, nextTick } from 'vue'
import {
  ADMIN_SEARCH_DEBOUNCE_MS,
  normalizeSearchKeyword,
  matchSearchFields,
  scoreSearchFields,
  withinTimeRange
} from '../../../utils/adminFilters.js'

const currentMenu = ref('reviews')
const unreadCount = ref(5)

const searchKeyword = ref('')
const actualSearchKeyword = ref('')
const ratingFilter = ref('')
const statusFilter = ref('')
const timeFilter = ref('')
const selectAll = ref(false)
const showRatingPicker = ref(false)
const showStatusPicker = ref(false)
const showTimePicker = ref(false)
const isSearching = ref(false)
const showSuggestions = ref(false)

let searchTimer = null
let suggestionTimer = null

const currentPage = ref(1)
const pageSize = ref(10)

const statusMap = {
  normal: '正常',
  reported: '已举报',
  deleted: '已删除'
}

const timeMap = {
  '7d': '近7天',
  '30d': '近30天',
  '90d': '近90天',
  '365d': '近一年'
}

const allReviews = ref([
  { id: 1, content: '摊位很干净，食物味道不错，服务态度好！', userName: '张三', userPhone: '13800138001', stallName: '张记小吃摊', rating: 5, createTime: '2026-04-17 10:30', status: 'normal', selected: false },
  { id: 2, content: '水果很新鲜，价格合理，值得推荐。', userName: '李四', userPhone: '13800138002', stallName: '李记水果摊', rating: 4, createTime: '2026-04-16 09:15', status: 'normal', selected: false },
  { id: 3, content: '服务态度差，食物不新鲜，不推荐。', userName: '王五', userPhone: '13800138003', stallName: '王记百货摊', rating: 1, createTime: '2026-03-25 16:45', status: 'reported', selected: false },
  { id: 4, content: '烧烤味道很好，价格实惠，下次还会来。', userName: '赵六', userPhone: '13700004444', stallName: '赵记烧烤摊', rating: 5, createTime: '2026-03-25 14:20', status: 'normal', selected: false },
  { id: 5, content: '奶茶味道不错，环境整洁。', userName: '钱七', userPhone: '18812340000', stallName: '钱记奶茶摊', rating: 4, createTime: '2026-02-10 11:15', status: 'normal', selected: false },
  { id: 6, content: '排队有点久，但味道值得。', userName: 'Alice', userPhone: '13900009999', stallName: '夜市豆浆铺', rating: 3, createTime: '2026-01-05 18:00', status: 'normal', selected: false },
  { id: 7, content: '138开头的用户测试评价关键词', userName: '测试员', userPhone: '13611112222', stallName: '张记小吃摊', rating: 2, createTime: '2025-12-01 12:00', status: 'normal', selected: false }
])

const getReviewSearchFields = (review) => [
  review.id,
  review.content,
  review.userName,
  review.userPhone,
  review.stallName,
  review.rating,
  review.createTime,
  statusMap[review.status]
]

const suggestions = computed(() => {
  const keyword = normalizeSearchKeyword(searchKeyword.value)
  if (!keyword) return []

  return allReviews.value
    .map(review => ({
      ...review,
      _score: scoreSearchFields(getReviewSearchFields(review), keyword)
    }))
    .filter(review => review._score >= 0)
    .sort((a, b) => b._score - a._score)
    .slice(0, 5)
})

const filteredReviews = computed(() => {
  let list = allReviews.value
  const kw = normalizeSearchKeyword(actualSearchKeyword.value)
  if (kw) {
    list = list
      .filter(review => matchSearchFields(getReviewSearchFields(review), kw))
      .slice()
      .sort((a, b) => scoreSearchFields(getReviewSearchFields(b), kw) - scoreSearchFields(getReviewSearchFields(a), kw))
  }
  if (ratingFilter.value !== '') {
    const n = Number(ratingFilter.value)
    list = list.filter(r => r.rating === n)
  }
  if (statusFilter.value) {
    list = list.filter(r => r.status === statusFilter.value)
  }
  if (timeFilter.value) {
    list = list.filter(r => withinTimeRange(r.createTime, timeFilter.value))
  }
  return list
})

const totalPages = computed(() => Math.max(1, Math.ceil(filteredReviews.value.length / pageSize.value)))

const displayedPages = computed(() => {
  const pages = []
  const maxPages = 6
  const total = totalPages.value
  if (total <= maxPages) {
    for (let i = 1; i <= total; i++) pages.push(i)
  } else {
    let start = Math.max(1, currentPage.value - Math.floor(maxPages / 2))
    let end = start + maxPages - 1
    if (end > total) {
      end = total
      start = Math.max(1, end - maxPages + 1)
    }
    for (let i = start; i <= end; i++) pages.push(i)
  }
  return pages
})

const pagedReviews = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return filteredReviews.value.slice(start, start + pageSize.value)
})

watch(searchKeyword, (newVal) => {
  if (searchTimer) clearTimeout(searchTimer)
  if (suggestionTimer) clearTimeout(suggestionTimer)
  const trimmed = String(newVal || '').trim()
  if (!trimmed) {
    actualSearchKeyword.value = ''
    isSearching.value = false
    showSuggestions.value = false
    currentPage.value = 1
    return
  }
  isSearching.value = true
  searchTimer = setTimeout(() => {
    actualSearchKeyword.value = trimmed
    isSearching.value = false
    showSuggestions.value = false
    currentPage.value = 1
  }, ADMIN_SEARCH_DEBOUNCE_MS)

  suggestionTimer = setTimeout(() => {
    showSuggestions.value = true
  }, 180)
})

watch(filteredReviews, () => {
  if (currentPage.value > totalPages.value) {
    currentPage.value = totalPages.value
  }
})

const clearSearch = () => {
  if (searchTimer) clearTimeout(searchTimer)
  if (suggestionTimer) clearTimeout(suggestionTimer)
  searchKeyword.value = ''
  actualSearchKeyword.value = ''
  isSearching.value = false
  showSuggestions.value = false
  currentPage.value = 1
}

const handleInput = (event) => {
  if (!String(event.detail.value || '').trim()) {
    showSuggestions.value = false
  }
}

const selectSuggestion = (review) => {
  if (searchTimer) clearTimeout(searchTimer)
  if (suggestionTimer) clearTimeout(suggestionTimer)
  searchKeyword.value = review.userName
  actualSearchKeyword.value = review.userName
  isSearching.value = false
  showSuggestions.value = false
  currentPage.value = 1
}

const handleSearch = () => {
  if (searchTimer) clearTimeout(searchTimer)
  if (suggestionTimer) clearTimeout(suggestionTimer)
  actualSearchKeyword.value = String(searchKeyword.value || '').trim()
  isSearching.value = false
  showSuggestions.value = false
  currentPage.value = 1
}

const submitSearchSafe = () => {
  handleSearch()
  if (!actualSearchKeyword.value) return
  nextTick(() => {
    const total = filteredReviews.value.length
    uni.showToast({
      title: total > 0 ? `Matched ${total} reviews` : 'No matched reviews',
      icon: total > 0 ? 'success' : 'none',
      duration: 1500
    })
  })
}

const selectRating = (v) => {
  ratingFilter.value = v === '' ? '' : v
  showRatingPicker.value = false
  showSuggestions.value = false
  currentPage.value = 1
}

const selectStatus = (v) => {
  statusFilter.value = v
  showStatusPicker.value = false
  showSuggestions.value = false
  currentPage.value = 1
}

const selectTime = (v) => {
  timeFilter.value = v
  showTimePicker.value = false
  showSuggestions.value = false
  currentPage.value = 1
}

// 切换菜单
const switchMenu = (menu) => {
  if (menu === 'dashboard') {
    uni.navigateTo({ url: '/pages/admin/index/index' })
  } else if (menu === 'users') {
    uni.navigateTo({ url: '/pages/admin/users/users' })
  } else if (menu === 'vendors') {
    uni.navigateTo({ url: '/pages/admin/vendors/vendors' })
  } else if (menu === 'stalls') {
    uni.navigateTo({ url: '/pages/admin/stalls/stalls' })
  } else if (menu === 'settings') {
    uni.navigateTo({ url: '/pages/admin/settings/settings' })
  }
}

// 重置筛选
const resetFilters = () => {
  if (searchTimer) clearTimeout(searchTimer)
  if (suggestionTimer) clearTimeout(suggestionTimer)
  searchKeyword.value = ''
  actualSearchKeyword.value = ''
  ratingFilter.value = ''
  statusFilter.value = ''
  timeFilter.value = ''
  selectAll.value = false
  isSearching.value = false
  showSuggestions.value = false
  showRatingPicker.value = false
  showStatusPicker.value = false
  showTimePicker.value = false
  currentPage.value = 1
  allReviews.value.forEach(review => {
    review.selected = false
  })
}

// 全选（当前筛选结果）
const selectAllReviews = (e) => {
  const selected = e.detail.value
  const ids = new Set(filteredReviews.value.map(r => r.id))
  allReviews.value.forEach(review => {
    if (ids.has(review.id)) review.selected = selected
  })
}

// 导出评价
const exportReviews = () => {
  uni.showToast({ title: '导出评价功能开发中', icon: 'none' })
}

// 批量操作
const batchActions = () => {
  const selectedReviews = allReviews.value.filter(review => review.selected)
  if (selectedReviews.length === 0) {
    uni.showToast({ title: '请选择要操作的评价', icon: 'none' })
    return
  }
  uni.showToast({ title: `已选择 ${selectedReviews.length} 条评价`, icon: 'none' })
}

// 查看评价详情
const viewReviewDetail = (review) => {
  uni.showToast({ title: `查看评价详情`, icon: 'none' })
}

// 编辑评价
const editReview = (review) => {
  uni.showToast({ title: `编辑评价`, icon: 'none' })
}

// 删除评价
const deleteReview = (review) => {
  uni.showModal({
    title: '删除评价',
    content: `确定要删除这条评价吗？`,
    success: (res) => {
      if (res.confirm) {
        uni.showToast({ title: '评价删除成功', icon: 'success' })
      }
    }
  })
}

// 分页
const changePage = (page) => {
  if (page >= 1 && page <= totalPages.value) {
    currentPage.value = page
    console.log('切换到第', page, '页')
    // 这里可以添加分页加载逻辑
  }
}

// 显示通知
const showNotifications = () => {
  uni.showToast({ title: '暂无新通知', icon: 'none' })
}

onMounted(() => {
  console.log('评价管理页面加载')
})
</script>

<style scoped>
.admin-dashboard {
  min-height: 100vh;
  background: #f5f7fa;
  display: flex;
  flex-direction: column;
}

/* 顶部导航栏 */
.admin-header {
  height: 64px;
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
}

.header-left {
  display: flex;
  align-items: center;
}

.logo-section {
  display: flex;
  align-items: center;
  gap: 12px;
}

.admin-logo {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
}

.admin-title {
  font-size: 20px;
  font-weight: 600;
  color: #333;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.notification-icon {
  position: relative;
  padding: 8px;
  cursor: pointer;
}

.notification-icon .icon {
  font-size: 20px;
}

.badge {
  position: absolute;
  top: 4px;
  right: 4px;
  background: #ff4757;
  color: white;
  font-size: 12px;
  padding: 2px 6px;
  border-radius: 10px;
  min-width: 18px;
  text-align: center;
}

.admin-info {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}

.admin-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 2px solid #e2e8f0;
}

.admin-name {
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

/* 侧边栏 */
.admin-sidebar {
  width: 200px;
  background: white;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.1);
  position: fixed;
  top: 64px;
  left: 0;
  bottom: 0;
  z-index: 999;
}

.sidebar-menu {
  padding: 20px 0;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 20px;
  margin: 4px 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.menu-item:hover {
  background: #f8fafc;
}

.menu-item.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.menu-icon {
  font-size: 18px;
  width: 24px;
  text-align: center;
}

.menu-text {
  font-size: 14px;
  font-weight: 500;
}

/* 主内容区域 */
.admin-main {
  margin-left: 200px;
  margin-top: 64px;
  padding: 24px;
  min-height: calc(100vh - 64px);
}

/* 页面标题 */
.page-header {
  margin-bottom: 24px;
}

.page-title {
  font-size: 24px;
  font-weight: 700;
  color: #333;
  display: block;
  margin-bottom: 8px;
}

.page-desc {
  font-size: 14px;
  color: #64748b;
}

/* 搜索和筛选 */
.search-filter {
  background: white;
  border-radius: 12px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  margin-bottom: 24px;
  position: relative;
}

.search-box {
  position: relative;
  margin-bottom: 16px;
  transition: all 0.3s ease;
}

.search-suggestions {
  position: absolute;
  top: 72px;
  left: 20px;
  right: 20px;
  background: white;
  border-radius: 10px;
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.16);
  z-index: 10;
  overflow: hidden;
  border: 1px solid #e2e8f0;
}

.suggestion-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-bottom: 1px solid #f1f5f9;
}

.suggestion-item:last-child {
  border-bottom: none;
}

.suggestion-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 2px solid #e2e8f0;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.suggestion-rating {
  background: rgba(245, 158, 11, 0.12);
  color: #f59e0b;
  font-size: 12px;
  font-weight: 700;
}

.suggestion-info {
  flex: 1;
  min-width: 0;
}

.suggestion-name {
  display: block;
  font-size: 14px;
  color: #0f172a;
  font-weight: 600;
  margin-bottom: 2px;
}

.suggestion-phone {
  display: block;
  font-size: 12px;
  color: #64748b;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.suggestion-type {
  flex-shrink: 0;
  font-size: 11px;
  color: #667eea;
  background: rgba(102, 126, 234, 0.12);
  padding: 4px 8px;
  border-radius: 999px;
}

.search-box.searching { opacity: 0.85; }
.search-box.has-results .search-input { border-color: #667eea; }

.search-icon-left {
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 16px;
  color: #64748b;
  z-index: 1;
}

.search-input {
  width: 100%;
  padding: 12px 44px 12px 40px;
  border: 2px solid #e2e8f0;
  border-radius: 10px;
  font-size: 14px;
  background: #f8fafc;
  box-sizing: border-box;
  transition: all 0.3s ease;
}

.search-input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.15);
  background: white;
}

.search-actions {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  gap: 8px;
}

.search-loading {
  font-size: 16px;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.search-clear {
  font-size: 16px;
  color: #64748b;
  width: 22px;
  height: 22px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
}

.search-result-tip {
  padding: 12px 16px;
  background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%);
  border-radius: 10px;
  margin-bottom: 16px;
  border-left: 4px solid #667eea;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  animation: fadeIn 0.3s ease;
}

.search-result-tip.empty {
  background: linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%);
  border-left-color: #ef4444;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-5px); }
  to { opacity: 1; transform: translateY(0); }
}

.tip-icon { font-size: 16px; font-weight: bold; }
.search-result-tip:not(.empty) .tip-icon { color: #10b981; }
.search-result-tip.empty .tip-icon { color: #ef4444; }
.tip-text { font-size: 13px; color: #334155; flex: 1; }
.tip-detail { font-size: 12px; color: #64748b; }
.tip-suggest { display: block; width: 100%; font-size: 12px; color: #94a3b8; margin-top: 4px; }
.highlight { color: #667eea; font-weight: 600; }
.search-result-tip.empty .highlight { color: #ef4444; }

.picker-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.35);
  z-index: 2000;
  display: flex;
  align-items: center;
  justify-content: center;
}

.picker-menu {
  background: white;
  border-radius: 12px;
  min-width: 220px;
  max-width: 90vw;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.15);
  overflow: hidden;
}

.picker-item {
  padding: 14px 20px;
  font-size: 15px;
  color: #334155;
  border-bottom: 1px solid #f1f5f9;
}

.picker-item:last-child { border-bottom: none; }
.picker-item.active {
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.12) 0%, rgba(118, 75, 162, 0.08) 100%);
  color: #667eea;
  font-weight: 600;
}

.empty-state {
  padding: 48px 24px;
  text-align: center;
  grid-column: 1 / -1;
}

.empty-icon { font-size: 40px; display: block; margin-bottom: 12px; }
.empty-text { font-size: 15px; color: #64748b; display: block; margin-bottom: 16px; }
.empty-btn {
  padding: 8px 20px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
}

.user-nickname {
  font-weight: 600;
  color: #333;
  display: block;
  margin-bottom: 4px;
}

.user-phone-row {
  font-size: 12px;
  color: #64748b;
  display: block;
}

.filter-options {
  display: flex;
  align-items: center;
  gap: 20px;
  flex-wrap: wrap;
}

.filter-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.filter-label {
  font-size: 14px;
  color: #64748b;
  white-space: nowrap;
}

.filter-select {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  background: white;
  cursor: pointer;
  min-width: 120px;
  box-sizing: border-box;
  flex: 1;
  max-width: 200px;
}

.select-text {
  font-size: 14px;
  color: #333;
  flex: 1;
}

.select-arrow {
  font-size: 12px;
  color: #64748b;
}

.reset-btn {
  padding: 8px 16px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 14px;
  color: #64748b;
  cursor: pointer;
  transition: all 0.3s ease;
}

.reset-btn:hover {
  background: #e2e8f0;
}

/* 操作按钮 */
.action-buttons {
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
}

.action-btn {
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.action-btn.primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.action-btn.secondary {
  background: white;
  color: #667eea;
  border: 1px solid #667eea;
}

.action-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

.action-btn.small {
  padding: 6px 12px;
  font-size: 12px;
  margin-right: 8px;
}

.action-btn.danger {
  background: #ef4444;
  color: white;
  border: none;
}

/* 用户列表 */
.users-table {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  overflow: hidden;
  margin-bottom: 24px;
}

.table-header {
  display: grid;
  grid-template-columns: 60px 80px 1fr 100px 120px 80px 100px 180px;
  padding: 16px 20px;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
  font-weight: 600;
  font-size: 14px;
  color: #333;
}

.table-row {
  display: grid;
  grid-template-columns: 60px 80px 1fr 100px 120px 80px 100px 180px;
  padding: 16px 20px;
  border-bottom: 1px solid #f1f5f9;
  transition: all 0.3s ease;
}

.table-row:hover {
  background: #f8fafc;
}

.table-row:last-child {
  border-bottom: none;
}

.table-cell {
  display: flex;
  align-items: flex-start;
  font-size: 14px;
  color: #333;
  padding: 4px 0;
}

.table-cell.checkbox {
  justify-content: center;
  align-items: center;
}

/* 评价内容 */
.review-content {
  display: block;
  margin-bottom: 8px;
  line-height: 1.4;
}

.review-time {
  font-size: 12px;
  color: #94a3b8;
}

/* 评分星星 */
.rating-stars {
  display: flex;
  gap: 2px;
}

.star {
  font-size: 16px;
  color: #e2e8f0;
}

.star.active {
  color: #f59e0b;
}

/* 状态徽章 */
.status-badge {
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
  text-align: center;
  min-width: 60px;
}

.status-badge.normal {
  background: rgba(16, 185, 129, 0.1);
  color: #10b981;
}

.status-badge.reported {
  background: rgba(245, 158, 11, 0.1);
  color: #f59e0b;
}

.status-badge.deleted {
  background: rgba(156, 163, 175, 0.1);
  color: #64748b;
}

/* 操作按钮组 */
.actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

/* 分页 */
.pagination {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: white;
  border-radius: 12px;
  padding: 16px 20px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  flex-wrap: wrap;
  gap: 12px;
}

.page-info {
  font-size: 14px;
  color: #64748b;
  flex-shrink: 0;
}

.page-controls {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  flex: 1;
  justify-content: flex-end;
}

.page-numbers {
  display: flex;
  gap: 4px;
  flex-wrap: wrap;
  max-width: 400px;
}

.page-btn {
  padding: 8px 16px;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 14px;
  color: #64748b;
  cursor: pointer;
  transition: all 0.3s ease;
}

.page-btn:hover:not(:disabled) {
  background: #f8fafc;
  border-color: #667eea;
  color: #667eea;
}

.page-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.page-numbers {
  display: flex;
  gap: 4px;
}

.page-number {
  padding: 8px 12px;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 14px;
  color: #64748b;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 36px;
  text-align: center;
}

.page-number:hover {
  background: #f8fafc;
  border-color: #667eea;
  color: #667eea;
}

.page-number.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-color: #667eea;
}

/* 响应式设计 */
@media (max-width: 1200px) {
  .table-header,
  .table-row {
    grid-template-columns: 60px 80px 1fr 100px 100px 80px 80px 150px;
  }
}

@media (max-width: 768px) {
  .admin-sidebar {
    width: 60px;
  }
  
  .admin-main {
    margin-left: 60px;
  }
  
  .menu-text {
    display: none;
  }
  
  .filter-options {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .table-header,
  .table-row {
    grid-template-columns: 60px 1fr 100px 80px;
  }
  
  .table-header .table-cell:nth-child(3),
  .table-row .table-cell:nth-child(3) {
    grid-column: 2;
  }
  
  .table-header .table-cell:nth-child(4),
  .table-row .table-cell:nth-child(4) {
    display: none;
  }
  
  .table-header .table-cell:nth-child(5),
  .table-row .table-cell:nth-child(5) {
    display: none;
  }
  
  .table-header .table-cell:nth-child(6),
  .table-row .table-cell:nth-child(6) {
    grid-column: 3;
  }
  
  .table-header .table-cell:nth-child(7),
  .table-row .table-cell:nth-child(7) {
    grid-column: 4;
  }
  
  .table-header .table-cell:nth-child(8),
  .table-row .table-cell:nth-child(8) {
    grid-column: 2 / -1;
    margin-top: 8px;
  }
}
</style>
