<template>
  <transition name="nav-panel-fade">
    <view v-if="visible" class="nav-panel-overlay" @click="handleClose">
      <transition name="nav-panel-slide">
        <view v-if="visible" class="nav-panel-content" @click.stop>
          <view class="nav-panel-header">
            <view class="header-decoration"></view>
            <text class="nav-panel-title">选择导航方式</text>
            <view class="close-button" @click="handleClose">
              <text class="close-icon">✕</text>
            </view>
          </view>
          
          <view class="nav-panel-body">
            <view class="destination-info">
              <view class="destination-icon">
                <text>📍</text>
              </view>
              <view class="destination-details">
                <text class="destination-name">{{ stall.name }}</text>
                <text class="destination-address">{{ stall.description }}</text>
              </view>
            </view>
            
            <view class="map-options">
              <view class="map-option amap" @click="handleMapSelect('amap')">
                <view class="map-icon-wrapper">
                  <text class="map-icon">🗺️</text>
                </view>
                <view class="map-info">
                  <text class="map-name">高德地图</text>
                  <text class="map-desc">推荐 · 路线精准</text>
                </view>
                <view class="map-recommend">
                  <text class="recommend-badge">推荐</text>
                </view>
              </view>
              
              <view class="map-option bmap" @click="handleMapSelect('bmap')">
                <view class="map-icon-wrapper">
                  <text class="map-icon">🧭</text>
                </view>
                <view class="map-info">
                  <text class="map-name">百度地图</text>
                  <text class="map-desc">备选方案</text>
                </view>
              </view>
            </view>
            
            <view class="coords-info">
              <text class="coords-label">坐标信息</text>
              <view class="coords-row">
                <view class="coord-item">
                  <text class="coord-label">经度</text>
                  <text class="coord-value">{{ stall.lng }}</text>
                </view>
                <view class="coord-divider"></view>
                <view class="coord-item">
                  <text class="coord-label">纬度</text>
                  <text class="coord-value">{{ stall.lat }}</text>
                </view>
              </view>
            </view>
          </view>
          
          <view class="nav-panel-footer">
            <view class="cancel-button" @click="handleClose">
              <text class="cancel-text">取消</text>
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
  }
})

const emit = defineEmits(['close', 'select'])

const handleClose = () => {
  emit('close')
}

const handleMapSelect = (mapType) => {
  emit('select', mapType)
  emit('close')
}
</script>

<style scoped>
.nav-panel-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(6px);
  z-index: 9999;
  display: flex;
  align-items: flex-end;
  justify-content: center;
}

.nav-panel-content {
  width: 100%;
  max-width: 750rpx;
  background: linear-gradient(180deg, #ffffff 0%, #fafbfc 100%);
  border-radius: 48rpx 48rpx 0 0;
  overflow: hidden;
  padding-bottom: env(safe-area-inset-bottom);
}

.nav-panel-header {
  position: relative;
  padding: 40rpx 30rpx 30rpx;
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  text-align: center;
}

.header-decoration {
  position: absolute;
  top: -80rpx;
  left: 50%;
  transform: translateX(-50%);
  width: 400rpx;
  height: 200rpx;
  background: radial-gradient(ellipse, rgba(255,255,255,0.3) 0%, transparent 70%);
  border-radius: 50%;
}

.nav-panel-title {
  font-size: 36rpx;
  font-weight: 700;
  color: white;
  letter-spacing: 2rpx;
  text-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.2);
}

.close-button {
  position: absolute;
  top: 30rpx;
  right: 30rpx;
  width: 56rpx;
  height: 56rpx;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
}

.close-button:active {
  transform: scale(0.9);
  background: rgba(255, 255, 255, 0.3);
}

.close-icon {
  font-size: 24rpx;
  color: white;
  font-weight: bold;
}

.nav-panel-body {
  padding: 30rpx;
}

.destination-info {
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, #fff5f6 0%, #fff0f3 100%);
  border-radius: 24rpx;
  padding: 24rpx;
  margin-bottom: 30rpx;
  border: 1rpx solid rgba(245, 87, 108, 0.1);
}

.destination-icon {
  width: 80rpx;
  height: 80rpx;
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  border-radius: 20rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20rpx;
  box-shadow: 0 8rpx 24rpx rgba(245, 87, 108, 0.3);
}

.destination-icon text {
  font-size: 40rpx;
}

.destination-details {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6rpx;
}

.destination-name {
  font-size: 30rpx;
  font-weight: 700;
  color: #1a1a2e;
}

.destination-address {
  font-size: 24rpx;
  color: #888;
  line-height: 1.4;
}

.map-options {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
  margin-bottom: 24rpx;
}

.map-option {
  display: flex;
  align-items: center;
  background: white;
  border-radius: 24rpx;
  padding: 28rpx 24rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.06);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border: 2rpx solid transparent;
}

.map-option:active {
  transform: scale(0.98);
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.08);
}

.map-option.amap {
  border-color: rgba(102, 126, 234, 0.2);
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.04) 0%, rgba(102, 126, 234, 0.02) 100%);
}

.map-option.bmap {
  border-color: rgba(0, 0, 0, 0.06);
}

.map-icon-wrapper {
  width: 88rpx;
  height: 88rpx;
  border-radius: 22rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 20rpx;
}

.amap .map-icon-wrapper {
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  box-shadow: 0 8rpx 24rpx rgba(79, 172, 254, 0.3);
}

.bmap .map-icon-wrapper {
  background: linear-gradient(135deg, #fa709a 0%, #fee140 100%);
  box-shadow: 0 8rpx 24rpx rgba(250, 112, 154, 0.3);
}

.map-icon {
  font-size: 44rpx;
}

.map-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4rpx;
}

.map-name {
  font-size: 30rpx;
  font-weight: 700;
  color: #1a1a2e;
}

.map-desc {
  font-size: 24rpx;
  color: #999;
}

.map-recommend {
  display: flex;
  align-items: center;
}

.recommend-badge {
  font-size: 20rpx;
  font-weight: 600;
  color: white;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 6rpx 16rpx;
  border-radius: 12rpx;
}

.coords-info {
  background: rgba(0, 0, 0, 0.02);
  border-radius: 20rpx;
  padding: 20rpx 24rpx;
  border: 1rpx solid rgba(0, 0, 0, 0.04);
}

.coords-label {
  font-size: 22rpx;
  color: #999;
  margin-bottom: 12rpx;
  display: block;
}

.coords-row {
  display: flex;
  align-items: center;
}

.coord-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4rpx;
}

.coord-label {
  font-size: 22rpx;
  color: #999;
}

.coord-value {
  font-size: 26rpx;
  font-weight: 600;
  color: #1a1a2e;
  font-family: 'Roboto Mono', monospace;
}

.coord-divider {
  width: 1rpx;
  height: 60rpx;
  background: rgba(0, 0, 0, 0.06);
  margin: 0 20rpx;
}

.nav-panel-footer {
  padding: 20rpx 30rpx 30rpx;
}

.cancel-button {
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

.cancel-text {
  font-size: 30rpx;
  font-weight: 600;
  color: #666;
}

.nav-panel-fade-enter-active,
.nav-panel-fade-leave-active {
  transition: opacity 0.3s ease;
}

.nav-panel-fade-enter-from,
.nav-panel-fade-leave-to {
  opacity: 0;
}

.nav-panel-slide-enter-active,
.nav-panel-slide-leave-active {
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.nav-panel-slide-enter-from,
.nav-panel-slide-leave-to {
  transform: translateY(100%);
}
</style>
