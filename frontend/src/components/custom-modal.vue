<template>
  <transition name="modal-fade">
    <view v-if="visible" class="custom-modal" @click="handleMaskClick">
      <transition name="modal-scale">
        <view v-if="visible" class="modal-content" @click.stop>
          <view class="modal-header">
            <text class="modal-title">{{ title }}</text>
            <view class="modal-close" @click="handleClose">
              <text class="close-icon">×</text>
            </view>
          </view>
          
          <view class="modal-body">
            <slot></slot>
          </view>
          
          <view class="modal-footer">
            <view 
              v-if="showCancel" 
              class="footer-button cancel-button"
              @click="handleCancel"
            >
              {{ cancelText }}
            </view>
            <view 
              class="footer-button confirm-button"
              @click="handleConfirm"
            >
              {{ confirmText }}
            </view>
          </view>
        </view>
      </transition>
    </view>
  </transition>
</template>

<script setup>
import { ref, defineProps, defineEmits } from 'vue'

const props = defineProps({
  visible: {
    type: Boolean,
    default: false
  },
  title: {
    type: String,
    default: '提示'
  },
  confirmText: {
    type: String,
    default: '确定'
  },
  cancelText: {
    type: String,
    default: '取消'
  },
  showCancel: {
    type: Boolean,
    default: true
  }
})

const emit = defineEmits(['confirm', 'cancel', 'close'])

const handleConfirm = () => {
  emit('confirm')
}

const handleCancel = () => {
  emit('cancel')
}

const handleClose = () => {
  emit('close')
}

const handleMaskClick = () => {
  emit('close')
}
</script>

<style scoped>
.custom-modal {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(8px);
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40rpx;
}

.modal-content {
  width: 100%;
  max-width: 600rpx;
  background: linear-gradient(135deg, #ffffff 0%, #f8f9ff 100%);
  border-radius: 24rpx;
  box-shadow: 0 20rpx 60rpx rgba(0, 0, 0, 0.15);
  overflow: hidden;
  border: 1rpx solid rgba(0, 0, 0, 0.05);
}

.modal-header {
  padding: 32rpx 32rpx 24rpx;
  border-bottom: 1rpx solid rgba(0, 0, 0, 0.05);
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.modal-title {
  font-size: 34rpx;
  font-weight: 600;
  color: #1a1a1a;
}

.modal-close {
  width: 48rpx;
  height: 48rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.3s;
}

.modal-close:active {
  background: rgba(0, 0, 0, 0.05);
}

.close-icon {
  font-size: 32rpx;
  color: #999;
  font-weight: 300;
}

.modal-body {
  padding: 32rpx;
  min-height: 120rpx;
}

.modal-footer {
  display: flex;
  border-top: 1rpx solid rgba(0, 0, 0, 0.05);
}

.footer-button {
  flex: 1;
  padding: 32rpx;
  text-align: center;
  font-size: 32rpx;
  font-weight: 500;
  transition: all 0.3s;
}

.footer-button:active {
  background: rgba(0, 0, 0, 0.03);
}

.cancel-button {
  color: #666;
  border-right: 1rpx solid rgba(0, 0, 0, 0.05);
}

.confirm-button {
  color: #007aff;
  background: linear-gradient(135deg, rgba(0, 122, 255, 0.05) 0%, rgba(0, 122, 255, 0.02) 100%);
}

/* 动画 */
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
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.modal-scale-enter-from,
.modal-scale-leave-to {
  transform: scale(0.95);
  opacity: 0;
}
</style>
