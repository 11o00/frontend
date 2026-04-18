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
      <!-- 数据概览卡片 -->
      <view class="stats-cards">
        <view class="stat-card">
          <view class="stat-icon users">👥</view>
          <view class="stat-info">
            <text class="stat-value">{{ stats.totalUsers }}</text>
            <text class="stat-label">总用户数</text>
            <view class="stat-trend up">
              <text class="trend-arrow">↗</text>
              <text class="trend-value">+12%</text>
            </view>
          </view>
        </view>
        <view class="stat-card">
          <view class="stat-icon vendors">🏪</view>
          <view class="stat-info">
            <text class="stat-value">{{ stats.totalVendors }}</text>
            <text class="stat-label">注册摊主</text>
            <view class="stat-trend up">
              <text class="trend-arrow">↗</text>
              <text class="trend-value">+8%</text>
            </view>
          </view>
        </view>
        <view class="stat-card">
          <view class="stat-icon stalls">📍</view>
          <view class="stat-info">
            <text class="stat-value">{{ stats.totalStalls }}</text>
            <text class="stat-label">活跃摊位</text>
            <view class="stat-trend up">
              <text class="trend-arrow">↗</text>
              <text class="trend-value">+15%</text>
            </view>
          </view>
        </view>
        <view class="stat-card">
          <view class="stat-icon pending">⏳</view>
          <view class="stat-info">
            <text class="stat-value">{{ stats.pendingApprovals }}</text>
            <text class="stat-label">待审核</text>
            <view class="stat-trend down">
              <text class="trend-arrow">↘</text>
              <text class="trend-value">-3</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 图表区域 -->
      <view class="charts-section">
        <view class="chart-card large">
          <view class="chart-header">
            <text class="chart-title">用户增长趋势</text>
            <view class="chart-tabs">
              <text 
                class="tab-item" 
                :class="{ active: chartPeriod === 'week' }"
                @click="switchChartPeriod('week')"
              >本周</text>
              <text 
                class="tab-item" 
                :class="{ active: chartPeriod === 'month' }"
                @click="switchChartPeriod('month')"
              >本月</text>
              <text 
                class="tab-item" 
                :class="{ active: chartPeriod === 'year' }"
                @click="switchChartPeriod('year')"
              >本年</text>
            </view>
          </view>
          <view class="chart-container">
            <!-- 用户增长趋势图表 -->
            <view class="user-growth-chart">
              <view class="chart-y-axis">
                <text class="y-label" v-for="(label, index) in yAxisLabels" :key="index">{{ label }}</text>
              </view>
              <view class="chart-content">
                <view class="chart-bars">
                  <view 
                    class="bar-item" 
                    v-for="(item, index) in chartData" 
                    :key="index"
                  >
                    <view class="bar-wrapper">
                      <view 
                        class="bar" 
                        :style="{ height: item.percentage + '%' }"
                      >
                        <view class="bar-gradient"></view>
                      </view>
                    </view>
                    <text class="bar-label">{{ item.label }}</text>
                    <text class="bar-value">{{ item.value }}</text>
                  </view>
                </view>
                <view class="chart-grid">
                  <view class="grid-line" v-for="i in 5" :key="i"></view>
                </view>
              </view>
            </view>
          </view>
        </view>
        <view class="chart-card small">
          <view class="chart-header">
            <text class="chart-title">摊位分类分布</text>
          </view>
          <view class="chart-container">
            <view class="category-list">
              <view class="category-item" v-for="(item, index) in categoryStats" :key="index">
                <view class="category-color" :style="{ background: item.color }"></view>
                <text class="category-name">{{ item.name }}</text>
                <text class="category-value">{{ item.value }}%</text>
              </view>
            </view>
          </view>
        </view>
      </view>

      <!-- 待办事项 -->
      <view class="todo-section">
        <view class="section-header">
          <text class="section-title">待办事项</text>
          <text class="view-all" @click="viewAllTodos">查看全部</text>
        </view>
        <view class="todo-list">
          <view class="todo-item" v-for="(todo, index) in todoList" :key="index">
            <view class="todo-icon" :class="todo.type">
              <text>{{ todo.icon }}</text>
            </view>
            <view class="todo-content">
              <text class="todo-title">{{ todo.title }}</text>
              <text class="todo-desc">{{ todo.description }}</text>
              <text class="todo-time">{{ todo.time }}</text>
            </view>
            <view class="todo-action">
              <button class="action-btn" @click="handleTodo(todo)">处理</button>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'

