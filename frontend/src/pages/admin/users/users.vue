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
        <text class="page-title">用户管理</text>
        <text class="page-desc">管理平台用户，查看用户信息和活动</text>
      </view>

      <!-- 搜索和筛选 -->
      <view class="search-filter">
        <view class="search-box">
          <input 
            v-model="searchKeyword" 
            class="search-input" 
            placeholder="搜索用户昵称、手机号"
            @input="handleSearch"
          />
          <text class="search-icon">🔍</text>
        </view>
        <view class="filter-options">
          <view class="filter-item">
            <text class="filter-label">状态:</text>
            <view class="filter-select">
              <text class="select-text">{{ statusFilter === '' ? '全部' : statusMap[statusFilter] }}</text>
              <text class="select-arrow">▼</text>
            </view>
          </view>
          <view class="filter-item">
            <text class="filter-label">注册时间:</text>
            <view class="filter-select">
              <text class="select-text">{{ timeFilter === '' ? '全部' : timeMap[timeFilter] }}</text>
              <text class="select-arrow">▼</text>
            </view>
          </view>
          <button class="reset-btn" @click="resetFilters">重置</button>
        </view>
      </view>

      <!-- 操作按钮 -->
      <view class="action-buttons">
        <button class="action-btn primary" @click="exportUsers">导出用户</button>
        <button class="action-btn secondary" @click="batchActions">批量操作</button>
      </view>

      <!-- 用户列表 -->
      <view class="users-table">
        <view class="table-header">
          <view class="table-cell checkbox">
            <checkbox v-model="selectAll" @change="selectAllUsers"></checkbox>
          </view>
          <view class="table-cell">用户ID</view>
          <view class="table-cell">用户信息</view>
          <view class="table-cell">注册时间</view>
          <view class="table-cell">最后登录</view>
          <view class="table-cell">状态</view>
          <view class="table-cell">操作</view>
        </view>
        <view class="table-body">
          <view 
            class="table-row" 
            v-for="user in usersList" 
            :key="user.id"
          >
            <view class="table-cell checkbox">
              <checkbox v-model="user.selected"></checkbox>
            </view>
            <view class="table-cell">{{ user.id }}</view>
            <view class="table-cell">
              <view class="user-info">
                <image class="user-avatar" :src="user.avatar" mode="aspectFill"></image>
                <view class="user-details">
                  <text class="user-nickname">{{ user.nickname }}</text>
                  <text class="user-phone">{{ user.phone }}</text>
                  <text class="user-wechat">{{ user.wechatOpenid ? '微信用户' : '普通用户' }}</text>
                </view>
              </view>
            </view>
            <view class="table-cell">{{ user.registerTime }}</view>
            <view class="table-cell">{{ user.lastLoginTime || '未登录' }}</view>
            <view class="table-cell">
              <view class="status-badge" :class="user.status">
                {{ statusMap[user.status] }}
              </view>
            </view>
            <view class="table-cell actions">
              <button class="action-btn small primary" @click="viewUserDetail(user)">查看</button>
              <button class="action-btn small secondary" @click="editUser(user)">编辑</button>
              <button class="action-btn small danger" @click="deleteUser(user)">删除</button>
            </view>
          </view>
        </view>
      </view>

      <!-- 分页 -->
      <view class="pagination">
        <view class="page-info">
          <text>共 {{ totalUsers }} 条记录</text>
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
import { ref, onMounted, computed } from 'vue'

const currentMenu = ref('users')
const unreadCount = ref(5)

// 搜索和筛选
const searchKeyword = ref('')
const statusFilter = ref('')
const timeFilter = ref('')
const selectAll = ref(false)

// 分页
const currentPage = ref(1)
const pageSize = ref(10)
const totalUsers = ref(1258)
const totalPages = computed(() => Math.ceil(totalUsers.value / pageSize.value))

// 计算显示的页码，最多显示6个
const displayedPages = computed(() => {
  const pages = []
  const maxPages = 6
  const total = totalPages.value
  
  if (total <= maxPages) {
    // 如果总页数小于等于6，显示所有页码
    for (let i = 1; i <= total; i++) {
      pages.push(i)
    }
  } else {
    // 显示当前页附近的页码
    let start = Math.max(1, currentPage.value - Math.floor(maxPages / 2))
    let end = start + maxPages - 1
    
    if (end > total) {
      end = total
      start = Math.max(1, end - maxPages + 1)
    }
    
    for (let i = start; i <= end; i++) {
      pages.push(i)
    }
  }
  
  return pages
})

// 状态映射
const statusMap = {
  'active': '活跃',
  'inactive': '不活跃',
  'banned': '封禁'
}

const timeMap = {
  '7d': '近7天',
  '30d': '近30天',
  '90d': '近90天',
  '365d': '近一年'
}

