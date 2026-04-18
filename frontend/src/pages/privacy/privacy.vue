<template>
  <view class="privacy-container">
    <!-- 顶部导航栏 -->
    <view class="nav-bar">
      <view class="nav-left" @tap="navigateBack">
        <text class="nav-icon">←</text>
      </view>
      <text class="nav-title">隐私政策</text>
      <view class="nav-right"></view>
    </view>
    
    <!-- 主要内容 -->
    <view class="content-wrapper">
      <!-- 更新时间 -->
      <view class="update-section">
        <text class="update-text">更新时间：2024年1月1日</text>
      </view>
      
      <!-- 政策内容 -->
      <view class="policy-card">
        <text class="section-title">一、信息收集</text>
        <text class="section-content">
          我们承诺尊重并保护您的个人隐私。当您使用觅摊应用时，我们可能会收集以下信息：
          
          1. 位置信息：用于帮助您发现附近的美食摊位
          2. 设备信息：用于优化应用性能和兼容性
          3. 使用记录：用于改进产品功能和用户体验
        </text>
      </view>
      
      <view class="policy-card">
        <text class="section-title">二、信息使用</text>
        <text class="section-content">
          我们收集的信息将用于：
          
          1. 提供个性化的摊位推荐服务
          2. 优化应用功能和性能
          3. 处理您的反馈和建议
          4. 发送重要的服务通知
        </text>
      </view>
      
      <view class="policy-card">
        <text class="section-title">三、信息共享</text>
        <text class="section-content">
          我们承诺不会出售您的个人信息。在以下情况下，我们可能会分享您的信息：
          
          1. 获得您的明确同意
          2. 法律法规要求的披露
          3. 保护我们的合法权益
        </text>
      </view>
      
      <view class="policy-card">
        <text class="section-title">四、信息安全</text>
        <text class="section-content">
          我们采用业界领先的安全技术来保护您的个人信息，包括：
          
          1. 数据加密传输
          2. 安全的服务器存储
          3. 严格的访问控制
          4. 定期的安全审计
        </text>
      </view>
      
      <view class="policy-card">
        <text class="section-title">五、用户权利</text>
        <text class="section-content">
          您对您的个人信息享有以下权利：
          
          1. 访问权：了解我们如何处理您的信息
          2. 更正权：更正不准确的个人信息
          3. 删除权：要求我们删除您的个人信息
          4. 联系我们：如有任何问题，请通过应用内客服联系我们
        </text>
      </view>
      
      <!-- 底部信息 -->
      <view class="footer-section">
        <text class="footer-text">如果您对本隐私政策有任何疑问，请联系我们。</text>
      </view>
    </view>
  </view>
</template>

<script setup>
const navigateBack = () => {
  uni.navigateBack()
}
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

.privacy-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #e3e8f0 100%);
  position: relative;
  overflow: hidden;
}

.privacy-container::before {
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

.update-section {
  text-align: center;
  margin-bottom: 30rpx;
  animation: slideIn 0.5s ease-out;
}

.update-text {
  font-size: 24rpx;
  color: var(--text-tertiary);
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20rpx);
  -webkit-backdrop-filter: blur(20rpx);
  padding: 12rpx 24rpx;
  border-radius: 20rpx;
  display: inline-block;
  box-shadow: var(--shadow);
  border: 1rpx solid var(--border-color);
}

.policy-card {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20rpx);
  -webkit-backdrop-filter: blur(20rpx);
  border-radius: 24rpx;
  box-shadow: var(--shadow);
  border: 1rpx solid var(--border-color);
  padding: 30rpx;
  margin-bottom: 24rpx;
  animation: slideIn 0.5s ease-out forwards;
}

.policy-card:nth-child(2) { animation-delay: 0.1s; }
.policy-card:nth-child(3) { animation-delay: 0.2s; }
.policy-card:nth-child(4) { animation-delay: 0.3s; }
.policy-card:nth-child(5) { animation-delay: 0.4s; }
.policy-card:nth-child(6) { animation-delay: 0.5s; }

.section-title {
  font-size: 28rpx;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 16rpx;
  display: block;
}

.section-content {
  font-size: 24rpx;
  color: var(--text-secondary);
  line-height: 1.7;
  display: block;
  white-space: pre-line;
}

.footer-section {
  text-align: center;
  padding: 40rpx 20rpx;
  animation: slideIn 0.5s ease-out 0.6s forwards;
  opacity: 0;
}

.footer-text {
  font-size: 22rpx;
  color: var(--text-tertiary);
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20rpx);
  -webkit-backdrop-filter: blur(20rpx);
  padding: 16rpx 24rpx;
  border-radius: 20rpx;
  display: inline-block;
  box-shadow: var(--shadow);
  border: 1rpx solid var(--border-color);
}

@media (max-width: 750rpx) {
  .content-wrapper {
    padding: 20rpx 16rpx;
  }
  
  .policy-card {
    padding: 24rpx;
  }
  
  .section-content {
    font-size: 22rpx;
    line-height: 1.6;
  }
}
</style>