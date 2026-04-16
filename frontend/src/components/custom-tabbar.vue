<template>
  <view class="custom-tabbar">
    <view 
      v-for="(item, index) in tabList" 
      :key="index"
      class="tab-item"
      :class="{ active: currentTab === item.pagePath }"
      @click="switchTab(item.pagePath)"
    >
      <text class="tab-icon">{{ item.icon }}</text>
      <text class="tab-text">{{ item.text }}</text>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

const currentTab = ref('/pages/index/index')

const tabList = [
  {
    pagePath: '/pages/index/index',
    text: '首页',
    icon: '🏠'
  },
  {
    pagePath: '/pages/nearby/nearby',
    text: '发现',
    icon: '🔍'
  },
  {
    pagePath: '/pages/publish/publish',
    text: '发布',
    icon: '📝'
  },
  {
    pagePath: '/pages/message/message',
    text: '消息',
    icon: '💬'
  },
  {
    pagePath: '/pages/profile/profile',
    text: '我的',
    icon: '👤'
  }
]

const switchTab = (pagePath) => {
  currentTab.value = pagePath
  uni.navigateTo({ url: pagePath })
}
</script>

<style scoped>
.custom-tabbar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 110rpx;
  background: rgba(255, 255, 255, 0.88);
  backdrop-filter: blur(20px);
  display: flex;
  justify-content: space-around;
  align-items: center;
  z-index: 999;
  border-top: 1rpx solid rgba(0, 0, 0, 0.04);
  box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.04);
  padding-bottom: env(safe-area-inset-bottom);
}

.tab-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex: 1;
  height: 100%;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
}

.tab-item:active {
  transform: scale(0.9);
}

.tab-icon {
  font-size: 40rpx;
  margin-bottom: 6rpx;
  color: #aaa;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.tab-text {
  font-size: 20rpx;
  color: #aaa;
  font-weight: 500;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.tab-item.active .tab-icon {
  color: #667eea;
  transform: scale(1.1);
}

.tab-item.active .tab-text {
  color: #667eea;
  font-weight: 700;
}

.tab-item.active::before {
  content: '';
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 48rpx;
  height: 6rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 0 0 6rpx 6rpx;
}
</style>