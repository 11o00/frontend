<template>
  <view class="nearby-container">
    <view class="page-header">
      <text class="page-title">附近摊位</text>
    </view>
    <view class="search-bar">
      <view class="search-input">
        <text class="search-icon">🔍</text>
        <text class="search-placeholder">搜索附近的摊位</text>
      </view>
    </view>
    <view class="stalls-list">
      <view class="stall-item" v-for="stall in stalls" :key="stall.id">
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
    
    <custom-tabbar />
  </view>
</template>

<script setup>
import { ref } from 'vue'
import CustomTabbar from '../../components/custom-tabbar.vue'

// 模拟摊位数据
const stalls = ref([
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
  },
  {
    id: 3,
    name: '李师傅臭豆腐',
    description: '闻着臭，吃着香',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stinky%20tofu%20stall&image_size=square',
    distance: '1.2km',
    rating: 4.3
  },
  {
    id: 4,
    name: '王婆凉皮',
    description: '清爽可口，夏日必备',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cold%20noodle%20stall&image_size=square',
    distance: '1.5km',
    rating: 4.6
  }
])
</script>

<style scoped>
.nearby-container {
  padding: 20rpx;
  padding-bottom: 100rpx;
  background-color: #F8F8F8;
  min-height: 100vh;
}

.page-header {
  margin-bottom: 20rpx;
}

.page-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.search-bar {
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