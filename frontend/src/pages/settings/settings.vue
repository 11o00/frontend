<template>
  <view class="settings-container">
    <view class="page-header">
      <text class="page-title">设置</text>
    </view>
    <view class="settings-list">
      <view class="setting-item" @click="handleNotification">
        <text class="setting-text">消息通知</text>
        <view class="setting-right">
          <switch v-model="settings.notification" color="#667eea" />
        </view>
      </view>
      <view class="setting-item" @click="handleLocation">
        <text class="setting-text">位置权限</text>
        <view class="setting-right">
          <switch v-model="settings.location" color="#667eea" />
        </view>
      </view>
      <view class="setting-item" @click="handleClearCache">
        <text class="setting-text">清除缓存</text>
        <view class="setting-right">
          <text class="cache-size">{{ cacheSize }}</text>
          <text class="setting-arrow">›</text>
        </view>
      </view>
      <view class="setting-item" @click="handleAbout">
        <text class="setting-text">关于我们</text>
        <view class="setting-right">
          <text class="setting-arrow">›</text>
        </view>
      </view>
      <view class="setting-item" @click="handlePrivacy">
        <text class="setting-text">隐私政策</text>
        <view class="setting-right">
          <text class="setting-arrow">›</text>
        </view>
      </view>
    </view>
    <view class="version-info">
      <text class="version-text">版本号：1.0.0</text>
    </view>
  </view>
</template>

<script setup>
import { ref, reactive } from 'vue'

const settings = reactive({
  notification: true,
  location: true
})

const cacheSize = ref('12.3MB')

const handleNotification = () => {
  console.log('Notification setting changed:', settings.notification)
}

const handleLocation = () => {
  console.log('Location setting changed:', settings.location)
}

const handleClearCache = () => {
  uni.showModal({
    title: '清除缓存',
    content: '确定要清除缓存吗？',
    success: (res) => {
      if (res.confirm) {
        setTimeout(() => {
          cacheSize.value = '0MB'
          uni.showToast({
            title: '缓存已清除',
            icon: 'success'
          })
        }, 1000)
      }
    }
  })
}

const handleAbout = () => {
  uni.navigateTo({ url: '/pages/about/about' })
}

const handlePrivacy = () => {
  uni.navigateTo({ url: '/pages/privacy/privacy' })
}
</script>

<style scoped>
.settings-container {
  padding: 20rpx;
  padding-bottom: 100rpx;
}

.page-header {
  margin-bottom: 30rpx;
}

.page-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.settings-list {
  background: white;
  border-radius: 20rpx;
  overflow: hidden;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.setting-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 25rpx 20rpx;
  border-bottom: 1rpx solid #f5f5f5;
  transition: background-color 0.3s;
}

.setting-item:active {
  background-color: #f8f9ff;
}

.setting-item:last-child {
  border-bottom: none;
}

.setting-text {
  font-size: 26rpx;
  color: #333;
}

.setting-right {
  display: flex;
  align-items: center;
  gap: 15rpx;
}

.cache-size {
  font-size: 22rpx;
  color: #999;
}

.setting-arrow {
  font-size: 32rpx;
  color: #999;
}

.version-info {
  margin-top: 40rpx;
  display: flex;
  justify-content: center;
}

.version-text {
  font-size: 22rpx;
  color: #999;
}
</style>