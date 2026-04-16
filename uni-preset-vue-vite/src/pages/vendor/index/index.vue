<template>
  <view class="vendor-home-container">
    <!-- 顶部商家信息区域 -->
    <view class="vendor-header">
      <view class="vendor-info">
        <image :src="vendorInfo.avatar || '/static/logo.png'" class="avatar"></image>
        <view class="vendor-details">
          <text class="vendor-name">{{ vendorInfo.name || '未设置店铺名称' }}</text>
          <text class="vendor-phone">{{ vendorInfo.phone || '' }}</text>
          <view class="vendor-stats">
            <text class="stat-item">{{ vendorInfo.stallCount || 1 }}个摊位</text>
            <text class="stat-divider">•</text>
            <text class="stat-item">{{ vendorInfo.rating || 4.8 }}⭐</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 快速操作 -->
    <view class="quick-actions">
      <view class="action-card primary" @click="goToStallManage">
        <view class="action-icon">🏠</view>
        <view class="action-content">
          <text class="action-title">摊位管理</text>
          <text class="action-subtitle">查看和管理您的摊位</text>
        </view>
        <text class="action-arrow">›</text>
      </view>
      <view class="action-card secondary" @click="goToOrders">
        <view class="action-icon">📋</view>
        <view class="action-content">
          <text class="action-title">订单管理</text>
          <text class="action-subtitle">处理和跟踪订单</text>
        </view>
        <text class="action-arrow">›</text>
      </view>
    </view>

    <!-- 数据概览 -->
    <view class="data-overview">
      <view class="section-header">
        <text class="section-title">经营概览</text>
        <text class="section-more" @click="goToStatistics">详细数据</text>
      </view>
      <view class="data-cards">
        <view class="data-card" @click="goToOrders">
          <view class="data-icon">📈</view>
          <text class="data-value">{{ todayOrders }}</text>
          <text class="data-label">今日订单</text>
          <view class="data-trend positive">
            <text class="trend-icon">↗</text>
            <text class="trend-text">+12%</text>
          </view>
        </view>
        <view class="data-card" @click="goToStatistics">
          <view class="data-icon">💰</view>
          <text class="data-value">¥{{ todayRevenue }}</text>
          <text class="data-label">今日收入</text>
          <view class="data-trend positive">
            <text class="trend-icon">↗</text>
            <text class="trend-text">+8%</text>
          </view>
        </view>
        <view class="data-card" @click="goToStatistics">
          <view class="data-icon">📊</view>
          <text class="data-value">{{ totalOrders }}</text>
          <text class="data-label">总订单</text>
        </view>
        <view class="data-card" @click="goToStatistics">
          <view class="data-icon">💵</view>
          <text class="data-value">¥{{ totalRevenue }}</text>
          <text class="data-label">总收入</text>
        </view>
      </view>
    </view>




  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'

// 商家信息
const vendorInfo = ref({
  name: '老王烧烤',
  phone: '13800138000',
  avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=street%20food%20stall%20owner&image_size=square'
})

// 经营数据
const todayOrders = ref(12)
const todayRevenue = ref(388)
const totalOrders = ref(156)
const totalRevenue = ref(4588)

// 导航方法
const goToStallManage = () => {
  uni.navigateTo({ url: '/pages/vendor/stall-manage/stall-manage' })
}

const goToOrders = () => {
  uni.navigateTo({ url: '/pages/vendor/statistics/statistics' })
}

const goToStatistics = () => {
  uni.navigateTo({ url: '/pages/vendor/statistics/statistics' })
}

onMounted(() => {
  // 页面加载时获取商家信息
  console.log('摊主端首页加载')
})
</script>

<style scoped>
.vendor-home-container {
  background-color: #F8F8F8;
  min-height: 100vh;
}

/* 顶部商家信息区域 */
.vendor-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 40rpx 24rpx 30rpx;
  color: white;
  border-bottom-left-radius: 30rpx;
  border-bottom-right-radius: 30rpx;
  margin-bottom: 24rpx;
  box-shadow: 0 8rpx 24rpx rgba(102, 126, 234, 0.3);
  transition: all 0.3s ease;
}

