<template>
  <view class="custom-tabbar">
    <view class="tab-container">
      <view
        v-for="(item, index) in tabList"
        :key="index"
        class="tab-item"
        :class="{ active: activeTab.pagePath === item.pagePath }"
        @click="switchTab(item.pagePath)"
      >
        <view class="tab-icon-wrapper" :class="{ active: activeTab.pagePath === item.pagePath }">
          <text class="tab-icon">{{ item.icon }}</text>
        </view>
        <text class="tab-text">{{ item.text }}</text>
      </view>
    </view>
    <!-- 滑动条 -->
    <view class="tab-slider" :style="sliderStyle"></view>
  </view>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { onShow } from '@dcloudio/uni-app'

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

const tabCount = tabList.length

const normalizePath = (path = '') => {
  if (!path) return ''
  return path.startsWith('/') ? path : `/${path}`
}

const getCurrentPagePath = () => {
  const pages = getCurrentPages()
  if (!pages.length) return ''
  const currentPage = pages[pages.length - 1]
  return normalizePath(currentPage.route)
}

const activeTab = computed(() => {
  const path = normalizePath(currentTab.value)
  return tabList.find(tab => tab.pagePath === path) || tabList[0]
})

const activeIndex = computed(() => {
  const index = tabList.findIndex(tab => tab.pagePath === activeTab.value.pagePath)
  return index >= 0 ? index : 0
})

const sliderStyle = computed(() => ({
  width: `${100 / tabCount}%`,
  left: `${(100 / tabCount) * activeIndex.value}%`
}))

onMounted(() => {
  updateActiveTab()
})

onShow(() => {
  updateActiveTab()
})

const updateActiveTab = () => {
  try {
    const pagePath = getCurrentPagePath()
    const matchedTab = tabList.find(tab => tab.pagePath === pagePath)
    currentTab.value = matchedTab ? matchedTab.pagePath : tabList[0].pagePath
  } catch (e) {
    currentTab.value = tabList[0].pagePath
  }
}

const switchTab = (pagePath) => {
  const nextPath = normalizePath(pagePath)
  if (nextPath === activeTab.value.pagePath) return

  currentTab.value = nextPath

  uni.reLaunch({
    url: nextPath,
    fail: () => {
      uni.showToast({
        title: '跳转失败，请重试',
        icon: 'none'
      })
    }
  })
}
</script>

<style scoped>
.custom-tabbar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  height: 120rpx;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(20px);
  display: flex;
  flex-direction: column;
  z-index: 999;
  border-top: 1rpx solid rgba(0, 0, 0, 0.04);
  box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.04);
  padding-bottom: env(safe-area-inset-bottom);
}

.tab-container {
  flex: 1;
  display: flex;
  justify-content: space-around;
  align-items: center;
  position: relative;
  z-index: 1;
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
  transform: scale(0.95);
}

.tab-icon-wrapper {
  width: 80rpx;
  height: 80rpx;
  border-radius: 20rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 4rpx;
  background: linear-gradient(135deg, #f8f9ff 0%, #f0f2ff 100%);
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.08);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.tab-icon-wrapper.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  box-shadow: 0 6rpx 20rpx rgba(102, 126, 234, 0.4);
  transform: translateY(-4rpx);
}

.tab-icon {
  font-size: 44rpx;
  color: #999;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.tab-icon-wrapper.active .tab-icon {
  color: white;
  transform: scale(1.1);
  text-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.3);
}

.tab-text {
  font-size: 20rpx;
  color: #999;
  font-weight: 500;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.tab-item.active .tab-text {
  color: #667eea;
  font-weight: 700;
  text-shadow: 0 1rpx 4rpx rgba(102, 126, 234, 0.3);
}

/* 滑动条 */
.tab-slider {
  position: absolute;
  bottom: 0;
  height: 6rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 6rpx 6rpx 0 0;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 -2rpx 8rpx rgba(102, 126, 234, 0.4);
  z-index: 2;
}
</style>