const currentMenu = ref('dashboard')
const chartPeriod = ref('week')
const unreadCount = ref(5)

const stats = ref({
  totalUsers: 1258,
  totalVendors: 86,
  totalStalls: 124,
  pendingApprovals: 12
})

const categoryStats = ref([
  { name: '美食小吃', value: 45, color: '#667eea' },
  { name: '水果生鲜', value: 25, color: '#764ba2' },
  { name: '日用百货', value: 20, color: '#f093fb' },
  { name: '其他', value: 10, color: '#4facfe' }
])

const todoList = ref([
  {
    type: 'vendor',
    icon: '🏪',
    title: '新摊主认证审核',
    description: '有3位新摊主提交了认证申请，等待审核',
    time: '10分钟前'
  },
  {
    type: 'stall',
    icon: '📍',
    title: '摊位信息审核',
    description: '有2个新摊位等待审核发布',
    time: '30分钟前'
  },
  {
    type: 'review',
    icon: '⭐',
    title: '用户评价处理',
    description: '收到5条新的用户评价，需要查看',
    time: '1小时前'
  },
  {
    type: 'report',
    icon: '🚨',
    title: '违规举报处理',
    description: '收到1条摊位违规举报',
    time: '2小时前'
  }
])

const yAxisLabels = computed(() => {
  const max = Math.max(...chartData.value.map(d => d.value))
  const step = Math.ceil(max / 4)
  return [max, Math.round(max * 0.75), Math.round(max * 0.5), Math.round(max * 0.25), 0]
})

const chartData = computed(() => {
  if (chartPeriod.value === 'week') {
    return [
      { label: '周一', value: 45, percentage: 45 },
      { label: '周二', value: 52, percentage: 52 },
      { label: '周三', value: 48, percentage: 48 },
      { label: '周四', value: 61, percentage: 61 },
      { label: '周五', value: 55, percentage: 55 },
      { label: '周六', value: 78, percentage: 78 },
      { label: '周日', value: 85, percentage: 85 }
    ]
  } else if (chartPeriod.value === 'month') {
    return [
      { label: '第1周', value: 320, percentage: 64 },
      { label: '第2周', value: 380, percentage: 76 },
      { label: '第3周', value: 420, percentage: 84 },
      { label: '第4周', value: 500, percentage: 100 }
    ]
  } else {
    return [
      { label: '1月', value: 850, percentage: 42 },
      { label: '2月', value: 920, percentage: 46 },
      { label: '3月', value: 1100, percentage: 55 },
      { label: '4月', value: 1250, percentage: 62 },
      { label: '5月', value: 1380, percentage: 69 },
      { label: '6月', value: 1520, percentage: 76 },
      { label: '7月', value: 1680, percentage: 84 },
      { label: '8月', value: 1750, percentage: 87 },
      { label: '9月', value: 1820, percentage: 91 },
      { label: '10月', value: 1900, percentage: 95 },
      { label: '11月', value: 1980, percentage: 99 },
      { label: '12月', value: 2000, percentage: 100 }
    ]
  }
})

