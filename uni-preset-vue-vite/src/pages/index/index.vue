<template>
  <view class="home-container">
    <!-- 顶部用户信息区域 -->
    <view class="user-header">
      <view class="user-info">
        <image :src="userStore.userInfo?.avatar || '/static/logo.png'" class="avatar"></image>
        <view class="user-details">
          <text class="user-name">{{ userStore.userInfo?.nickname || '未登录' }}</text>
          <text class="user-phone">{{ userStore.userInfo?.phone || '' }}</text>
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
  padding-bottom: 120rpx; /* 为底部导航栏留出空间 */
  background-color: #F8F8F8;
  min-height: 100vh;
}

/* 顶部用户信息区域 */
.user-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 30rpx 20rpx;
  color: white;
  border-bottom-left-radius: 30rpx;
  border-bottom-right-radius: 30rpx;
  margin-bottom: 20rpx;
}

.user-info {
  display: flex;
  align-items: center;
  margin-bottom: 20rpx;
}

.avatar {
  width: 100rpx;
  height: 100rpx;
  border-radius: 50%;
  margin-right: 20rpx;
  border: 2rpx solid rgba(255, 255, 255, 0.8);
}

.user-details {
  flex: 1;
}

.user-name {
  font-size: 32rpx;
  font-weight: bold;
  margin-bottom: 8rpx;
  display: block;
}

.user-phone {
  font-size: 24rpx;
  opacity: 0.9;
}

.header-actions {
  display: flex;
  justify-content: space-around;
  margin-top: 20rpx;
}

.action-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.action-icon {
  font-size: 36rpx;
  margin-bottom: 8rpx;
}

.action-text {
  font-size: 22rpx;
  opacity: 0.9;
}

/* 搜索栏 */
.search-bar {
  padding: 0 20rpx;
  margin-bottom: 30rpx;
}

.search-input {
  background: #f5f5f5;
  border-radius: 25rpx;
  padding: 15rpx 20rpx;
  display: flex;
  align-items: center;
}

.search-icon {
  font-size: 24rpx;
  margin-right: 10rpx;
  color: #999;
}

.search-placeholder {
  font-size: 26rpx;
  color: #999;
}

/* 功能入口 */
.feature-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20rpx;
  padding: 0 20rpx;
  margin-bottom: 30rpx;
}

.feature-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20rpx 10rpx;
  background: white;
  border-radius: 15rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.feature-icon {
  font-size: 48rpx;
  margin-bottom: 10rpx;
}

.feature-text {
  font-size: 22rpx;
  color: #333;
}

/* 推荐摊位 */
.recommended-stalls {
  padding: 0 20rpx;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
}

.section-title {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
}

.section-more {
  font-size: 24rpx;
  color: #667eea;
}

.stalls-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.stall-item {
  display: flex;
  background: white;
  border-radius: 15rpx;
  overflow: hidden;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.stall-image {
  width: 150rpx;
  height: 150rpx;
  object-fit: cover;
}

.stall-info {
  flex: 1;
  padding: 15rpx;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.stall-name {
  font-size: 26rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 8rpx;
}

.stall-description {
  font-size: 22rpx;
  color: #666;
  margin-bottom: 10rpx;
  line-height: 1.4;
}

.stall-meta {
  display: flex;
  justify-content: space-between;
  font-size: 20rpx;
  color: #999;
}

.stall-distance {
  flex: 1;
}

.stall-rating {
  font-weight: bold;
  color: #ff9500;
}
</style>
