<template>
  <view class="favorites-container">
    <view class="page-header">
      <text class="page-title">我的收藏</text>
    </view>
    <view v-if="favorites.length === 0" class="empty-state">
      <text class="empty-icon">❤️</text>
      <text class="empty-text">还没有收藏的摊位</text>
      <text class="empty-subtext">收藏的摊位会显示在这里</text>
    </view>
    <view v-else class="favorites-list">
      <view class="stall-item" v-for="stall in favorites" :key="stall.id">
        <image :src="stall.image" class="stall-image"></image>
        <view class="stall-info">
          <text class="stall-name">{{ stall.name }}</text>
          <text class="stall-description">{{ stall.description }}</text>
          <view class="stall-meta">
            <text class="stall-distance">{{ stall.distance }}</text>
            <text class="stall-rating">{{ stall.rating }}⭐</text>
          </view>
        </view>
        <view class="favorite-button" @click="removeFavorite(stall.id)">
          <text class="favorite-icon">❤️</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref } from 'vue'

// 模拟收藏数据
const favorites = ref([
  {
    id: 1,
    name: '老王烧烤',
    description: '正宗羊肉串，味道一流',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=street%20food%20stall%20with%20barbecue&image_size=square',
    distance: '500m',
    rating: 4.8
  },
  {
    id: 2,
    name: '张记煎饼',
    description: '薄脆可口，营养美味',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=crepe%20stall%20on%20street&image_size=square',
    distance: '800m',
    rating: 4.5
  }
])

const removeFavorite = (id) => {
  const index = favorites.value.findIndex(stall => stall.id === id)
  if (index > -1) {
    favorites.value.splice(index, 1)
    uni.showToast({
      title: '已取消收藏',
      icon: 'success'
    })
  }
}
</script>

<style scoped>
.favorites-container {
  padding: 20rpx;
  padding-bottom: 100rpx;
  min-height: 100vh;
}

.page-header {
  margin-bottom: 30rpx;
}

.page-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 60vh;
  gap: 20rpx;
}

.empty-icon {
  font-size: 80rpx;
  opacity: 0.5;
}

.empty-text {
  font-size: 28rpx;
  color: #666;
}

.empty-subtext {
  font-size: 24rpx;
  color: #999;
}

.favorites-list {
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
  padding: 15rpx;
}

.stall-image {
  width: 120rpx;
  height: 120rpx;
  object-fit: cover;
  border-radius: 10rpx;
  margin-right: 15rpx;
}

.stall-info {
  flex: 1;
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

.favorite-button {
  margin-left: 15rpx;
  display: flex;
  align-items: center;
}

.favorite-icon {
  font-size: 36rpx;
  color: #ff4757;
}
</style>