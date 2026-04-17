<template>
  <view class="edit-profile-container">
    <!-- 顶部导航栏 -->
    <view class="nav-bar">
      <view class="nav-left" @tap="handleCancel">
        <text class="nav-text">取消</text>
      </view>
      <text class="nav-title">编辑资料</text>
      <view class="nav-right" @tap="handleSave">
        <text class="nav-text save-text">保存</text>
      </view>
    </view>
    
    <!-- 头像编辑区域 -->
    <view class="avatar-section">
      <view class="avatar-container">
        <image :src="formData.avatar || '/static/logo.png'" class="avatar"></image>
        <view class="avatar-edit" @tap="handleAvatarUpload">
          <text class="edit-icon">📷</text>
        </view>
      </view>
    </view>
    
    <!-- 表单区域 -->
    <view class="form-section">
      <view class="form-item">
        <text class="form-label">用户名</text>
        <input 
          class="form-input" 
          type="text" 
          v-model="formData.username" 
          placeholder="请输入用户名"
          placeholder-class="form-placeholder"
        />
      </view>
      
      <view class="form-item">
        <text class="form-label">手机号码</text>
        <input 
          class="form-input" 
          type="number" 
          v-model="formData.phone" 
          placeholder="请输入手机号码"
          placeholder-class="form-placeholder"
        />
      </view>
      
      <view class="form-item">
        <text class="form-label">邮箱</text>
        <input 
          class="form-input" 
          type="email" 
          v-model="formData.email" 
          placeholder="请输入邮箱"
          placeholder-class="form-placeholder"
        />
      </view>
      
      <view class="form-item">
        <text class="form-label">个人简介</text>
        <textarea 
          class="form-textarea" 
          v-model="formData.bio" 
          placeholder="请输入个人简介"
          placeholder-class="form-placeholder"
          rows="3"
        ></textarea>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useUserStore } from '../../stores/user'

const userStore = useUserStore()

// 表单数据
const formData = ref({
  username: '',
  phone: '',
  email: '',
  bio: '',
  avatar: ''
})

// 页面加载时获取用户数据
onMounted(() => {
  if (userStore.userInfo) {
    formData.value = {
      username: userStore.userInfo.username || '',
      phone: userStore.userInfo.phone || '',
      email: userStore.userInfo.email || '',
      bio: userStore.userInfo.bio || '',
      avatar: userStore.userInfo.avatar || ''
    }
  }
})

// 处理头像上传
const handleAvatarUpload = () => {
  uni.chooseImage({
    count: 1,
    sizeType: ['compressed'],
    sourceType: ['album', 'camera'],
    success: (res) => {
      // 在实际应用中，这里应该上传图片到服务器
      formData.value.avatar = res.tempFilePaths[0]
    }
  })
}

// 处理保存
const handleSave = () => {
  // 表单验证
  if (!formData.value.username.trim()) {
    uni.showToast({
      title: '请输入用户名',
      icon: 'none'
    })
    return
  }
  
  // 模拟保存操作
  uni.showLoading({
    title: '保存中...'
  })
  
  setTimeout(() => {
    // 在实际应用中，这里应该调用API更新用户信息
    userStore.updateProfile(formData.value)
    
    uni.hideLoading()
    uni.showToast({
      title: '保存成功',
      icon: 'success'
    })
    
    // 返回上一页
    uni.navigateBack()
  }, 1000)
}

// 处理取消
const handleCancel = () => {
  uni.navigateBack()
}
</script>

<style>
/* 全局页面背景 */
page {
  background: linear-gradient(135deg, #f5f7fa 0%, #e3e8f0 100%) !important;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
}
</style>

<style scoped>
/* 全局样式变量 */
:root {
  --primary-color: #667eea;
  --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #a855f7 100%);
  --text-primary: #1a1a2e;
  --text-secondary: #555;
  --text-tertiary: #888;
  --border-color: rgba(0, 0, 0, 0.1);
  --background: linear-gradient(135deg, #f5f7fa 0%, #e3e8f0 100%);
  --card-background: rgba(255, 255, 255, 0.9);
  --shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);
}

.edit-profile-container {
  min-height: 100vh;
  background: var(--background);
  position: relative;
  overflow: hidden;
}

/* 背景装饰 */
.edit-profile-container::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(102, 126, 234, 0.05) 0%, transparent 70%);
  animation: float 20s infinite linear;
}

@keyframes float {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

/* 导航栏 */
.nav-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24rpx 30rpx;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20rpx);
  -webkit-backdrop-filter: blur(20rpx);
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1rpx solid var(--border-color);
}

.nav-left, .nav-right {
  padding: 12rpx 0;
  position: relative;
  z-index: 1;
}

.nav-text {
  font-size: 28rpx;
  color: var(--text-secondary);
  font-weight: 500;
  transition: all 0.3s;
}

.save-text {
  color: var(--primary-color);
  font-weight: 600;
}

.nav-title {
  font-size: 32rpx;
  font-weight: 700;
  color: var(--text-primary);
  position: relative;
  z-index: 1;
}