.vendor-header:hover {
  box-shadow: 0 12rpx 32rpx rgba(102, 126, 234, 0.4);
}

.vendor-info {
  display: flex;
  align-items: center;
  margin-bottom: 20rpx;
}

.avatar {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  margin-right: 24rpx;
  border: 3rpx solid rgba(255, 255, 255, 0.9);
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.avatar:hover {
  transform: scale(1.05);
}

.vendor-details {
  flex: 1;
}

.vendor-name {
  font-size: 36rpx;
  font-weight: bold;
  margin-bottom: 8rpx;
  display: block;
  text-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.1);
}

.vendor-phone {
  font-size: 26rpx;
  opacity: 0.9;
  margin-bottom: 8rpx;
  display: block;
}

.vendor-stats {
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.stat-item {
  font-size: 24rpx;
  opacity: 0.9;
}

.stat-divider {
  font-size: 24rpx;
  opacity: 0.7;
}

.header-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 16rpx;
}

.action-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  padding: 12rpx;
  border-radius: 50%;
  transition: all 0.3s ease;
}

.action-item:hover {
  background: rgba(255, 255, 255, 0.1);
  transform: translateY(-2rpx);
}

.action-icon {
  font-size: 40rpx;
  margin-bottom: 8rpx;
}

.notification-badge {
  position: absolute;
  top: 8rpx;
  right: 8rpx;
  background: #ef4444;
  color: white;
  font-size: 20rpx;
  font-weight: bold;
  padding: 4rpx 10rpx;
  border-radius: 12rpx;
  min-width: 24rpx;
  text-align: center;
  box-shadow: 0 2rpx 8rpx rgba(239, 68, 68, 0.4);
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0% {
    transform: scale(1);
    box-shadow: 0 2rpx 8rpx rgba(239, 68, 68, 0.4);
  }
  50% {
    transform: scale(1.1);
    box-shadow: 0 4rpx 12rpx rgba(239, 68, 68, 0.6);
  }
  100% {
    transform: scale(1);
    box-shadow: 0 2rpx 8rpx rgba(239, 68, 68, 0.4);
  }
}

/* 快速操作 */
.quick-actions {
  padding: 0 24rpx;
  margin-bottom: 24rpx;
  display: flex;
  gap: 16rpx;
}

.action-card {
  flex: 1;
  padding: 28rpx 24rpx;
  border-radius: 20rpx;
  display: flex;
  align-items: center;
  gap: 16rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  cursor: pointer;
}

.action-card:hover {
  transform: translateY(-4rpx);
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.12);
}

.action-card.primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.action-card.secondary {
  background: white;
  color: #333;
  border: 1rpx solid #e5e7eb;
}

.action-card .action-icon {
  font-size: 48rpx;
  margin-bottom: 0;
}

.action-content {
  flex: 1;
}

.action-title {
  font-size: 28rpx;
  font-weight: bold;
  margin-bottom: 4rpx;
  display: block;
}

.action-subtitle {
  font-size: 22rpx;
  opacity: 0.8;
  display: block;
}

.action-arrow {
  font-size: 32rpx;
  opacity: 0.7;
  transition: transform 0.3s ease;
}

.action-card:hover .action-arrow {
  transform: translateX(4rpx);
}

/* 数据概览 */
.data-overview {
  background: white;
  padding: 24rpx;
  margin-bottom: 24rpx;
  border-radius: 20rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.05);
  margin: 0 24rpx 24rpx;
  transition: all 0.3s ease;
}

.data-overview:hover {
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.08);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24rpx;
}

.section-title {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
}

.section-more {
  font-size: 24rpx;
  color: #667eea;
  transition: color 0.3s ease;
  cursor: pointer;
}

.section-more:hover {
  color: #764ba2;
}

.data-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16rpx;
}

