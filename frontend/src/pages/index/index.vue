<template>
  <view class="home-container">
    <!-- 顶部用户信息区域 -->
    <view class="user-header">
      <view class="user-info">
        <image :src="userStore.userInfo?.avatar || '/static/logo.png'" class="avatar"></image>
        <view class="user-details">
        <text class="user-name">{{ userStore.userName }}</text>
      </view>
      </view>
      <view class="header-actions">
        <view class="action-item">
          <text class="action-icon">🏠</text>
          <text class="action-text">收藏</text>
        </view>
        <view class="action-item">
          <text class="action-icon">🔔</text>
          <text class="action-text">通知</text>
        </view>
      </view>
    </view>

    <!-- 搜索栏 -->
    <view class="search-bar">
      <view class="search-input">
        <text class="search-icon">🔍</text>
        <text class="search-placeholder">搜索附近的摊位</text>
      </view>
    </view>

    <!-- 功能入口 -->
    <view class="feature-grid">
      <view class="feature-item" @click="navigateTo('/pages/nearby/nearby')">
        <view class="feature-icon">🗺️</view>
        <text class="feature-text">附近摊位</text>
      </view>
      <view class="feature-item" @click="navigateTo('/pages/favorites/favorites')">
        <view class="feature-icon">❤️</view>
        <text class="feature-text">我的收藏</text>
      </view>
      <view class="feature-item" @click="navigateTo('/pages/publish/publish')">
        <view class="feature-icon">📝</view>
        <text class="feature-text">发布摊位</text>
      </view>
      <view class="feature-item" @click="navigateTo('/pages/settings/settings')">
        <view class="feature-icon">⚙️</view>
        <text class="feature-text">设置</text>
      </view>
    </view>

    <!-- 地图容器 -->
    <map-container :stalls="recommendedStalls" />

    <!-- 推荐摊位 -->
    <view class="recommended-stalls">
      <view class="section-header">
        <text class="section-title">推荐摊位</text>
        <text class="section-more">更多</text>
      </view>
      <view class="stalls-list">
        <view class="stall-item" v-for="stall in recommendedStalls" :key="stall.id">
          <image :src="stall.image" class="stall-image"></image>
          <view class="stall-info">
            <text class="stall-name">{{ stall.name }}</text>
            <text class="stall-description">{{ stall.description }}</text>
            <view class="stall-meta">
              <text class="stall-distance">{{ stall.distance }}</text>
              <text class="stall-rating">{{ stall.rating }}⭐</text>
            </view>
          </view>
        </view>
      </view>
    </view>

    <!-- 自定义底部导航栏 -->
    <custom-tabbar />
  </view>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useUserStore } from '../../stores/user'
import CustomTabbar from '../../components/custom-tabbar.vue'
import MapContainer from '../../components/map-container.vue'

const userStore = useUserStore()

const recommendedStalls = ref([
  {
    id: 1,
    name: '老王烧烤',
    description: '泰安市泰山区御碑楼南街',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=street%20food%20stall%20with%20barbecue&image_size=square',
    distance: '100m',
    rating: 4.8,
    lng: 117.0907,
    lat: 36.1947
  },
  {
    id: 2,
    name: '张记煎饼',
    description: '泰安市泰山区御碑楼南街与泰肥线交叉口',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=crepe%20stall%20on%20street&image_size=square',
    distance: '150m',
    rating: 4.5,
    lng: 117.0910,
    lat: 36.1945
  },
  {
    id: 3,
    name: '李师傅臭豆腐',
    description: '泰安市泰山区御碑楼南街金座广场附近',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stinky%20tofu%20stall&image_size=square',
    distance: '200m',
    rating: 4.3,
    lng: 117.0905,
    lat: 36.1948
  }
])

const navigateTo = (url) => {
  uni.navigateTo({ url })
}

onMounted(() => {
  if (userStore.isLoggedIn) {
    userStore.getProfile().catch(err => {
      console.error('获取用户信息失败:', err)
    })
  }
})
</script>

<style scoped>
.home-container {
  padding-bottom: 120rpx;
  background: linear-gradient(180deg, #f0f2f5 0%, #e8ecf1 100%);
  min-height: 100vh;
}

.user-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #a855f7 100%);
  padding: 40rpx 30rpx 50rpx;
  color: white;
  border-bottom-left-radius: 40rpx;
  border-bottom-right-radius: 40rpx;
  margin-bottom: 20rpx;
  position: relative;
  overflow: hidden;
}