const switchMenu = (menu) => {
  currentMenu.value = menu
  
  switch(menu) {
    case 'users':
      uni.navigateTo({ url: '/pages/admin/users/users' })
      break
    case 'vendors':
      uni.navigateTo({ url: '/pages/admin/vendors/vendors' })
      break
    case 'stalls':
      uni.navigateTo({ url: '/pages/admin/stalls/stalls' })
      break
    case 'reviews':
      uni.navigateTo({ url: '/pages/admin/reviews/reviews' })
      break
    case 'settings':
      uni.navigateTo({ url: '/pages/admin/settings/settings' })
      break
  }
}

const switchChartPeriod = (period) => {
  chartPeriod.value = period
}

const showNotifications = () => {
  uni.showToast({
    title: '暂无新通知',
    icon: 'none'
  })
}

const viewAllTodos = () => {
  uni.showToast({
    title: '查看全部待办',
    icon: 'none'
  })
}

const handleTodo = (todo) => {
  uni.showToast({
    title: `处理: ${todo.title}`,
    icon: 'none'
  })
}

onMounted(() => {
  console.log('管理后台首页加载')
})
</script>

<style scoped>
.admin-dashboard {
  min-height: 100vh;
  background: linear-gradient(135deg, #f0f2f5 0%, #e8ecf1 50%, #f0f2f5 100%);
  display: flex;
  flex-direction: column;
}

.admin-header {
  height: 64px;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(20px);
  box-shadow: 0 1px 12px rgba(0, 0, 0, 0.06);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  border-bottom: 1px solid rgba(255, 255, 255, 0.3);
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
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #a855f7 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

.admin-title {
  font-size: 20px;
  font-weight: 700;
  color: #1a1a2e;
  letter-spacing: 1px;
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

.admin-sidebar {
  width: 200px;
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(20px);
  box-shadow: 2px 0 12px rgba(0, 0, 0, 0.04);
  position: fixed;
  top: 64px;
  left: 0;
  bottom: 0;
  z-index: 999;
  border-right: 1px solid rgba(255, 255, 255, 0.3);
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
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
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

.admin-main {
  margin-left: 200px;
  margin-top: 64px;
  padding: 24px;
  min-height: calc(100vh - 64px);
}

.stats-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 24px;
}

.stat-card {
  background: white;
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
  display: flex;
  align-items: center;
  gap: 16px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid rgba(0, 0, 0, 0.03);
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
}

.stat-icon {
  width: 56px;
  height: 56px;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}

.stat-icon.users {
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(102, 126, 234, 0.2) 100%);
}

.stat-icon.vendors {
  background: linear-gradient(135deg, rgba(118, 75, 162, 0.1) 0%, rgba(118, 75, 162, 0.2) 100%);
}

.stat-icon.stalls {
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.1) 0%, rgba(16, 185, 129, 0.2) 100%);
}

.stat-icon.pending {
  background: linear-gradient(135deg, rgba(245, 158, 11, 0.1) 0%, rgba(245, 158, 11, 0.2) 100%);
}

.stat-info {
  flex: 1;
}

.stat-value {
  font-size: 28px;
  font-weight: 800;
  color: #1a1a2e;
  display: block;
  margin-bottom: 4px;
}

.stat-label {
  font-size: 14px;
  color: #64748b;
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
}

.stat-trend {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
}

.stat-trend.up {
  color: #10b981;
}

.stat-trend.down {
  color: #ef4444;
}

.trend-arrow {
  font-size: 14px;
}

.charts-section {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 20px;
  margin-bottom: 24px;
}

.chart-card {
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
  overflow: hidden;
  border: 1px solid rgba(0, 0, 0, 0.03);
}

.chart-card.large {
  min-height: 400px;
}

.chart-card.small {
  min-height: 400px;
}

.chart-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  border-bottom: 1px solid #e2e8f0;
}

.chart-title {
  font-size: 16px;
  font-weight: 700;
  color: #1a1a2e;
}

.chart-tabs {
  display: flex;
  gap: 8px;
}

.tab-item {
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 13px;
  color: #64748b;
  cursor: pointer;
  transition: all 0.3s ease;
}