.data-card {
  background: #f8fafc;
  padding: 20rpx 16rpx;
  border-radius: 16rpx;
  text-align: center;
  transition: all 0.3s ease;
  cursor: pointer;
  border: 1rpx solid #e2e8f0;
}

.data-card:hover {
  transform: translateY(-4rpx);
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.08);
  border-color: #667eea;
}

.data-icon {
  font-size: 40rpx;
  margin-bottom: 12rpx;
  display: block;
}

.data-value {
  font-size: 32rpx;
  font-weight: bold;
  color: #667eea;
  margin-bottom: 4rpx;
  display: block;
}

.data-label {
  font-size: 20rpx;
  color: #64748b;
  display: block;
}

.data-trend {
  margin-top: 8rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4rpx;
  font-size: 18rpx;
}

.data-trend.positive {
  color: #10b981;
}

.data-trend.negative {
  color: #ef4444;
}

.trend-icon {
  font-size: 20rpx;
}

/* 最近订单 */
.recent-orders {
  background: white;
  padding: 24rpx;
  margin-bottom: 24rpx;
  border-radius: 20rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.05);
  margin: 0 24rpx 24rpx;
  transition: all 0.3s ease;
}

.recent-orders:hover {
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.08);
}

.orders-list {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.order-item {
  padding: 20rpx;
  border: 1rpx solid #e2e8f0;
  border-radius: 16rpx;
  transition: all 0.3s ease;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

.order-item::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 4rpx;
  height: 100%;
  background: #667eea;
  border-top-left-radius: 16rpx;
  border-bottom-left-radius: 16rpx;
}

.order-item:hover {
  transform: translateX(8rpx);
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
  border-color: #667eea;
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12rpx;
}

.order-id {
  font-size: 24rpx;
  color: #333;
  font-weight: 500;
}

.order-status {
  padding: 6rpx 12rpx;
  border-radius: 12rpx;
  text-align: center;
  width: 120rpx;
  font-size: 20rpx;
  font-weight: 500;
}

.status-completed {
  background: rgba(16, 185, 129, 0.1);
  color: #10b981;
}

.status-pending {
  background: rgba(245, 158, 11, 0.1);
  color: #f59e0b;
}

.status-processing {
  background: rgba(59, 130, 246, 0.1);
  color: #3b82f6;
}

.order-details {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12rpx;
}

.order-items {
  font-size: 24rpx;
  color: #64748b;
  flex: 1;
  line-height: 1.4;
}

.order-amount {
  font-size: 28rpx;
  font-weight: bold;
  color: #ef4444;
}

.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.order-time {
  font-size: 20rpx;
  color: #94a3b8;
}

.order-action {
  font-size: 22rpx;
  color: #667eea;
  transition: color 0.3s ease;
}

.order-action:hover {
  color: #764ba2;
}

/* 营业状态 */
.business-status {
  background: white;
  padding: 24rpx;
  margin-bottom: 32rpx;
  border-radius: 20rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.05);
  margin: 0 24rpx 32rpx;
  transition: all 0.3s ease;
}

.business-status:hover {
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.08);
}

.status-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20rpx;
  background: #f8fafc;
  border-radius: 16rpx;
  border: 1rpx solid #e2e8f0;
}

.status-info {
  display: flex;
  align-items: center;
  gap: 12rpx;
}

.status-indicator {
  width: 16rpx;
  height: 16rpx;
  border-radius: 50%;
  transition: all 0.3s ease;
}

.status-indicator.open {
  background: #10b981;
  box-shadow: 0 0 12rpx rgba(16, 185, 129, 0.4);
}

.status-indicator.closed {
  background: #ef4444;
  box-shadow: 0 0 12rpx rgba(239, 68, 68, 0.4);
}

.status-text {
  font-size: 28rpx;
  font-weight: 500;
  color: #333;
}

/* 底部导航栏 */
.custom-tabbar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 999;
}

/* 响应式设计 */
@media (max-width: 375px) {
  .data-cards {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .vendor-name {
    font-size: 32rpx;
  }
  
  .action-card .action-title {
    font-size: 24rpx;
  }
}
</style>