<template>
  <view class="help-container">
    <!-- 顶部导航栏 -->
    <view class="nav-bar">
      <view class="nav-left" @tap="navigateBack">
        <text class="nav-icon">←</text>
      </view>
      <text class="nav-title">帮助与反馈</text>
      <view class="nav-right"></view>
    </view>
    
    <!-- 主要内容 -->
    <view class="content-wrapper">
      <!-- 欢迎区域 -->
      <view class="welcome-section">
        <view class="welcome-icon">🤝</view>
        <text class="welcome-title">我们随时为您服务</text>
        <text class="welcome-subtitle">有任何问题或建议，都可以告诉我们</text>
      </view>
      
      <!-- 常见问题 -->
      <view class="faq-section">
        <text class="section-title">常见问题</text>
        <view class="faq-list">
          <view class="faq-item" v-for="(faq, index) in faqs" :key="index" @tap="toggleFaq(index)">
            <text class="faq-question">{{ faq.question }}</text>
            <text class="faq-arrow">{{ faq.isOpen ? '▼' : '▶' }}</text>
            <view v-if="faq.isOpen" class="faq-answer">
              <text>{{ faq.answer }}</text>
            </view>
          </view>
        </view>
      </view>
      
      <!-- 反馈表单 -->
      <view class="feedback-section">
        <text class="section-title">提交反馈</text>
        <view class="feedback-form">
          <view class="form-group">
            <text class="form-label">反馈类型</text>
            <view class="feedback-types">
              <view 
                class="feedback-type" 
                v-for="(type, index) in feedbackTypes" 
                :key="index"
                :class="{ active: selectedType === type.value }"
                @tap="selectedType = type.value"
              >
                <text class="type-text">{{ type.label }}</text>
              </view>
            </view>
          </view>
          
          <view class="form-group">
            <text class="form-label">反馈内容</text>
            <textarea 
              class="feedback-textarea" 
              v-model="feedbackContent"
              placeholder="请详细描述您遇到的问题或建议..."
              placeholder-class="textarea-placeholder"
              rows="4"
            ></textarea>
          </view>
          
          <view class="form-group">
            <text class="form-label">联系方式（选填）</text>
            <input 
              class="contact-input" 
              v-model="contactInfo"
              placeholder="请留下您的手机号或邮箱，方便我们联系您"
              placeholder-class="input-placeholder"
            />
          </view>
          
          <button class="submit-button" @tap="submitFeedback">
            提交反馈
          </button>
        </view>
      </view>
      
      <!-- 联系我们 -->
      <view class="contact-section">
        <text class="section-title">联系我们</text>
        <view class="contact-options">
          <view class="contact-item">
            <text class="contact-icon">📞</text>
            <text class="contact-text">客服电话：400-123-4567</text>
          </view>
          <view class="contact-item">
            <text class="contact-icon">✉️</text>
            <text class="contact-text">邮箱：support@example.com</text>
          </view>
          <view class="contact-item">
            <text class="contact-icon">🕒</text>
            <text class="contact-text">工作时间：9:00-18:00</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, reactive } from 'vue'

// 导航回上一页
const navigateBack = () => {
  uni.navigateBack()
}

// 常见问题数据
const faqs = reactive([
  {
    question: '如何修改个人资料？',
    answer: '您可以在个人中心页面点击「编辑资料」按钮，进入编辑页面修改您的个人信息，包括用户名、手机号码、邮箱和个人简介等。',
    isOpen: false
  },
  {
    question: '如何收藏摊位？',
    answer: '在摊位详情页面，点击页面下方的「收藏」按钮即可将摊位添加到您的收藏列表中。您可以在「我的收藏」页面查看所有已收藏的摊位。',
    isOpen: false
  },
  {
    question: '如何搜索附近的摊位？',
    answer: '在首页或附近页面的搜索栏中输入摊位名称或关键词，系统会自动为您匹配相关的摊位信息。您也可以通过筛选功能按距离、评分等条件进行排序。',
    isOpen: false
  },
  {
    question: '如何提交反馈？',
    answer: '在「帮助与反馈」页面，您可以选择反馈类型，填写反馈内容和联系方式，然后点击「提交反馈」按钮即可。我们会在1-2个工作日内回复您。',
    isOpen: false
  }
])

// 切换常见问题的展开/收起状态
const toggleFaq = (index) => {
  faqs[index].isOpen = !faqs[index].isOpen
}

// 反馈类型
const feedbackTypes = [
  { label: '功能建议', value: 'suggestion' },
  { label: 'bug反馈', value: 'bug' },
  { label: '其他问题', value: 'other' }
]

