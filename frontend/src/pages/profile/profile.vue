<template>
  <view class="profile-container">
    <view class="user-section">
      <image :src="userStore.userInfo?.avatar || '/static/logo.png'" class="user-avatar"></image>
      <view class="user-info">
        <text class="user-name">{{ userStore.userName }}</text>
      </view>
      <view class="user-actions" @tap="navigateToEditProfile">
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
  uni.navigateTo({ url: '/pages/help/help' })
}

const navigateToAbout = () => {
  uni.navigateTo({ url: '/pages/about/about' })
}

const navigateToEditProfile = () => {
  uni.navigateTo({ url: '/pages/profile/edit-profile' })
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
  padding-bottom: 120rpx;
  background: linear-gradient(180deg, #f0f2f5 0%, #e8ecf1 100%);
  min-height: 100vh;
}

.user-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #a855f7 100%);
  padding: 60rpx 30rpx 50rpx;
  color: white;
  display: flex;
  align-items: center;
  position: relative;
  overflow: hidden;
}

.user-section::before {
  content: '';
  position: absolute;
  top: -30%;
  right: -10%;
  width: 300rpx;
  height: 300rpx;
  background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
  border-radius: 50%;
}

.user-section::after {
  content: '';
  position: absolute;
  bottom: -20%;
  left: -5%;
  width: 200rpx;
  height: 200rpx;
  background: radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%);
  border-radius: 50%;
}

.user-avatar {
  width: 130rpx;
  height: 130rpx;
  border-radius: 50%;
  border: 4rpx solid rgba(255, 255, 255, 0.4);
  margin-right: 24rpx;
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.15);
  position: relative;
  z-index: 1;
}

.user-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10rpx;
  position: relative;
  z-index: 1;
}

.user-name {
  font-size: 36rpx;
  font-weight: 700;
  letter-spacing: 1rpx;
}

.user-actions {
  padding: 12rpx 24rpx;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 20rpx;
  backdrop-filter: blur(10px);
  transition: all 0.3s;
  position: relative;
  z-index: 1;
}

.user-actions:active {
  background: rgba(255, 255, 255, 0.25);
  transform: scale(0.95);
}

.action-text {
  font-size: 24rpx;
  font-weight: 500;
}

.menu-section {
  margin: 24rpx;
  background: white;
  border-radius: 24rpx;
  overflow: hidden;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.04);
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 30rpx 28rpx;
  border-bottom: 1rpx solid #f5f5f5;
  transition: all 0.3s;
}

.menu-item:last-child {
  border-bottom: none;
}

.menu-item:active {
  background: #f8f9ff;
}

.menu-icon {
  font-size: 36rpx;
  margin-right: 24rpx;
  width: 44rpx;
  text-align: center;
}

.menu-text {
  flex: 1;
  font-size: 28rpx;
  color: #333;
  font-weight: 500;
}

.menu-arrow {
  font-size: 32rpx;
  color: #ccc;
}

.logout-button {
  margin: 40rpx 24rpx;
  padding: 24rpx;
  background: white;
  color: #e11d48;
  font-size: 28rpx;
  font-weight: 600;
  border-radius: 20rpx;
  border: none;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.04);
  transition: all 0.3s;
}

.logout-button:active {
  transform: scale(0.98);
  background: #fef2f2;
}
</style>