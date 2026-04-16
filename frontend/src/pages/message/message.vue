<template>
  <view class="message-container">
    <view class="page-header">
      <text class="page-title">消息中心</text>
    </view>
    <view class="message-list">
      <view class="message-item" v-for="message in messages" :key="message.id">
        <view class="message-icon">
          <text v-if="message.type === 'system'">📢</text>
          <text v-else-if="message.type === 'stall'">🏠</text>
          <text v-else>💬</text>
        </view>
        <view class="message-content">
          <text class="message-title">{{ message.title }}</text>
          <text class="message-text">{{ message.text }}</text>
          <text class="message-time">{{ message.time }}</text>
        </view>
        <view v-if="!message.read" class="message-badge"></view>
      </view>
    </view>
    
    <custom-tabbar />
  </view>
</template>

<script setup>
import { ref } from 'vue'
import CustomTabbar from '../../components/custom-tabbar.vue'

// 模拟消息数据
const messages = ref([
  {
    id: 1,
    type: 'system',
    title: '系统通知',
    text: '欢迎使用觅摊，发现身边的美食与惊喜！',
    time: '今天 10:00',
    read: false
  },
  {
    id: 2,
    type: 'stall',
    title: '摊位更新',
    text: '您关注的老王烧烤更新了营业时间',
    time: '昨天 18:30',
    read: true
  },
  {
    id: 3,
    type: 'system',
    title: '活动通知',
    text: '觅摊美食节即将开始，敬请期待！',
    time: '2天前',
    read: true
  }
])
</script>

<style scoped>
.message-container {
  padding: 20rpx;
  padding-bottom: 100rpx;
  background-color: #F8F8F8;
  min-height: 100vh;
}

.page-header {
  margin-bottom: 30rpx;
}

.page-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.message-list {
  display: flex;
  flex-direction: column;
  gap: 15rpx;
}

.message-item {
  display: flex;
  align-items: flex-start;
  background: white;
  padding: 20rpx;
  border-radius: 15rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.message-icon {
  font-size: 40rpx;
  margin-right: 20rpx;
  margin-top: 5rpx;
}

.message-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.message-title {
  font-size: 26rpx;
  font-weight: bold;
  color: #333;
}

.message-text {
  font-size: 22rpx;
  color: #666;
  line-height: 1.4;
}

.message-time {
  font-size: 20rpx;
  color: #999;
  margin-top: 5rpx;
}

.message-badge {
  width: 10rpx;
  height: 10rpx;
  background: #ff4757;
  border-radius: 50%;
  margin-left: 15rpx;
  margin-top: 15rpx;
}
</style>