<template>
  <view class="about-container">
    <!-- 顶部导航栏 -->
    <view class="nav-bar">
      <view class="nav-left" @tap="navigateBack">
        <text class="nav-icon">←</text>
      </view>
      <text class="nav-title">关于我们</text>
      <view class="nav-right"></view>
    </view>
    
    <!-- 主要内容 -->
    <view class="content-wrapper">
      <!-- Logo区域 -->
      <view class="logo-section">
        <view class="logo-container">
          <view class="logo">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"></path>
              <path d="M12 7c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" fill="white" fill-opacity="0.3"></path>
              <path d="M8 14l-2 3h12l-2-3H8zm-3 4l-1 2h16l-1-2H5z" fill="white" fill-opacity="0.2"></path>
            </svg>
          </view>
        </view>
        <text class="app-name">觅摊</text>
        <text class="app-version">版本 1.0.0</text>
      </view>
      
      <!-- 应用介绍 -->
      <view class="intro-section">
        <text class="section-title">应用介绍</text>
        <view class="intro-card">
          <text class="intro-text">
            觅摊是一款专注于发现和分享街头美食的应用。我们致力于帮助用户轻松找到附近的美食摊位，让每一次探索都成为一场美味的冒险。
          </text>
        </view>
      </view>
      
      <!-- 核心功能 -->
      <view class="features-section">
        <text class="section-title">核心功能</text>
        <view class="features-grid">
          <view class="feature-item" v-for="(feature, index) in features" :key="index">
            <text class="feature-icon">{{ feature.icon }}</text>
            <text class="feature-name">{{ feature.name }}</text>
            <text class="feature-desc">{{ feature.desc }}</text>
          </view>
        </view>
      </view>
      
      <!-- 统计数据 -->
      <view class="stats-section">
        <text class="section-title">数据一览</text>
        <view class="stats-grid">
          <view class="stat-item">
            <text class="stat-number">1000+</text>
            <text class="stat-label">收录摊位</text>
          </view>
          <view class="stat-item">
            <text class="stat-number">5000+</text>
            <text class="stat-label">活跃用户</text>
          </view>
          <view class="stat-item">
            <text class="stat-number">98%</text>
            <text class="stat-label">好评率</text>
          </view>
        </view>
      </view>
      
      <!-- 版权信息 -->
      <view class="copyright-section">
        <text class="copyright-text">© 2024 觅摊 All Rights Reserved</text>
        <text class="copyright-text">让每一次相遇都是美味的开始</text>
      </view>
    </view>
  </view>
</template>

<script setup>
const navigateBack = () => {
  uni.navigateBack()
}

const features = [
  {
    icon: '📍',
    name: '智能定位',
    desc: '基于位置服务，发现身边美食'
  },
  {
    icon: '❤️',
    name: '收藏分享',
    desc: '喜欢的摊位一键收藏'
  },
  {
    icon: '⭐',
    name: '真实评价',
    desc: '参考其他用户的评价'
  },
  {
    icon: '📱',
    name: '便捷联系',
    desc: '一键拨打摊位电话'
  }
]
</script>

<style>
page {
  background: linear-gradient(135deg, #f5f7fa 0%, #e3e8f0 100%) !important;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
}
</style>

<style scoped>
:root {
  --primary-color: #667eea;
  --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #a855f7 100%);
  --text-primary: #1a1a2e;
  --text-secondary: #555;
  --text-tertiary: #888;
  --border-color: rgba(0, 0, 0, 0.1);
  --card-background: rgba(255, 255, 255, 0.9);
  --shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);
}

.about-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #e3e8f0 100%);
  position: relative;
  overflow: hidden;
}

.about-container::before {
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
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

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
  width: 80rpx;
  display: flex;
  align-items: center;
}

.nav-left {
  justify-content: flex-start;
}

.nav-icon {
  font-size: 36rpx;
  color: var(--text-primary);
}

.nav-title {
  font-size: 32rpx;
  font-weight: 700;
  color: var(--text-primary);
  flex: 1;
  text-align: center;
}

