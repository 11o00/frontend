<template>
  <view class="vendor-page">
    <view class="page-header">
      <view class="back-btn" @click="goBack">
        <text class="back-icon">←</text>
      </view>
      <text class="page-title">消息中心</text>
    </view>
    
    <view class="message-tabs">
      <view class="tab-item active" @click="switchTab('all')">全部</view>
      <view class="tab-item" @click="switchTab('system')">系统</view>
      <view class="tab-item" @click="switchTab('order')">订单</view>
      <view class="tab-item" @click="switchTab('comment')">评价</view>
    </view>
    
    <view class="page-content">
      <view class="message-item" v-for="message in messages" :key="message.id" :class="{ 'unread': message.unread }">
        <view class="message-icon" :class="message.type">
          <text class="icon">{{ message.icon }}</text>
        </view>
        <view class="message-content">
          <view class="message-header">
            <text class="message-title">{{ message.title }}</text>
            <text class="message-time">{{ message.time }}</text>
          </view>
          <text class="message-body">{{ message.body }}</text>
        </view>
        <view v-if="message.unread" class="unread-badge"></view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const currentTab = ref('all')
const messages = ref([
  {
    id: 1,
    title: '新订单通知',
    body: '您收到了一笔新订单，请及时处理',
    time: '10:30',
    type: 'order',
    icon: '📋',
    unread: true
  },
  {
    id: 2,
    title: '系统通知',
    body: '平台将于明天进行系统维护，届时可能影响服务',
    time: '09:15',
    type: 'system',
    icon: '🔔',
    unread: true
  },
  {
    id: 3,
    title: '评价通知',
    body: '您的摊位收到了一条新评价，评分：5⭐',
    time: '昨天',
    type: 'comment',
    icon: '⭐',
    unread: false
  }
])

const goBack = () => {
  uni.navigateBack()
}

const switchTab = (tab) => {
  currentTab.value = tab
}

onMounted(() => {
  console.log('消息中心页面加载')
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

.message-tabs {
  display: flex;
  background: white;
  padding: 0 24rpx;
  border-bottom: 1rpx solid #e2e8f0;
  position: sticky;
  top: 88rpx;
  z-index: 99;
  overflow-x: auto;
  white-space: nowrap;
}

.tab-item {
  flex: 1;
  min-width: 100rpx;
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

.message-item {
  display: flex;
  align-items: flex-start;
  background: white;
  padding: 20rpx;
  border-radius: 16rpx;
  margin-bottom: 16rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
  position: relative;
}

.message-item:hover {
  transform: translateX(8rpx);
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
}

.message-item.unread {
  background: #f8fafc;
  border-left: 4rpx solid #667eea;
}

.message-icon {
  width: 60rpx;
  height: 60rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 16rpx;
  flex-shrink: 0;
}

.message-icon.system {
  background: rgba(102, 126, 234, 0.1);
  color: #667eea;
}

.message-icon.order {
  background: rgba(16, 185, 129, 0.1);
  color: #10b981;
}

.message-icon.comment {
  background: rgba(245, 158, 11, 0.1);
  color: #f59e0b;
}

.message-icon .icon {
  font-size: 32rpx;
}

.message-content {
  flex: 1;
}

.message-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8rpx;
}

.message-title {
  font-size: 24rpx;
  font-weight: 500;
  color: #333;
}

.message-time {
  font-size: 20rpx;
  color: #94a3b8;
}

.message-body {
  font-size: 22rpx;
  color: #64748b;
  line-height: 1.4;
}

.unread-badge {
  position: absolute;
  top: 16rpx;
  right: 16rpx;
  width: 8rpx;
  height: 8rpx;
  border-radius: 50%;
  background: #ef4444;
}
</style>