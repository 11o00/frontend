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
  height: 100rpx;
  background: #ffffff;
  border-top: 1rpx solid #e5e5e5;
  display: flex;
  justify-content: space-around;
  align-items: center;
  z-index: 999;
}

.tab-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  flex: 1;
  height: 100%;
}

.tab-icon {
  font-size: 36rpx;
  margin-bottom: 8rpx;
  color: #999;
}

.tab-text {
  font-size: 20rpx;
  color: #999;
}

.tab-item.active .tab-icon {
  color: #667eea;
}

.tab-item.active .tab-text {
  color: #667eea;
  font-weight: bold;
}
</style>