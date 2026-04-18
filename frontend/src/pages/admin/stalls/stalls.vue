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
        <text class="page-title">摊位管理</text>
        <text class="page-desc">管理平台摊位，查看摊位信息和状态</text>
      </view>

      <!-- 搜索和筛选 -->
      <view class="search-filter">
        <view class="search-box" :class="{ searching: isSearching, 'has-results': !!actualSearchKeyword }">
          <text class="search-icon-left">🔍</text>
          <input
            v-model="searchKeyword"
            class="search-input"
            placeholder="搜索摊位名称、地址、摊主昵称、手机号"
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
            v-for="stall in suggestions"
            :key="stall.id"
            class="suggestion-item"
            @click="selectSuggestion(stall)"
          >
            <image class="suggestion-avatar" :src="stall.image" mode="aspectFill"></image>
            <view class="suggestion-info">
              <text class="suggestion-name">{{ stall.name }}</text>
              <text class="suggestion-phone">{{ stall.vendorName }} · {{ stall.address }}</text>
            </view>
            <text class="suggestion-type">{{ categoryMap[stall.category] }}</text>
          </view>
        </view>
        <view v-if="actualSearchKeyword && filteredStalls.length > 0" class="search-result-tip">
          <text class="tip-icon">✓</text>
          <text class="tip-text">找到 <text class="highlight">{{ filteredStalls.length }}</text> 个匹配"<text class="highlight">{{ actualSearchKeyword }}</text>"的摊位</text>
          <text class="tip-detail">（共 {{ allStalls.length }} 个）</text>
        </view>
        <view v-if="actualSearchKeyword && filteredStalls.length === 0" class="search-result-tip empty">
          <text class="tip-icon">✗</text>
          <text class="tip-text">未找到匹配"<text class="highlight">{{ actualSearchKeyword }}</text>"的摊位</text>
          <text class="tip-suggest">可尝试名称、地址、摊主或手机号片段</text>
        </view>
        <view class="filter-options">
          <view class="filter-item">
            <text class="filter-label">状态:</text>
            <view class="filter-select" @click="showStatusPicker = true">
              <text class="select-text">{{ statusFilter === '' ? '全部' : statusMap[statusFilter] }}</text>
              <text class="select-arrow">▼</text>
            </view>
          </view>
          <view class="filter-item">
            <text class="filter-label">分类:</text>
            <view class="filter-select" @click="showCategoryPicker = true">
              <text class="select-text">{{ categoryFilter === '' ? '全部' : categoryMap[categoryFilter] }}</text>
              <text class="select-arrow">▼</text>
            </view>
          </view>
          <view class="filter-item">
            <text class="filter-label">登记时间:</text>
            <view class="filter-select" @click="showTimePicker = true">
              <text class="select-text">{{ timeFilter === '' ? '全部' : timeMap[timeFilter] }}</text>
              <text class="select-arrow">▼</text>
            </view>
          </view>
          <button class="reset-btn" @click="resetFilters">重置</button>
        </view>
      </view>

      <view v-if="showStatusPicker" class="picker-overlay" @click="showStatusPicker = false">
        <view class="picker-menu" @click.stop>
          <view class="picker-item" :class="{ active: statusFilter === '' }" @click="selectStatus('')"><text>全部</text></view>
          <view class="picker-item" :class="{ active: statusFilter === 'active' }" @click="selectStatus('active')"><text>活跃</text></view>
          <view class="picker-item" :class="{ active: statusFilter === 'inactive' }" @click="selectStatus('inactive')"><text>不活跃</text></view>
          <view class="picker-item" :class="{ active: statusFilter === 'pending' }" @click="selectStatus('pending')"><text>待审核</text></view>
          <view class="picker-item" :class="{ active: statusFilter === 'banned' }" @click="selectStatus('banned')"><text>封禁</text></view>
        </view>
      </view>
      <view v-if="showCategoryPicker" class="picker-overlay" @click="showCategoryPicker = false">
        <view class="picker-menu" @click.stop>
          <view class="picker-item" :class="{ active: categoryFilter === '' }" @click="selectCategory('')"><text>全部</text></view>
          <view class="picker-item" :class="{ active: categoryFilter === 'food' }" @click="selectCategory('food')"><text>美食小吃</text></view>
          <view class="picker-item" :class="{ active: categoryFilter === 'fruit' }" @click="selectCategory('fruit')"><text>水果生鲜</text></view>
          <view class="picker-item" :class="{ active: categoryFilter === 'daily' }" @click="selectCategory('daily')"><text>日用百货</text></view>
          <view class="picker-item" :class="{ active: categoryFilter === 'other' }" @click="selectCategory('other')"><text>其他</text></view>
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
        <button class="action-btn primary" @click="exportStalls">导出摊位</button>
        <button class="action-btn secondary" @click="batchActions">批量操作</button>
      </view>

      <!-- 摊位列表 -->
      <view class="users-table">
        <view class="table-header">
          <view class="table-cell checkbox">
            <checkbox v-model="selectAll" @change="selectAllStalls"></checkbox>
          </view>
          <view class="table-cell">摊位ID</view>
          <view class="table-cell">摊位信息</view>
          <view class="table-cell">摊主</view>
          <view class="table-cell">分类</view>
          <view class="table-cell">状态</view>
          <view class="table-cell">操作</view>
        </view>
        <view class="table-body">
          <view 
            class="table-row" 
            v-for="stall in pagedStalls" 
            :key="stall.id"
          >
            <view class="table-cell checkbox">
              <checkbox v-model="stall.selected"></checkbox>
            </view>
            <view class="table-cell">{{ stall.id }}</view>
            <view class="table-cell">
              <view class="user-info">
                <image class="user-avatar" :src="stall.image" mode="aspectFill"></image>
                <view class="user-details">
                  <text class="user-nickname">{{ stall.name }}</text>
                  <text class="user-phone">{{ stall.address }}</text>
                  <text class="user-wechat">{{ stall.views }} 次浏览</text>
                </view>
              </view>
            </view>
            <view class="table-cell">{{ stall.vendorName }}</view>
            <view class="table-cell">{{ categoryMap[stall.category] }}</view>
            <view class="table-cell">
              <view class="status-badge" :class="stall.status">
                {{ statusMap[stall.status] }}
              </view>
            </view>
            <view class="table-cell actions">
              <button class="action-btn small primary" @click="viewStallDetail(stall)">查看</button>
              <button class="action-btn small secondary" @click="editStall(stall)">编辑</button>
              <button class="action-btn small danger" @click="deleteStall(stall)">删除</button>
            </view>
          </view>
          <view v-if="filteredStalls.length === 0" class="empty-state">
            <text class="empty-icon">🔍</text>
            <text class="empty-text">暂无匹配的摊位</text>
            <button class="empty-btn" @click="resetFilters">清除筛选</button>
          </view>
        </view>
      </view>

      <!-- 分页 -->
      <view v-if="filteredStalls.length > 0" class="pagination">
        <view class="page-info">
          <text>共 {{ filteredStalls.length }} 条记录</text>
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