.content-wrapper {
  padding: 30rpx 24rpx;
  position: relative;
  z-index: 1;
  margin-bottom: 100rpx;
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

.logo-section {
  text-align: center;
  margin-bottom: 40rpx;
  padding: 50rpx 20rpx;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20rpx);
  -webkit-backdrop-filter: blur(20rpx);
  border-radius: 24rpx;
  box-shadow: var(--shadow);
  border: 1rpx solid var(--border-color);
  animation: slideIn 0.5s ease-out;
}

.logo-container {
  width: 160rpx;
  height: 160rpx;
  margin: 0 auto 24rpx;
  background: linear-gradient(135deg, #667eea 0%, #a855f7 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 12rpx 40rpx rgba(102, 126, 234, 0.3);
  position: relative;
}

.logo {
  width: 100rpx;
  height: 100rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.logo svg {
  width: 100%;
  height: 100%;
  fill: white;
}

.app-name {
  font-size: 40rpx;
  font-weight: 800;
  color: var(--text-primary);
  margin-bottom: 8rpx;
  display: block;
}

.app-version {
  font-size: 24rpx;
  color: var(--text-tertiary);
}

.section-title {
  font-size: 28rpx;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 20rpx;
  display: block;
}

.intro-section {
  margin-bottom: 40rpx;
  animation: slideIn 0.5s ease-out 0.2s forwards;
  opacity: 0;
}

.intro-card {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20rpx);
  -webkit-backdrop-filter: blur(20rpx);
  border-radius: 24rpx;
  box-shadow: var(--shadow);
  border: 1rpx solid var(--border-color);
  padding: 30rpx;
}

.intro-text {
  font-size: 26rpx;
  color: var(--text-secondary);
  line-height: 1.6;
  text-align: justify;
}

.features-section {
  margin-bottom: 40rpx;
  animation: slideIn 0.5s ease-out 0.3s forwards;
  opacity: 0;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20rpx;
}

.feature-item {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20rpx);
  -webkit-backdrop-filter: blur(20rpx);
  border-radius: 24rpx;
  box-shadow: var(--shadow);
  border: 1rpx solid var(--border-color);
  padding: 30rpx 20rpx;
  text-align: center;
  transition: all 0.3s;
}

.feature-item:active {
  transform: scale(0.95);
  background: white;
}

.feature-icon {
  font-size: 48rpx;
  margin-bottom: 12rpx;
  display: block;
}

.feature-name {
  font-size: 26rpx;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 8rpx;
  display: block;
}

.feature-desc {
  font-size: 22rpx;
  color: var(--text-tertiary);
  line-height: 1.4;
  display: block;
}

.stats-section {
  margin-bottom: 40rpx;
  animation: slideIn 0.5s ease-out 0.4s forwards;
  opacity: 0;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16rpx;
}

.stat-item {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20rpx);
  -webkit-backdrop-filter: blur(20rpx);
  border-radius: 24rpx;
  box-shadow: var(--shadow);
  border: 1rpx solid var(--border-color);
  padding: 30rpx 20rpx;
  text-align: center;
}

.stat-number {
  font-size: 36rpx;
  font-weight: 800;
  background: var(--primary-gradient);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  display: block;
  margin-bottom: 8rpx;
}

.stat-label {
  font-size: 22rpx;
  color: var(--text-tertiary);
}

.copyright-section {
  text-align: center;
  padding: 40rpx 20rpx;
  animation: slideIn 0.5s ease-out 0.5s forwards;
  opacity: 0;
}

.copyright-text {
  font-size: 22rpx;
  color: var(--text-tertiary);
  display: block;
  margin-bottom: 8rpx;
}

@media (max-width: 750rpx) {
  .content-wrapper {
    padding: 20rpx 16rpx;
  }
  
  .logo-section {
    padding: 40rpx 16rpx;
  }
  
  .logo-container {
    width: 140rpx;
    height: 140rpx;
  }
  
  .logo {
    width: 80rpx;
    height: 80rpx;
  }
  
  .features-grid {
    gap: 16rpx;
  }
  
  .feature-item {
    padding: 24rpx 16rpx;
  }
  
  .stats-grid {
    gap: 12rpx;
  }
  
  .stat-item {
    padding: 24rpx 16rpx;
  }
  
  .stat-number {
    font-size: 32rpx;
  }
}
</style>