// 选中的反馈类型
const selectedType = ref('suggestion')

// 反馈内容
const feedbackContent = ref('')

// 联系方式
const contactInfo = ref('')

// 提交反馈
const submitFeedback = () => {
  if (!feedbackContent.value.trim()) {
    uni.showToast({
      title: '请填写反馈内容',
      icon: 'none'
    })
    return
  }
  
  uni.showLoading({
    title: '提交中...'
  })
  
  setTimeout(() => {
    uni.hideLoading()
    uni.showToast({
      title: '反馈提交成功',
      icon: 'success'
    })
    
    // 重置表单
    selectedType.value = 'suggestion'
    feedbackContent.value = ''
    contactInfo.value = ''
  }, 1000)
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

.help-container {
  min-height: 100vh;
  background: var(--background);
  position: relative;
  overflow: hidden;
}

/* 背景装饰 */
.help-container::before {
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
  width: 80rpx;
  display: flex;
  align-items: center;
}

.nav-left {
  justify-content: flex-start;
}

.nav-right {
  justify-content: flex-end;
}

.nav-icon {
  font-size: 36rpx;
  color: var(--text-primary);
  font-weight: 300;
}

.nav-title {
  font-size: 32rpx;
  font-weight: 700;
  color: var(--text-primary);
  flex: 1;
  text-align: center;
}

/* 内容容器 */
.content-wrapper {
  padding: 30rpx 24rpx;
  position: relative;
  z-index: 1;
  margin-bottom: 100rpx;
}

/* 欢迎区域 */
.welcome-section {
  text-align: center;
  margin-bottom: 40rpx;
  padding: 40rpx 20rpx;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20rpx);
  -webkit-backdrop-filter: blur(20rpx);
  border-radius: 24rpx;
  box-shadow: var(--shadow);
  border: 1rpx solid var(--border-color);
  animation: slideIn 0.5s ease-out;
}

.welcome-icon {
  font-size: 80rpx;
  margin-bottom: 20rpx;
  animation: bounce 1.5s infinite;
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-10rpx);
  }
  60% {
    transform: translateY(-5rpx);
  }
}

.welcome-title {
  font-size: 32rpx;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 12rpx;
  animation: slideIn 0.5s ease-out 0.1s forwards;
  opacity: 0;
}

.welcome-subtitle {
  font-size: 24rpx;
  color: var(--text-secondary);
  animation: slideIn 0.5s ease-out 0.2s forwards;
  opacity: 0;
}

/* 通用动画 */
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

/* 区域标题 */
.section-title {
  font-size: 28rpx;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 20rpx;
  display: block;
  animation: slideIn 0.5s ease-out 0.3s forwards;
  opacity: 0;
}

/* 常见问题 */
.faq-section {
  margin-bottom: 40rpx;
  animation: slideIn 0.5s ease-out 0.4s forwards;
  opacity: 0;
}

.faq-list {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20rpx);
  -webkit-backdrop-filter: blur(20rpx);
  border-radius: 24rpx;
  box-shadow: var(--shadow);
  border: 1rpx solid var(--border-color);
  overflow: hidden;
}

.faq-item {
  padding: 24rpx 28rpx;
  border-bottom: 1rpx solid var(--border-color);
  transition: all 0.3s;
}

.faq-item:last-child {
  border-bottom: none;
}

.faq-item:active {
  background: #f8f9ff;
}

.faq-question {
  font-size: 26rpx;
  font-weight: 600;
  color: var(--text-primary);
  flex: 1;
  margin-right: 20rpx;
  display: block;
  line-height: 1.4;
}

.faq-arrow {
  font-size: 24rpx;
  color: var(--text-tertiary);
  float: right;
  transition: transform 0.3s;
}

.faq-answer {
  margin-top: 16rpx;
  padding-top: 16rpx;
  border-top: 1rpx solid var(--border-color);
  animation: fadeIn 0.3s ease-out;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-10rpx);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.faq-answer text {
  font-size: 24rpx;
  color: var(--text-secondary);
  line-height: 1.5;
}

/* 反馈表单 */
.feedback-section {
  margin-bottom: 40rpx;
  animation: slideIn 0.5s ease-out 0.5s forwards;
  opacity: 0;
}

.feedback-form {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20rpx);
  -webkit-backdrop-filter: blur(20rpx);
  border-radius: 24rpx;
  box-shadow: var(--shadow);
  border: 1rpx solid var(--border-color);
  padding: 30rpx;
}

.form-group {
  margin-bottom: 32rpx;
}

.form-label {
  font-size: 24rpx;
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: 16rpx;
  display: block;
}

