<template>
  <view class="vendor-page">
    <view class="page-header">
      <view class="back-btn" @click="goBack">
        <text class="back-icon">←</text>
      </view>
      <text class="page-title">设置</text>
    </view>
    
    <view class="page-content">
      <!-- 账户设置 -->
      <view class="settings-section">
        <view class="section-header">
          <text class="section-title">账户设置</text>
        </view>
        <view class="setting-item" @click="editProfile">
          <text class="setting-label">个人信息</text>
          <text class="setting-value">{{ vendorInfo.name }}</text>
          <text class="setting-arrow">›</text>
        </view>
        <view class="setting-item" @click="changePassword">
          <text class="setting-label">修改密码</text>
          <text class="setting-arrow">›</text>
        </view>
        <view class="setting-item" @click="bindPhone">
          <text class="setting-label">绑定手机号</text>
          <text class="setting-value">{{ vendorInfo.phone }}</text>
          <text class="setting-arrow">›</text>
        </view>
      </view>
      
      <!-- 摊位设置 -->
      <view class="settings-section">
        <view class="section-header">
          <text class="section-title">摊位设置</text>
        </view>
        <view class="setting-item" @click="manageStalls">
          <text class="setting-label">摊位管理</text>
          <text class="setting-arrow">›</text>
        </view>
        <view class="setting-item" @click="editMenu">
          <text class="setting-label">菜单管理</text>
          <text class="setting-arrow">›</text>
        </view>
        <view class="setting-item" @click="setBusinessHours">
          <text class="setting-label">营业时间</text>
          <text class="setting-value">10:00-22:00</text>
          <text class="setting-arrow">›</text>
        </view>
      </view>
      
      <!-- 其他设置 -->
      <view class="settings-section">
        <view class="section-header">
          <text class="section-title">其他设置</text>
        </view>
        <view class="setting-item" @click="notificationSettings">
          <text class="setting-label">通知设置</text>
          <text class="setting-arrow">›</text>
        </view>
        <view class="setting-item" @click="about">
          <text class="setting-label">关于我们</text>
          <text class="setting-arrow">›</text>
        </view>
        <view class="setting-item" @click="feedback">
          <text class="setting-label">意见反馈</text>
          <text class="setting-arrow">›</text>
        </view>
      </view>
      
      <!-- 退出登录 -->
      <view class="logout-btn" @click="logout">
        <text class="logout-text">退出登录</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const vendorInfo = ref({
  name: '老王烧烤',
  phone: '13800138000'
})

const goBack = () => {
  uni.navigateBack()
}

const editProfile = () => {
  uni.showToast({
    title: '编辑个人信息功能开发中',
    icon: 'none'
  })
}

const changePassword = () => {
  uni.showToast({
    title: '修改密码功能开发中',
    icon: 'none'
  })
}

const bindPhone = () => {
  uni.showToast({
    title: '绑定手机号功能开发中',
    icon: 'none'
  })
}

const manageStalls = () => {
  uni.navigateTo({ url: '/pages/vendor/stall-manage/stall-manage' })
}

const editMenu = () => {
  uni.showToast({
    title: '菜单管理功能开发中',
    icon: 'none'
  })
}

const setBusinessHours = () => {
  uni.showToast({
    title: '设置营业时间功能开发中',
    icon: 'none'
  })
}

const notificationSettings = () => {
  uni.showToast({
    title: '通知设置功能开发中',
    icon: 'none'
  })
}

const about = () => {
  uni.showToast({
    title: '关于我们功能开发中',
    icon: 'none'
  })
}

const feedback = () => {
  uni.showToast({
    title: '意见反馈功能开发中',
    icon: 'none'
  })
}

const logout = () => {
  uni.showModal({
    title: '退出登录',
    content: '确定要退出登录吗？',
    success: (res) => {
      if (res.confirm) {
        // 清除本地存储的用户信息
        uni.removeStorageSync('vendorToken')
        uni.removeStorageSync('vendorInfo')
        // 跳转到登录页面
        uni.redirectTo({ url: '/pages/login/login' })
      }
    }
  })
}

onMounted(() => {
  console.log('设置页面加载')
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

.page-content {
  padding: 24rpx;
}

.settings-section {
  background: white;
  border-radius: 16rpx;
  margin-bottom: 24rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.05);
  overflow: hidden;
  transition: all 0.3s ease;
}

.settings-section:hover {
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.08);
}

.section-header {
  padding: 20rpx 24rpx;
  border-bottom: 1rpx solid #e2e8f0;
}

.section-title {
  font-size: 24rpx;
  font-weight: 500;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 1rpx;
}

.setting-item {
  display: flex;
  align-items: center;
  padding: 24rpx;
  border-bottom: 1rpx solid #f1f5f9;
  transition: all 0.3s ease;
  cursor: pointer;
}

.setting-item:last-child {
  border-bottom: none;
}

.setting-item:hover {
  background: #f8fafc;
}

.setting-label {
  font-size: 24rpx;
  color: #333;
  flex: 1;
}

.setting-value {
  font-size: 22rpx;
  color: #94a3b8;
  margin-right: 16rpx;
}

.setting-arrow {
  font-size: 32rpx;
  color: #94a3b8;
  transition: transform 0.3s ease;
}

.setting-item:hover .setting-arrow {
  transform: translateX(4rpx);
}

.logout-btn {
  background: white;
  border-radius: 16rpx;
  padding: 24rpx;
  text-align: center;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
  cursor: pointer;
  margin-top: 40rpx;
}

.logout-btn:hover {
  background: #fef2f2;
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.08);
}

.logout-text {
  font-size: 28rpx;
  font-weight: 500;
  color: #ef4444;
}
</style>