.user-header::before {
  content: '';
  position: absolute;
  top: -30%;
  right: -10%;
  width: 300rpx;
  height: 300rpx;
  background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
  border-radius: 50%;
}

.user-header::after {
  content: '';
  position: absolute;
  bottom: -20%;
  left: -5%;
  width: 200rpx;
  height: 200rpx;
  background: radial-gradient(circle, rgba(255,255,255,0.08) 0%, transparent 70%);
  border-radius: 50%;
}

.user-info {
  display: flex;
  align-items: center;
  margin-bottom: 24rpx;
  position: relative;
  z-index: 1;
}

.avatar {
  width: 110rpx;
  height: 110rpx;
  border-radius: 50%;
  margin-right: 24rpx;
  border: 4rpx solid rgba(255, 255, 255, 0.4);
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.15);
}

.user-details {
  flex: 1;
}

.user-name {
  font-size: 36rpx;
  font-weight: 700;
  margin-bottom: 8rpx;
  display: block;
  letter-spacing: 1rpx;
}

.header-actions {
  display: flex;
  justify-content: flex-start;
  gap: 40rpx;
  margin-top: 24rpx;
  position: relative;
  z-index: 1;
}

.action-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 12rpx 24rpx;
  background: rgba(255, 255, 255, 0.12);
  border-radius: 16rpx;
  backdrop-filter: blur(10px);
  transition: all 0.3s;
}

.action-item:active {
  transform: scale(0.95);
  background: rgba(255, 255, 255, 0.2);
}

.action-icon {
  font-size: 36rpx;
  margin-bottom: 6rpx;
}

.action-text {
  font-size: 22rpx;
  opacity: 0.9;
  font-weight: 500;
}

.search-bar {
  padding: 0 24rpx;
  margin-bottom: 30rpx;
  margin-top: -25rpx;
  position: relative;
  z-index: 2;
}

.search-input {
  background: white;
  border-radius: 20rpx;
  padding: 20rpx 24rpx;
  display: flex;
  align-items: center;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.06),
              0 1rpx 4rpx rgba(0, 0, 0, 0.04);
  transition: all 0.3s;
}

.search-input:active {
  box-shadow: 0 8rpx 30rpx rgba(0, 0, 0, 0.1);
}

.search-icon {
  font-size: 28rpx;
  margin-right: 12rpx;
  color: #999;
}

.search-placeholder {
  font-size: 28rpx;
  color: #bbb;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16rpx;
  padding: 0 24rpx;
  margin-bottom: 36rpx;
}

.feature-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 24rpx 10rpx;
  background: white;
  border-radius: 20rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.04);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.feature-item:active {
  transform: scale(0.95);
  box-shadow: 0 1rpx 6rpx rgba(0, 0, 0, 0.06);
}

.feature-icon {
  font-size: 52rpx;
  margin-bottom: 12rpx;
}

.feature-text {
  font-size: 22rpx;
  color: #555;
  font-weight: 500;
}

.recommended-stalls {
  padding: 0 24rpx;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24rpx;
}

.section-title {
  font-size: 34rpx;
  font-weight: 700;
  color: #1a1a2e;
  letter-spacing: 1rpx;
}

.section-more {
  font-size: 24rpx;
  color: #667eea;
  font-weight: 500;
  padding: 6rpx 16rpx;
  background: rgba(102, 126, 234, 0.08);
  border-radius: 20rpx;
}

.stalls-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.stall-item {
  display: flex;
  background: white;
  border-radius: 20rpx;
  overflow: hidden;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.04);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.stall-item:active {
  transform: scale(0.98);
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.06);
}

.stall-image {
  width: 180rpx;
  height: 180rpx;
  object-fit: cover;
}

.stall-info {
  flex: 1;
  padding: 20rpx 24rpx;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.stall-name {
  font-size: 30rpx;
  font-weight: 700;
  color: #1a1a2e;
  margin-bottom: 8rpx;
}

.stall-description {
  font-size: 24rpx;
  color: #888;
  margin-bottom: 12rpx;
  line-height: 1.5;
}

.stall-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 22rpx;
}

.stall-distance {
  flex: 1;
  color: #aaa;
}

.stall-rating {
  font-weight: 700;
  color: #f59e0b;
  background: rgba(245, 158, 11, 0.08);
  padding: 4rpx 12rpx;
  border-radius: 12rpx;
}
</style>