/* 反馈类型 */
.feedback-types {
  display: flex;
  gap: 16rpx;
  flex-wrap: wrap;
}

.feedback-type {
  padding: 12rpx 24rpx;
  border: 2rpx solid var(--border-color);
  border-radius: 20rpx;
  font-size: 24rpx;
  color: var(--text-secondary);
  transition: all 0.3s;
  cursor: pointer;
}

.feedback-type.active {
  background: var(--primary-gradient);
  border-color: var(--primary-color);
  color: white;
}

/* 反馈内容 */
.feedback-textarea {
  width: 100%;
  padding: 22rpx 24rpx;
  border: 2rpx solid var(--border-color);
  border-radius: 16rpx;
  font-size: 26rpx;
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(10rpx);
  -webkit-backdrop-filter: blur(10rpx);
  transition: all 0.3s;
  min-height: 200rpx;
  resize: none;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05),
              inset 0 1rpx 0 rgba(255, 255, 255, 0.8),
              inset 0 -1rpx 0 rgba(0, 0, 0, 0.03);
  transform: translateY(-2rpx);
}

.feedback-textarea:focus {
  border-color: var(--primary-color);
  background: white;
  box-shadow: 0 6rpx 16rpx rgba(102, 126, 234, 0.15),
              inset 0 1rpx 0 rgba(255, 255, 255, 0.8),
              inset 0 -1rpx 0 rgba(0, 0, 0, 0.03);
  transform: translateY(-4rpx);
}

.textarea-placeholder {
  color: var(--text-tertiary);
  font-size: 24rpx;
}

/* 联系方式 */
.contact-input {
  width: 100%;
  padding: 22rpx 24rpx;
  border: 2rpx solid var(--border-color);
  border-radius: 16rpx;
  font-size: 26rpx;
  color: var(--text-primary);
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(10rpx);
  -webkit-backdrop-filter: blur(10rpx);
  transition: all 0.3s;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05),
              inset 0 1rpx 0 rgba(255, 255, 255, 0.8),
              inset 0 -1rpx 0 rgba(0, 0, 0, 0.03);
  transform: translateY(-2rpx);
}

.contact-input:focus {
  border-color: var(--primary-color);
  background: white;
  box-shadow: 0 6rpx 16rpx rgba(102, 126, 234, 0.15),
              inset 0 1rpx 0 rgba(255, 255, 255, 0.8),
              inset 0 -1rpx 0 rgba(0, 0, 0, 0.03);
  transform: translateY(-4rpx);
}

.input-placeholder {
  color: var(--text-tertiary);
  font-size: 24rpx;
}

/* 提交按钮 */
.submit-button {
  width: 100%;
  padding: 24rpx;
  background: var(--primary-gradient);
  color: white;
  font-size: 28rpx;
  font-weight: 600;
  border: none;
  border-radius: 16rpx;
  transition: all 0.3s;
  box-shadow: 0 6rpx 16rpx rgba(102, 126, 234, 0.3);
}

.submit-button:active {
  transform: scale(0.98);
  box-shadow: 0 4rpx 12rpx rgba(102, 126, 234, 0.2);
}

/* 联系我们 */
.contact-section {
  animation: slideIn 0.5s ease-out 0.6s forwards;
  opacity: 0;
}

.contact-options {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20rpx);
  -webkit-backdrop-filter: blur(20rpx);
  border-radius: 24rpx;
  box-shadow: var(--shadow);
  border: 1rpx solid var(--border-color);
  padding: 30rpx;
}

.contact-item {
  display: flex;
  align-items: center;
  margin-bottom: 24rpx;
}

.contact-item:last-child {
  margin-bottom: 0;
}

.contact-icon {
  font-size: 32rpx;
  margin-right: 20rpx;
  width: 44rpx;
  text-align: center;
}

.contact-text {
  font-size: 26rpx;
  color: var(--text-secondary);
  line-height: 1.4;
}

/* 响应式设计 */
@media (max-width: 750rpx) {
  .content-wrapper {
    padding: 20rpx 16rpx;
  }
  
  .welcome-section {
    padding: 30rpx 16rpx;
  }
  
  .feedback-form {
    padding: 24rpx;
  }
  
  .contact-options {
    padding: 24rpx;
  }
  
  .faq-item {
    padding: 20rpx 24rpx;
  }
  
  .feedback-textarea,
  .contact-input {
    padding: 18rpx 20rpx;
    font-size: 24rpx;
  }
  
  .submit-button {
    padding: 20rpx;
    font-size: 26rpx;
  }
}
</style>