<template>
  <view class="vendor-page">
    <view class="page-header">
      <view class="back-btn" @click="goBack">
        <text class="back-icon">←</text>
      </view>
      <text class="page-title">摊位管理</text>
    </view>
    
    <view class="page-content">
      <view class="stall-card">
        <view class="stall-header">
          <text class="stall-name">老王烧烤</text>
          <view class="stall-status active">营业中</view>
        </view>
        <view class="stall-info">
          <text class="info-item">📍 泰山学院小吃街</text>
          <text class="info-item">📅 营业时间: 10:00-22:00</text>
          <text class="info-item">⭐ 评分: 4.8</text>
        </view>
        <view class="stall-actions">
          <button class="action-btn primary" @click="editStall">编辑摊位</button>
          <button class="action-btn secondary" @click="viewStats">查看统计</button>
        </view>
      </view>
      
      <view class="add-stall-btn" @click="addStall">
        <text class="add-icon">+</text>
        <text class="add-text">添加新摊位</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { onMounted } from 'vue'

const goBack = () => {
  uni.navigateBack()
}

const editStall = () => {
  uni.showToast({
    title: '编辑摊位功能开发中',
    icon: 'none'
  })
}

const viewStats = () => {
  uni.navigateTo({ url: '/pages/vendor/statistics/statistics' })
}

const addStall = () => {
  uni.showToast({
    title: '添加摊位功能开发中',
    icon: 'none'
  })
}

onMounted(() => {
  console.log('摊位管理页面加载')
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

.stall-card {
  background: white;
  border-radius: 20rpx;
  padding: 24rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.05);
  margin-bottom: 24rpx;
  transition: all 0.3s ease;
}

.stall-card:hover {
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.08);
  transform: translateY(-2rpx);
}

.stall-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16rpx;
}

.stall-name {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
}

.stall-status {
  padding: 6rpx 16rpx;
  border-radius: 12rpx;
  font-size: 20rpx;
  font-weight: 500;
}

.stall-status.active {
  background: rgba(16, 185, 129, 0.1);
  color: #10b981;
}

.stall-status.inactive {
  background: rgba(239, 68, 68, 0.1);
  color: #ef4444;
}

.stall-info {
  margin-bottom: 24rpx;
}

.info-item {
  display: block;
  font-size: 24rpx;
  color: #64748b;
  margin-bottom: 12rpx;
  line-height: 1.4;
}

.stall-actions {
  display: flex;
  gap: 16rpx;
}

.action-btn {
  flex: 1;
  padding: 16rpx;
  border-radius: 12rpx;
  font-size: 24rpx;
  font-weight: 500;
  transition: all 0.3s ease;
}

.action-btn.primary {
  background: #667eea;
  color: white;
  border: none;
}

.action-btn.primary:hover {
  background: #764ba2;
  transform: translateY(-2rpx);
}

.action-btn.secondary {
  background: white;
  color: #667eea;
  border: 1rpx solid #667eea;
}

.action-btn.secondary:hover {
  background: #f8fafc;
  transform: translateY(-2rpx);
}

.add-stall-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12rpx;
  background: white;
  border: 2rpx dashed #e2e8f0;
  border-radius: 20rpx;
  padding: 40rpx;
  transition: all 0.3s ease;
  cursor: pointer;
}

.add-stall-btn:hover {
  border-color: #667eea;
  background: #f8fafc;
  transform: translateY(-2rpx);
}

.add-icon {
  font-size: 40rpx;
  color: #667eea;
  font-weight: bold;
}

.add-text {
  font-size: 28rpx;
  color: #667eea;
  font-weight: 500;
}
</style>