const currentMenu = ref('stalls')
const unreadCount = ref(5)

const searchKeyword = ref('')
const actualSearchKeyword = ref('')
const statusFilter = ref('')
const categoryFilter = ref('')
const timeFilter = ref('')
const selectAll = ref(false)
const showStatusPicker = ref(false)
const showCategoryPicker = ref(false)
const showTimePicker = ref(false)
const isSearching = ref(false)
const showSuggestions = ref(false)

let searchTimer = null
let suggestionTimer = null

const currentPage = ref(1)
const pageSize = ref(10)

const statusMap = {
  active: '活跃',
  inactive: '不活跃',
  banned: '封禁',
  pending: '待审核'
}

const categoryMap = {
  food: '美食小吃',
  fruit: '水果生鲜',
  daily: '日用百货',
  other: '其他'
}

const timeMap = {
  '7d': '近7天',
  '30d': '近30天',
  '90d': '近90天',
  '365d': '近一年'
}

const allStalls = ref([
  { id: 1, name: '张记小吃摊', address: '北京市朝阳区建国路88号', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=food%20stall%20image&image_size=square', vendorName: '张记小吃', vendorPhone: '13800138001', registerTime: '2026-03-20 10:30', category: 'food', views: 1258, status: 'active', selected: false },
  { id: 2, name: '李记水果摊', address: '上海市浦东新区世纪大道100号', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=fruit%20stall%20image&image_size=square', vendorName: '李记水果', vendorPhone: '13800138002', registerTime: '2026-04-16 14:00', category: 'fruit', views: 864, status: 'active', selected: false },
  { id: 3, name: '王记百货摊', address: '广州市天河区体育西路66号', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=general%20store%20stall%20image&image_size=square', vendorName: '王记百货', vendorPhone: '13900003333', registerTime: '2026-04-10 09:15', category: 'daily', views: 532, status: 'pending', selected: false },
  { id: 4, name: '赵记烧烤摊', address: '深圳市南山区科技园南路18号', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=bbq%20stall%20image&image_size=square', vendorName: '赵记烧烤', vendorPhone: '13700004444', registerTime: '2026-02-01 16:30', category: 'food', views: 987, status: 'inactive', selected: false },
  { id: 5, name: '钱记奶茶摊', address: '杭州市西湖区文三路259号', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=bubble%20tea%20stall%20image&image_size=square', vendorName: '钱记奶茶', vendorPhone: '18812340000', registerTime: '2026-04-17 11:00', category: 'food', views: 756, status: 'active', selected: false },
  { id: 6, name: '夜市豆浆铺', address: '成都市锦江区春熙路东段12号', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=soy%20milk%20stall&image_size=square', vendorName: '摊主小刘', vendorPhone: '13600005555', registerTime: '2025-11-20 08:00', category: 'food', views: 320, status: 'active', selected: false }
])

const getStallSearchFields = (stall) => [
  stall.id,
  stall.name,
  stall.address,
  stall.vendorName,
  stall.vendorPhone,
  stall.registerTime,
  categoryMap[stall.category],
  statusMap[stall.status],
  stall.views
]

const suggestions = computed(() => {
  const keyword = normalizeSearchKeyword(searchKeyword.value)
  if (!keyword) return []

  return allStalls.value
    .map(stall => ({
      ...stall,
      _score: scoreSearchFields(getStallSearchFields(stall), keyword)
    }))
    .filter(stall => stall._score >= 0)
    .sort((a, b) => b._score - a._score)
    .slice(0, 5)
})

const filteredStalls = computed(() => {
  let list = allStalls.value
  const kw = normalizeSearchKeyword(actualSearchKeyword.value)
  if (kw) {
    list = list
      .filter(stall => matchSearchFields(getStallSearchFields(stall), kw))
      .slice()
      .sort((a, b) => scoreSearchFields(getStallSearchFields(b), kw) - scoreSearchFields(getStallSearchFields(a), kw))
  }
  if (statusFilter.value) list = list.filter(s => s.status === statusFilter.value)
  if (categoryFilter.value) list = list.filter(s => s.category === categoryFilter.value)
  if (timeFilter.value) list = list.filter(s => withinTimeRange(s.registerTime, timeFilter.value))
  return list
})

const totalPages = computed(() => Math.max(1, Math.ceil(filteredStalls.value.length / pageSize.value)))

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

const pagedStalls = computed(() => {
  const start = (currentPage.value - 1) * pageSize.value
  return filteredStalls.value.slice(start, start + pageSize.value)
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

watch(filteredStalls, () => {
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

const selectSuggestion = (stall) => {
  if (searchTimer) clearTimeout(searchTimer)
  if (suggestionTimer) clearTimeout(suggestionTimer)
  searchKeyword.value = stall.name
  actualSearchKeyword.value = stall.name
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
    const total = filteredStalls.value.length
    uni.showToast({
      title: total > 0 ? `Matched ${total} stalls` : 'No matched stalls',
      icon: total > 0 ? 'success' : 'none',
      duration: 1500
    })
  })
}

const selectStatus = (v) => {
  statusFilter.value = v
  showStatusPicker.value = false
  showSuggestions.value = false
  currentPage.value = 1
}

const selectCategory = (v) => {
  categoryFilter.value = v
  showCategoryPicker.value = false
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
  } else if (menu === 'reviews') {
    uni.navigateTo({ url: '/pages/admin/reviews/reviews' })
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
  statusFilter.value = ''
  categoryFilter.value = ''
  timeFilter.value = ''
  selectAll.value = false
  isSearching.value = false
  showSuggestions.value = false
  showStatusPicker.value = false
  showCategoryPicker.value = false
  showTimePicker.value = false
  currentPage.value = 1
  allStalls.value.forEach(stall => {
    stall.selected = false
  })
}

// 全选（当前筛选结果）
const selectAllStalls = (e) => {
  const selected = e.detail.value
  const ids = new Set(filteredStalls.value.map(s => s.id))
  allStalls.value.forEach(stall => {
    if (ids.has(stall.id)) stall.selected = selected
  })
}

// 导出摊位
const exportStalls = () => {
  uni.showToast({ title: '导出摊位功能开发中', icon: 'none' })
}

// 批量操作
const batchActions = () => {
  const selectedStalls = allStalls.value.filter(stall => stall.selected)
  if (selectedStalls.length === 0) {
    uni.showToast({ title: '请选择要操作的摊位', icon: 'none' })
    return
  }
  uni.showToast({ title: `已选择 ${selectedStalls.length} 个摊位`, icon: 'none' })
}

// 查看摊位详情
const viewStallDetail = (stall) => {
  uni.showToast({ title: `查看摊位 ${stall.name} 的详情`, icon: 'none' })
}

// 编辑摊位
const editStall = (stall) => {
  uni.showToast({ title: `编辑摊位 ${stall.name}`, icon: 'none' })
}

// 删除摊位
const deleteStall = (stall) => {
  uni.showModal({
    title: '删除摊位',
    content: `确定要删除摊位 ${stall.name} 吗？`,
    success: (res) => {
      if (res.confirm) {
        uni.showToast({ title: '摊位删除成功', icon: 'success' })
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
  console.log('摊位管理页面加载')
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
  border-radius: 8px;
  border: 2px solid #e2e8f0;
  flex-shrink: 0;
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
  max-width: 120px;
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
  grid-template-columns: 60px 80px 1fr 120px 100px 100px 180px;
  padding: 16px 20px;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
  font-weight: 600;
  font-size: 14px;
  color: #333;
}

.table-row {
  display: grid;
  grid-template-columns: 60px 80px 1fr 120px 100px 100px 180px;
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
  align-items: center;
  font-size: 14px;
  color: #333;
}

.table-cell.checkbox {
  justify-content: center;
}

/* 用户信息 */
.user-info {
  display: flex;
  align-items: center;
  gap: 12px;
}

.user-avatar {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  border: 2px solid #e2e8f0;
}

.user-details {
  flex: 1;
}

.user-nickname {
  font-weight: 500;
  color: #333;
  display: block;
  margin-bottom: 4px;
}

.user-phone {
  font-size: 12px;
  color: #64748b;
  display: block;
  margin-bottom: 2px;
}

.user-wechat {
  font-size: 12px;
  color: #10b981;
  display: block;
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

.status-badge.active {
  background: rgba(16, 185, 129, 0.1);
  color: #10b981;
}

.status-badge.inactive {
  background: rgba(156, 163, 175, 0.1);
  color: #64748b;
}

.status-badge.banned {
  background: rgba(239, 68, 68, 0.1);
  color: #ef4444;
}

.status-badge.pending {
  background: rgba(245, 158, 11, 0.1);
  color: #f59e0b;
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
    grid-template-columns: 60px 80px 1fr 100px 80px 80px 150px;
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
    grid-column: 3;
  }
  
  .table-header .table-cell:nth-child(6),
  .table-row .table-cell:nth-child(6) {
    grid-column: 4;
  }
  
  .table-header .table-cell:nth-child(7),
  .table-row .table-cell:nth-child(7) {
    grid-column: 2 / -1;
    margin-top: 8px;
  }
}
</style>
