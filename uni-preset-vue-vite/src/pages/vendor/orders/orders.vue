<template>
  <view class="vendor-page">
    <view class="page-header">
      <view class="back-btn" @click="goBack">
        <text class="back-icon">←</text>
      </view>
      <text class="page-title">订单管理</text>
    </view>
    
    <view class="order-tabs">
      <view class="tab-item active" @click="switchTab('all')">全部</view>
      <view class="tab-item" @click="switchTab('pending')">待处理</view>
      <view class="tab-item" @click="switchTab('completed')">已完成</view>
    </view>
    
    <view class="page-content">
      <view class="order-item" v-for="order in orders" :key="order.id">
        <view class="order-header">
          <text class="order-id">订单号: {{ order.id }}</text>
          <view class="order-status" :class="order.statusClass">
            <text class="status-text">{{ order.status }}</text>
          </view>
        </view>
        <view class="order-details">
          <text class="order-items">{{ order.items }}</text>
          <text class="order-amount">¥{{ order.amount }}</text>
        </view>
        <view class="order-footer">
          <text class="order-time">{{ order.time }}</text>
          <text class="order-action" @click="viewOrderDetail(order.id)">查看详情</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const currentTab = ref('all')
const orders = ref([
  {
    id: '20260326001',
    time: '2026-03-26 10:30',
    items: '羊肉串×2, 烤鸡翅×1',
    amount: 45,
    status: '已完成',
    statusClass: 'status-completed'
  },
  {
    id: '20260326002',
    time: '2026-03-26 09:15',
    items: '烤肠×1, 烤玉米×1',
    amount: 20,
    status: '已完成',
    statusClass: 'status-completed'
  },
  {
    id: '20260325001',
    time: '2026-03-25 18:45',
    items: '羊肉串×3, 烤茄子×1',
    amount: 68,
    status: '已完成',
    statusClass: 'status-completed'
  }
])

const goBack = () => {
  uni.navigateBack()
}

const switchTab = (tab) => {
  currentTab.value = tab
}

const viewOrderDetail = (orderId) => {
  uni.navigateTo({ url: `/pages/vendor/order-detail/order-detail?id=${orderId}` })
}

onMounted(() => {
  console.log('订单管理页面加载')
})
</script>

<style scoped>
.vendor-page {
  min-height: 100vh;
  background-color: #F8F8F8;
}

.page-header {
  display: flex;
  align-items: center;
  padding: 24rpx;
  background: white;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
  position: sticky;
  top: 0;
  z-index: 100;
}

.back-btn {
  margin-right: 24rpx;
}

.back-icon {
  font-size: 36rpx;
  color: #333;
}

.page-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  flex: 1;
  text-align: center;
  margin-right: 60rpx;
}

.order-tabs {
  display: flex;
  background: white;
  padding: 0 24rpx;
  border-bottom: 1rpx solid #e2e8f0;
  position: sticky;
  top: 88rpx;
  z-index: 99;
}

.tab-item {
  flex: 1;
  padding: 20rpx 0;
  text-align: center;
  font-size: 24rpx;
  color: #64748b;
  position: relative;
  transition: all 0.3s ease;
  cursor: pointer;
}

.tab-item.active {
  color: #667eea;
  font-weight: 500;
}

.tab-item.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 20%;
  width: 60%;
  height: 4rpx;
  background: #667eea;
  border-radius: 2rpx;
}

.page-content {
  padding: 24rpx;
}

.order-item {
  background: white;
  padding: 20rpx;
  border-radius: 16rpx;
  margin-bottom: 16rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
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
</style>