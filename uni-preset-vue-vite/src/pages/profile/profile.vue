<template>
  <view class="profile-container">
    <view class="user-section">
      <image :src="userStore.userInfo?.avatar || '/static/logo.png'" class="user-avatar"></image>
      <view class="user-info">
        <text class="user-name">{{ userStore.userInfo?.nickname || '未登录' }}</text>
        <text class="user-phone">{{ userStore.userInfo?.phone || '' }}</text>
      </view>
      <view class="user-actions">
        <text class="action-text">编辑资料</text>
      </view>
    </view>
    
    <view class="menu-section">
      <view class="menu-item" @click="navigateToFavorites">
        <text class="menu-icon">❤️</text>
        <text class="menu-text">我的收藏</text>
        <text class="menu-arrow">›</text>
      </view>
      <view class="menu-item" @click="navigateToSettings">
        <text class="menu-icon">⚙️</text>
        <text class="menu-text">设置</text>
        <text class="menu-arrow">›</text>
      </view>
      <view class="menu-item" @click="navigateToHelp">
        <text class="menu-icon">❓</text>
        <text class="menu-text">帮助与反馈</text>
        <text class="menu-arrow">›</text>
      </view>
      <view class="menu-item" @click="navigateToAbout">
        <text class="menu-icon">ℹ️</text>
        <text class="menu-text">关于我们</text>
        <text class="menu-arrow">›</text>
      </view>
    </view>
    
    <button class="logout-button" @click="handleLogout">退出登录</button>
    
    <custom-tabbar />
  </view>
</template>

<script setup>
import { useUserStore } from '../../stores/user'
import CustomTabbar from '../../components/custom-tabbar.vue'

const userStore = useUserStore()

const navigateToFavorites = () => {
  uni.navigateTo({ url: '/pages/favorites/favorites' })
}

const navigateToSettings = () => {
  uni.navigateTo({ url: '/pages/settings/settings' })
}

const navigateToHelp = () => {
  uni.showToast({
    title: '功能开发中',
    icon: 'none'
  })
}

const navigateToAbout = () => {
  uni.showToast({
    title: '功能开发中',
    icon: 'none'
  })
}

const handleLogout = async () => {
  try {
    await userStore.logout()
    uni.redirectTo({ url: '/pages/login/login' })
  } catch (error) {
    console.error('退出登录失败:', error)
  }
}
</script>

<style scoped>
.profile-container {
  padding-bottom: 100rpx;
  background-color: #F8F8F8;
  min-height: 100vh;
}

.user-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 40rpx 20rpx;
  color: white;
  display: flex;
  align-items: center;
}

.user-avatar {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  border: 3rpx solid rgba(255, 255, 255, 0.8);
  margin-right: 20rpx;
}

.user-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10rpx;
}

.user-name {
  font-size: 32rpx;
  font-weight: bold;
}

.user-phone {
  font-size: 24rpx;
  opacity: 0.9;
}

.user-actions {
  padding: 10rpx 20rpx;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 20rpx;
}

.action-text {
  font-size: 22rpx;
}

.menu-section {
  margin-top: 20rpx;
  background: white;
  border-radius: 20rpx;
  margin: 20rpx;
  overflow: hidden;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 25rpx 20rpx;
  border-bottom: 1rpx solid #f5f5f5;
}

.menu-item:last-child {
  border-bottom: none;
}

.menu-icon {
  font-size: 32rpx;
  margin-right: 20rpx;
  width: 40rpx;
  text-align: center;
}

.menu-text {
  flex: 1;
  font-size: 26rpx;
  color: #333;
}

.menu-arrow {
  font-size: 32rpx;
  color: #999;
}

.logout-button {
  margin: 40rpx 20rpx;
  padding: 20rpx;
  background: #f5f5f5;
  color: #666;
  font-size: 28rpx;
  border-radius: 10rpx;
  border: none;
}
</style>