.tab-item:hover {
  background: #f1f5f9;
}

.tab-item.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

.chart-container {
  padding: 24px;
  min-height: 320px;
}

/* 用户增长趋势图表 */
.user-growth-chart {
  display: flex;
  height: 280px;
  position: relative;
}

.chart-y-axis {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding-right: 12px;
  width: 50px;
}

.y-label {
  font-size: 12px;
  color: #94a3b8;
  text-align: right;
}

.chart-content {
  flex: 1;
  position: relative;
}

.chart-bars {
  display: flex;
  justify-content: space-around;
  align-items: flex-end;
  height: 100%;
  position: relative;
  z-index: 2;
}

.bar-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  max-width: 60px;
}

.bar-wrapper {
  width: 100%;
  height: 240px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.bar {
  width: 40px;
  border-radius: 6px 6px 0 0;
  position: relative;
  overflow: hidden;
  transition: all 0.3s ease;
  animation: barGrow 0.8s ease-out;
}

@keyframes barGrow {
  from {
    height: 0;
  }
}

.bar-gradient {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(180deg, #667eea 0%, #764ba2 100%);
  opacity: 0.9;
}

.bar-item:hover .bar {
  transform: scaleX(1.1);
}

.bar-item:hover .bar-gradient {
  opacity: 1;
}

.bar-label {
  font-size: 12px;
  color: #64748b;
  margin-top: 8px;
  font-weight: 500;
}

.bar-value {
  font-size: 11px;
  color: #667eea;
  font-weight: 600;
  margin-top: 4px;
}

.chart-grid {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 40px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  pointer-events: none;
  z-index: 1;
}

.grid-line {
  width: 100%;
  height: 1px;
  background: #e2e8f0;
}

/* 分类统计 */
.category-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.category-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
}

.category-color {
  width: 16px;
  height: 16px;
  border-radius: 4px;
}

.category-name {
  flex: 1;
  font-size: 14px;
  color: #333;
}

.category-value {
  font-size: 16px;
  font-weight: 700;
  color: #667eea;
}

.todo-section {
  background: white;
  border-radius: 16px;
  box-shadow: 0 4px 16rpx rgba(0, 0, 0, 0.04);
  overflow: hidden;
  border: 1px solid rgba(0, 0, 0, 0.03);
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 24px;
  border-bottom: 1px solid #e2e8f0;
}

.section-title {
  font-size: 16px;
  font-weight: 700;
  color: #1a1a2e;
}

.view-all {
  font-size: 14px;
  color: #667eea;
  cursor: pointer;
}

.todo-list {
  padding: 0 24px;
}

.todo-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 0;
  border-bottom: 1px solid #f1f5f9;
}

.todo-item:last-child {
  border-bottom: none;
}

.todo-icon {
  width: 44px;
  height: 44px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
}

.todo-icon.vendor {
  background: rgba(102, 126, 234, 0.1);
}

.todo-icon.stall {
  background: rgba(16, 185, 129, 0.1);
}

.todo-icon.review {
  background: rgba(245, 158, 11, 0.1);
}

.todo-icon.report {
  background: rgba(239, 68, 68, 0.1);
}

.todo-content {
  flex: 1;
}

.todo-title {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  display: block;
  margin-bottom: 4px;
}

.todo-desc {
  font-size: 13px;
  color: #64748b;
  display: block;
  margin-bottom: 4px;
}

.todo-time {
  font-size: 12px;
  color: #94a3b8;
}

.todo-action {
  flex-shrink: 0;
}

.action-btn {
  padding: 8px 16px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

.action-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 16px rgba(102, 126, 234, 0.4);
}

@media (max-width: 1200px) {
  .stats-cards {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .charts-section {
    grid-template-columns: 1fr;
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
  
  .stats-cards {
    grid-template-columns: 1fr;
  }
}
</style>