/* 头像区域 */
.avatar-section {
  display: flex;
  justify-content: center;
  padding: 60rpx 0;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20rpx);
  -webkit-backdrop-filter: blur(20rpx);
  margin-bottom: 20rpx;
  border-bottom: 1rpx solid var(--border-color);
  position: relative;
  z-index: 1;
}

.avatar-container {
  position: relative;
  width: 200rpx;
  height: 200rpx;
}

.avatar {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  border: 4rpx solid rgba(102, 126, 234, 0.2);
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.1);
}

.avatar-edit {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 60rpx;
  height: 60rpx;
  background: var(--primary-gradient);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 4rpx solid white;
  box-shadow: 0 4rpx 12rpx rgba(102, 126, 234, 0.3);
  transition: all 0.3s;
  cursor: pointer;
}

.avatar-edit:active {
  transform: scale(0.95);
  box-shadow: 0 2rpx 8rpx rgba(102, 126, 234, 0.2);
}

.edit-icon {
  font-size: 32rpx;
  color: white;
}

/* 表单区域 */
.form-section {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20rpx);
  -webkit-backdrop-filter: blur(20rpx);
  border-radius: 24rpx;
  margin: 0 24rpx;
  padding: 30rpx;
  box-shadow: var(--shadow);
  border: 1rpx solid var(--border-color);
  position: relative;
  z-index: 1;
}

.form-item {
  margin-bottom: 36rpx;
  animation: slideIn 0.5s ease-out forwards;
}

.form-item:nth-child(1) {
  animation-delay: 0.1s;
}

.form-item:nth-child(2) {
  animation-delay: 0.2s;
}

.form-item:nth-child(3) {
  animation-delay: 0.3s;
}

.form-item:nth-child(4) {
  animation-delay: 0.4s;
}

@keyframes slideIn {
  from {
    opacity: 0;
    transform: translateY(20rpx);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.form-label {
  display: block;
  font-size: 26rpx;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 16rpx;
  letter-spacing: 1rpx;
}

.form-input {
  width: 100%;
  padding: 22rpx 24rpx;
  border: 2rpx solid var(--border-color);
  border-radius: 16rpx;
  font-size: 28rpx;
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10rpx);
  -webkit-backdrop-filter: blur(10rpx);
  transition: all 0.3s;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05),
              inset 0 1rpx 0 rgba(255, 255, 255, 0.8),
              inset 0 -1rpx 0 rgba(0, 0, 0, 0.03);
  transform: translateY(-2rpx);
}

.form-input:focus {
  border-color: var(--primary-color);
  background: white;
  box-shadow: 0 6rpx 16rpx rgba(102, 126, 234, 0.15),
              inset 0 1rpx 0 rgba(255, 255, 255, 0.8),
              inset 0 -1rpx 0 rgba(0, 0, 0, 0.03);
  transform: translateY(-4rpx);
}

/* uni-input 内部元素样式 */
.form-input .uni-input-wrapper {
  background: transparent !important;
  border: none !important;
}

.form-input .uni-input-input {
  background: transparent !important;
  color: var(--text-primary) !important;
  font-size: 28rpx !important;
}

.form-input .uni-input-placeholder {
  color: var(--text-tertiary) !important;
  font-size: 26rpx !important;
}

.form-textarea {
  width: 100%;
  padding: 22rpx 24rpx;
  border: 2rpx solid var(--border-color);
  border-radius: 16rpx;
  font-size: 28rpx;
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10rpx);
  -webkit-backdrop-filter: blur(10rpx);
  transition: all 0.3s;
  min-height: 150rpx;
  resize: none;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05),
              inset 0 1rpx 0 rgba(255, 255, 255, 0.8),
              inset 0 -1rpx 0 rgba(0, 0, 0, 0.03);
  transform: translateY(-2rpx);
}

.form-textarea:focus {
  border-color: var(--primary-color);
  background: white;
  box-shadow: 0 6rpx 16rpx rgba(102, 126, 234, 0.15),
              inset 0 1rpx 0 rgba(255, 255, 255, 0.8),
              inset 0 -1rpx 0 rgba(0, 0, 0, 0.03);
  transform: translateY(-4rpx);
}

/* textarea 内部元素样式 */
.form-textarea .uni-textarea-wrapper {
  background: transparent !important;
  border: none !important;
}

.form-textarea .uni-textarea-textarea {
  background: transparent !important;
  color: var(--text-primary) !important;
  font-size: 28rpx !important;
}

.form-textarea .uni-textarea-placeholder {
  color: var(--text-tertiary) !important;
  font-size: 26rpx !important;
}

.form-placeholder {
  color: var(--text-tertiary);
  font-size: 26rpx;
}

/* 响应式设计 */
@media (max-width: 750rpx) {
  .form-section {
    margin: 0 16rpx;
    padding: 24rpx;
  }
  
  .form-input,
  .form-textarea {
    padding: 18rpx 20rpx;
    font-size: 26rpx;
  }
  
  .form-label {
    font-size: 24rpx;
  }
}
</style>