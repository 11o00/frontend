<template>
  <transition name="fade">
    <view v-if="visible" class="custom-action-sheet" @click="handleMaskClick">
      <transition name="slide-up">
        <view v-if="visible" class="action-sheet-content" @click.stop>
          <view class="sheet-header">
            <text class="sheet-title">选择导航方式</text>
            <view class="sheet-subtitle">选择您偏好的导航应用</view>
          </view>
          
          <view class="sheet-options">
            <view 
              class="option-item" 
              :class="{ 'with-border': index < localOptions.length - 1 }"
              v-for="(option, index) in localOptions" 
              :key="index"
              @click="handleSelect(index)"
            >
              <view class="option-icon-wrapper" :style="{ background: option.bgColor }">
                <text class="option-icon">{{ option.icon }}</text>
              </view>
              <view class="option-content">
                <text class="option-title">{{ option.title }}</text>
                <text class="option-desc">{{ option.desc }}</text>
              </view>
              <view class="option-arrow">
                <text class="arrow-icon">›</text>
              </view>
            </view>
          </view>
          
          <view class="sheet-cancel" @click="handleCancel">
            <text class="cancel-text">取消</text>
          </view>
        </view>
      </transition>
    </view>
  </transition>
</template>

<script setup>
import { ref } from 'vue'

const visible = ref(false)
const localOptions = ref([
  {
    title: '高德地图导航',
    desc: '推荐使用，路线精准',
    icon: '🗺️',
    bgColor: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
  },
  {
    title: '百度地图导航',
    desc: '备选导航方案',
    icon: '🧭',
    bgColor: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
  },
  {
    title: '复制坐标',
    desc: '复制到剪贴板',
    icon: '📋',
    bgColor: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
  }
])
let resolveCallback = null
let rejectCallback = null

const show = (options) => {
  return new Promise((resolve, reject) => {
    if (options && options.length > 0) {
      localOptions.value = options
    }
    resolveCallback = resolve
    rejectCallback = reject
    visible.value = true
  })
}

const handleSelect = (index) => {
  visible.value = false
  if (resolveCallback) {
    resolveCallback({ tapIndex: index })
  }
}

const handleCancel = () => {
  visible.value = false
  if (resolveCallback) {
    resolveCallback({ tapIndex: -1 })
  }
}

const handleMaskClick = () => {
  handleCancel()
}

defineExpose({
  show
})
</script>

<script>
export default {
  options: {
    styleIsolation: 'shared'
  }
}
</script>

<style scoped>
.custom-action-sheet {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  z-index: 9999;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.action-sheet-content {
  width: 100%;
  max-width: 750rpx;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.98) 0%, rgba(255, 255, 255, 0.95) 100%);
  border-radius: 40rpx 40rpx 0 0;
  padding: 0 0 env(safe-area-inset-bottom);
  box-shadow: 0 -10rpx 40rpx rgba(0, 0, 0, 0.1);
}

.sheet-header {
  padding: 40rpx 40rpx 30rpx;
  text-align: center;
  border-bottom: 1rpx solid rgba(0, 0, 0, 0.05);
}

.sheet-title {
  font-size: 34rpx;
  font-weight: 600;
  color: #1a1a1a;
  display: block;
  margin-bottom: 8rpx;
}

.sheet-subtitle {
  font-size: 24rpx;
  color: #999;
}

.sheet-options {
  padding: 20rpx 30rpx;
}

.option-item {
  display: flex;
  align-items: center;
  padding: 28rpx 20rpx;
  background: white;
  border-radius: 20rpx;
  margin-bottom: 16rpx;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.03);
}

.option-item.with-border {
  border-bottom: none;
  margin-bottom: 16rpx;
}

.option-item:active {
  transform: scale(0.98);
  background: linear-gradient(135deg, #f8f9ff 0%, #f0f2ff 100%);
}

.option-icon-wrapper {
  width: 88rpx;
  height: 88rpx;
  border-radius: 24rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 24rpx;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);
}

.option-icon {
  font-size: 44rpx;
}

.option-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.option-title {
  font-size: 32rpx;
  font-weight: 600;
  color: #1a1a1a;
  margin-bottom: 4rpx;
}

.option-desc {
  font-size: 24rpx;
  color: #999;
}

.option-arrow {
  margin-left: 16rpx;
}

.arrow-icon {
  font-size: 40rpx;
  color: #ccc;
  font-weight: 300;
}

.sheet-cancel {
  margin: 16rpx 30rpx 30rpx;
  padding: 28rpx;
  background: linear-gradient(135deg, #f5f5f5 0%, #ebebeb 100%);
  border-radius: 24rpx;
  text-align: center;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.sheet-cancel:active {
  transform: scale(0.98);
  background: linear-gradient(135deg, #e8e8e8 0%, #dcdcdc 100%);
}

.cancel-text {
  font-size: 32rpx;
  font-weight: 500;
  color: #666;
}

/* 动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.slide-up-enter-active,
.slide-up-leave-active {
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.slide-up-enter-from,
.slide-up-leave-to {
  transform: translateY(100%);
}
</style>
