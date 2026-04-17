<template>
  <transition name="action-panel-fade">
    <view v-if="visible" class="action-panel-overlay" @click="handleClose">
      <transition name="action-panel-slide">
        <view v-if="visible" class="action-panel-content" @click.stop>
          <view class="action-panel-header">
            <image :src="stall.image" class="stall-avatar"></image>
            <view class="stall-info">
              <text class="stall-name">{{ stall.name }}</text>
              <text class="stall-address">{{ stall.description }}</text>
            </view>
          </view>
          
          <view class="action-panel-list">
            <view class="action-item" @click="handleAction('contact')">
              <view class="action-icon-wrapper contact">
                <text class="action-icon">📞</text>
              </view>
              <view class="action-text-wrapper">
                <text class="action-title">联系商家</text>
                <text class="action-subtitle">拨打电话咨询</text>
              </view>
              <text class="action-arrow">›</text>
            </view>
            
            <view class="action-item" @click="handleAction('navigate')">
              <view class="action-icon-wrapper navigate">
                <text class="action-icon">🧭</text>
              </view>
              <view class="action-text-wrapper">
                <text class="action-title">导航到这里</text>
                <text class="action-subtitle">查看路线一键导航</text>
              </view>
              <text class="action-arrow">›</text>
            </view>
            
            <view class="action-item" @click="handleAction('detail')">
              <view class="action-icon-wrapper detail">
                <text class="action-icon">📖</text>
              </view>
              <view class="action-text-wrapper">
                <text class="action-title">查看详情</text>
                <text class="action-subtitle">浏览更多信息</text>
              </view>
              <text class="action-arrow">›</text>
            </view>
          </view>
          
          <view class="action-panel-cancel" @click="handleClose">
            <text class="cancel-text">取消</text>
          </view>
        </view>
      </transition>
    </view>
  </transition>
</template>

<script setup>
const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  stall: {
    type: Object,
    default: () => ({})
  }
})

const emit = defineEmits(['close', 'action'])

const handleClose = () => {
  emit('close')
}

const handleAction = (type) => {
  emit('action', type)
  emit('close')
}
</script>

<style scoped>
.action-panel-overlay {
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

.action-panel-content {
  width: 100%;
  max-width: 750rpx;
  background: linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(255,255,255,1) 100%);
  border-radius: 40rpx 40rpx 0 0;
  padding: 30rpx 30rpx calc(30rpx + env(safe-area-inset-bottom));
  position: relative;
  overflow: hidden;
}

.action-panel-content::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 200rpx;
  background: linear-gradient(180deg, rgba(102, 126, 234, 0.08) 0%, transparent 100%);
  pointer-events: none;
}

.action-panel-header {
  display: flex;
  align-items: center;
  padding: 20rpx 0 30rpx;
  border-bottom: 1rpx solid rgba(0, 0, 0, 0.06);
  margin-bottom: 20rpx;
}

.stall-avatar {
  width: 100rpx;
  height: 100rpx;
  border-radius: 20rpx;
  margin-right: 24rpx;
  object-fit: cover;
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.1);
}

.stall-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.stall-name {
  font-size: 32rpx;
  font-weight: 700;
  color: #1a1a2e;
  letter-spacing: 1rpx;
}

.stall-address {
  font-size: 24rpx;
  color: #888;
  line-height: 1.4;
}

.action-panel-list {
  display: flex;
  flex-direction: column;
  gap: 12rpx;
}

.action-item {
  display: flex;
  align-items: center;
  padding: 28rpx 24rpx;
  background: white;
  border-radius: 24rpx;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.04);
}

.action-item:active {
  transform: scale(0.98);
  background: rgba(102, 126, 234, 0.04);
}

.action-icon-wrapper {
  width: 80rpx;
  height: 80rpx;
  border-radius: 20rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 24rpx;
}

.action-icon-wrapper.contact {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  box-shadow: 0 8rpx 24rpx rgba(102, 126, 234, 0.3);
}

.action-icon-wrapper.navigate {
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  box-shadow: 0 8rpx 24rpx rgba(245, 87, 108, 0.3);
}

.action-icon-wrapper.detail {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  box-shadow: 0 8rpx 24rpx rgba(79, 172, 254, 0.3);
}

.action-icon {
  font-size: 36rpx;
}

.action-text-wrapper {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4rpx;
}

.action-title {
  font-size: 28rpx;
  font-weight: 600;
  color: #1a1a2e;
}

.action-subtitle {
  font-size: 22rpx;
  color: #999;
}

.action-arrow {
  font-size: 40rpx;
  color: #ccc;
  font-weight: 300;
}

.action-panel-cancel {
  margin-top: 20rpx;
  padding: 28rpx;
  background: rgba(0, 0, 0, 0.04);
  border-radius: 24rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
}

.action-panel-cancel:active {
  background: rgba(0, 0, 0, 0.08);
  transform: scale(0.98);
}

.cancel-text {
  font-size: 30rpx;
  font-weight: 600;
  color: #666;
}

.action-panel-fade-enter-active,
.action-panel-fade-leave-active {
  transition: opacity 0.3s ease;
}

.action-panel-fade-enter-from,
.action-panel-fade-leave-to {
  opacity: 0;
}

.action-panel-slide-enter-active,
.action-panel-slide-leave-active {
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.action-panel-slide-enter-from,
.action-panel-slide-leave-to {
  transform: translateY(100%);
}
</style>