// 模拟用户数据
const usersList = ref([
  {
    id: 1,
    nickname: '张三',
    phone: '13800138001',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=young%20man%20avatar&image_size=square',
    wechatOpenid: 'o123456',
    registerTime: '2026-03-20 10:30',
    lastLoginTime: '2026-03-26 09:15',
    status: 'active',
    selected: false
  },
  {
    id: 2,
    nickname: '李四',
    phone: '13800138002',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=young%20woman%20avatar&image_size=square',
    wechatOpenid: 'o123457',
    registerTime: '2026-03-19 14:20',
    lastLoginTime: '2026-03-25 16:45',
    status: 'active',
    selected: false
  },
  {
    id: 3,
    nickname: '王五',
    phone: '13800138003',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=middle%20age%20man%20avatar&image_size=square',
    wechatOpenid: null,
    registerTime: '2026-03-18 08:45',
    lastLoginTime: '2026-03-24 11:20',
    status: 'inactive',
    selected: false
  },
  {
    id: 4,
    nickname: '赵六',
    phone: '13800138004',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=middle%20age%20woman%20avatar&image_size=square',
    wechatOpenid: 'o123458',
    registerTime: '2026-03-17 16:30',
    lastLoginTime: '2026-03-23 15:10',
    status: 'active',
    selected: false
  },
  {
    id: 5,
    nickname: '钱七',
    phone: '13800138005',
    avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=young%20man%20avatar%20glasses&image_size=square',
    wechatOpenid: null,
    registerTime: '2026-03-16 11:15',
    lastLoginTime: '2026-03-22 10:05',
    status: 'banned',
    selected: false
  }
])

// 切换菜单
const switchMenu = (menu) => {
  if (menu === 'dashboard') {
    uni.navigateTo({ url: '/pages/admin/index/index' })
  } else if (menu === 'vendors') {
    uni.navigateTo({ url: '/pages/admin/vendors/vendors' })
  } else if (menu === 'stalls') {
    uni.navigateTo({ url: '/pages/admin/stalls/stalls' })
  } else if (menu === 'reviews') {
    uni.navigateTo({ url: '/pages/admin/reviews/reviews' })
  } else if (menu === 'settings') {
    uni.navigateTo({ url: '/pages/admin/settings/settings' })
  }
}

// 搜索
const handleSearch = () => {
  console.log('搜索关键词:', searchKeyword.value)
  // 这里可以添加搜索逻辑
}

// 重置筛选
const resetFilters = () => {
  searchKeyword.value = ''
  statusFilter.value = ''
  timeFilter.value = ''
  selectAll.value = false
  usersList.value.forEach(user => {
    user.selected = false
  })
}

// 全选
const selectAllUsers = (e) => {
  const selected = e.detail.value
  usersList.value.forEach(user => {
    user.selected = selected
  })
}

// 导出用户
const exportUsers = () => {
  uni.showToast({ title: '导出用户功能开发中', icon: 'none' })
}

// 批量操作
const batchActions = () => {
  const selectedUsers = usersList.value.filter(user => user.selected)
  if (selectedUsers.length === 0) {
    uni.showToast({ title: '请选择要操作的用户', icon: 'none' })
    return
  }
  uni.showToast({ title: `已选择 ${selectedUsers.length} 个用户`, icon: 'none' })
}

// 查看用户详情
const viewUserDetail = (user) => {
  uni.showToast({ title: `查看用户 ${user.nickname} 的详情`, icon: 'none' })
}

// 编辑用户
const editUser = (user) => {
  uni.showToast({ title: `编辑用户 ${user.nickname}`, icon: 'none' })
}

// 删除用户
const deleteUser = (user) => {
  uni.showModal({
    title: '删除用户',
    content: `确定要删除用户 ${user.nickname} 吗？`,
    success: (res) => {
      if (res.confirm) {
        uni.showToast({ title: '用户删除成功', icon: 'success' })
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
  console.log('用户管理页面加载')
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
}

.search-box {
  position: relative;
  margin-bottom: 16px;
}

.search-input {
  width: 100%;
  padding: 12px 40px 12px 16px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  font-size: 14px;
  background: #f8fafc;
  box-sizing: border-box;
}

.search-input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.search-icon {
  position: absolute;
  right: 12px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 16px;
  color: #64748b;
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
  grid-template-columns: 60px 80px 1fr 120px 120px 100px 180px;
  padding: 16px 20px;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
  font-weight: 600;
  font-size: 14px;
  color: #333;
}

.table-row {
  display: grid;
  grid-template-columns: 60px 80px 1fr 120px 120px 100px 180px;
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
  border-radius: 50%;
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
    grid-template-columns: 60px 80px 1fr 100px 100px 80px 150px;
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