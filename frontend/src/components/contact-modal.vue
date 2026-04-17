<template>
  <transition name="modal-fade">
    <view v-if="visible" class="contact-modal-overlay" @click="handleClose">
      <transition name="modal-scale">
        <view v-if="visible" class="contact-modal-content" @click.stop>
          <view class="modal-header">
            <view class="header-decoration"></view>
            <view class="header-icon">
              <text>📞</text>
            </view>
            <text class="modal-title">联系商家</text>
            <view class="close-button" @click="handleClose">
              <text class="close-icon">✕</text>
            </view>
          </view>
          
          <view class="modal-body">
            <view class="stall-card">
              <image :src="stall.image" class="stall-image"></image>
              <view class="stall-details">
                <text class="stall-name">{{ stall.name }}</text>
                <text class="stall-address">{{ stall.description }}</text>
              </view>
            </view>
            
            <view class="divider">
              <view class="divider-line"></view>
              <text class="divider-text">拨打联系电话</text>
              <view class="divider-line"></view>
            </view>
            
            <view class="phone-display">
              <text class="phone-icon">📱</text>
              <text class="phone-number">{{ phoneNumber }}</text>
            </view>
          </view>
          
          <view class="modal-footer">
            <view class="cancel-button" @click="handleClose">
              <text class="button-text">取消</text>
            </view>
            <view class="confirm-button" @click="handleConfirm">
              <text class="button-icon">📞</text>
              <text class="button-text">立即拨打</text>
            </view>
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
  },
  phoneNumber: {
    type: String,
    default: '10086'
  }
})

const emit = defineEmits(['close', 'confirm'])

const handleClose = () => {
  emit('close')
}

const handleConfirm = () => {
  emit('confirm')
  emit('close')
}
</script>

<style scoped>
.contact-modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(8px);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40rpx;
}

.contact-modal-content {
  width: 100%;
  max-width: 620rpx;
  background: linear-gradient(180deg, #ffffff 0%, #fafbfc 100%);
  border-radius: 40rpx;
  overflow: hidden;
  box-shadow: 0 40rpx 80rpx rgba(0, 0, 0, 0.25),
              0 0 0 1rpx rgba(255, 255, 255, 0.1);
}

.modal-header {
  position: relative;
  padding: 50rpx 40rpx 40rpx;
  text-align: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  overflow: hidden;
}

.header-decoration {
  position: absolute;
  top: -100rpx;
  right: -100rpx;
  width: 300rpx;
  height: 300rpx;
  background: radial-gradient(circle, rgba(255,255,255,0.2) 0%, transparent 70%);
  border-radius: 50%;
}

.header-decoration::after {
  content: '';
  position: absolute;
  bottom: -150rpx;
  left: -100rpx;
  width: 250rpx;
  height: 250rpx;
  background: radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%);
  border-radius: 50%;
}

.header-icon {
  width: 120rpx;
  height: 120rpx;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 24rpx;
  backdrop-filter: blur(10px);
  border: 3rpx solid rgba(255, 255, 255, 0.3);
}

.header-icon text {
  font-size: 60rpx;
}

.modal-title {
  font-size: 40rpx;
  font-weight: 700;
  color: white;
  letter-spacing: 2rpx;
  text-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.2);
}

.close-button {
  position: absolute;
  top: 24rpx;
  right: 24rpx;
  width: 56rpx;
  height: 56rpx;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
}

.close-button:active {
  transform: scale(0.9);
  background: rgba(255, 255, 255, 0.25);
}

.close-icon {
  font-size: 24rpx;
  color: white;
  font-weight: bold;
}

.modal-body {
  padding: 40rpx;
}

.stall-card {
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, #f8f9ff 0%, #f0f2ff 100%);
  border-radius: 24rpx;
  padding: 24rpx;
  margin-bottom: 32rpx;
  border: 1rpx solid rgba(102, 126, 234, 0.1);
}

.stall-image {
  width: 100rpx;
  height: 100rpx;
  border-radius: 20rpx;
  margin-right: 20rpx;
  object-fit: cover;
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.1);
}

.stall-details {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8rpx;
}

.stall-name {
  font-size: 30rpx;
  font-weight: 700;
  color: #1a1a2e;
}

.stall-address {
  font-size: 24rpx;
  color: #888;
  line-height: 1.4;
}

.divider {
  display: flex;
  align-items: center;
  gap: 20rpx;
  margin-bottom: 32rpx;
}

.divider-line {
  flex: 1;
  height: 1rpx;
  background: linear-gradient(90deg, transparent, rgba(102, 126, 234, 0.2), transparent);
}

.divider-text {
  font-size: 24rpx;
  color: #999;
  white-space: nowrap;
}

.phone-display {
  display: flex;
  align-items: center;
  justify-content: center;
  background: white;
  border-radius: 24rpx;
  padding: 32rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.06);
  border: 2rpx solid rgba(102, 126, 234, 0.1);
}

.phone-icon {
  font-size: 48rpx;
  margin-right: 20rpx;
}

.phone-number {
  font-size: 48rpx;
  font-weight: 700;
  color: #1a1a2e;
  letter-spacing: 4rpx;
  font-family: 'Roboto Mono', monospace;
}

.modal-footer {
  display: flex;
  gap: 20rpx;
  padding: 0 40rpx 40rpx;
}

.cancel-button {
  flex: 1;
  padding: 28rpx;
  background: rgba(0, 0, 0, 0.04);
  border-radius: 24rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
}

.cancel-button:active {
  background: rgba(0, 0, 0, 0.08);
  transform: scale(0.98);
}

.button-text {
  font-size: 30rpx;
  font-weight: 600;
  color: #666;
}

.confirm-button {
  flex: 2;
  padding: 28rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 24rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12rpx;
  box-shadow: 0 12rpx 32rpx rgba(102, 126, 234, 0.4);
  transition: all 0.3s;
}

.confirm-button:active {
  transform: scale(0.98);
  box-shadow: 0 8rpx 24rpx rgba(102, 126, 234, 0.3);
}

.button-icon {
  font-size: 32rpx;
}

.modal-fade-enter-active,
.modal-fade-leave-active {
  transition: opacity 0.3s ease;
}

.modal-fade-enter-from,
.modal-fade-leave-to {
  opacity: 0;
}

.modal-scale-enter-active,
.modal-scale-leave-active {
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.modal-scale-enter-from,
.modal-scale-leave-to {
  opacity: 0;
  transform: scale(0.9);
}
</style>
