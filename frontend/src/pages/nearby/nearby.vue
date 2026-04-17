<template>
  <view class="nearby-container">
    <view class="page-header">
      <text class="page-title">附近摊位</text>
    </view>
    <view class="search-bar">
      <view class="search-wrapper">
        <view class="search-icon-wrapper" @tap="handleSearch">
          <text class="search-icon">🔍</text>
        </view>
        <input 
          class="search-input" 
          type="text" 
          v-model="searchKeyword"
          placeholder="搜索附近的摊位"
          placeholder-class="search-placeholder"
          @confirm="handleSearch"
          @input="handleSearchInput"
        />
        <view v-if="searchKeyword" class="search-clear" @tap="clearSearch">
          <text class="clear-icon">✕</text>
        </view>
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
import { ref, computed } from 'vue'
import CustomTabbar from '../../components/custom-tabbar.vue'

// 搜索关键词
const searchKeyword = ref('')

// 模拟摊位数据
const allStalls = ref([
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

// 过滤后的摊位数据
const stalls = computed(() => {
  if (!searchKeyword.value.trim()) {
    return allStalls.value
  }
  const keyword = searchKeyword.value.toLowerCase().trim()
  return allStalls.value.filter(stall => 
    stall.name.toLowerCase().includes(keyword) || 
    stall.description.toLowerCase().includes(keyword)
  )
})

// 处理搜索输入
const handleSearchInput = (e) => {
  const keyword = e.detail.value || searchKeyword.value
  searchKeyword.value = keyword
}

// 处理搜索确认
const handleSearch = () => {
  if (!searchKeyword.value.trim()) {
    uni.showToast({
      title: '请输入搜索关键词',
      icon: 'none'
    })
    return
  }
  
  const results = stalls.value
  if (results.length === 0) {
    uni.showToast({
      title: '未找到相关摊位',
      icon: 'none'
    })
  }
}

// 清除搜索
const clearSearch = () => {
  searchKeyword.value = ''
}
</script>

<style scoped>
.nearby-container {
  padding: 24rpx;
  padding-bottom: 120rpx;
  background: linear-gradient(180deg, #f0f2f5 0%, #e8ecf1 100%);
  min-height: 100vh;
}

.page-header {
  margin-bottom: 24rpx;
  padding: 10rpx 0;
}

.page-title {
  font-size: 40rpx;
  font-weight: 800;
  color: #1a1a2e;
  letter-spacing: 2rpx;
}

.search-bar {
  margin-bottom: 36rpx;
}

.search-wrapper {
  background: white;
  border-radius: 24rpx;
  padding: 16rpx 20rpx;
  display: flex;
  align-items: center;
  box-shadow: 0 8rpx 32rpx rgba(102, 126, 234, 0.15),
              0 2rpx 8rpx rgba(0, 0, 0, 0.05);
  position: relative;
}

.search-icon-wrapper {
  width: 56rpx;
  height: 56rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 16rpx;
  cursor: pointer;
  user-select: none;
}

.search-icon {
  font-size: 26rpx;
  color: white;
}

.search-input {
  flex: 1;
  height: 56rpx;
  font-size: 28rpx;
  color: #1a1a2e;
}

.search-placeholder {
  font-size: 28rpx;
  color: #bbb;
}

.search-clear {
  width: 44rpx;
  height: 44rpx;
  background: rgba(0, 0, 0, 0.06);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.clear-icon {
  font-size: 20rpx;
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
  border-radius: 24rpx;
  overflow: hidden;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.04);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.stall-item:active {
  transform: scale(0.98);
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.06);
}

.stall-image {
  width: 200rpx;
  height: 200rpx;
  object-fit: cover;
}

.stall-info {
  flex: 1;
  padding: 24rpx;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.stall-name {
  font-size: 32rpx;
  font-weight: 700;
  color: #1a1a2e;
  margin-bottom: 10rpx;
}

.stall-description {
  font-size: 24rpx;
  color: #888;
  margin-bottom: 16rpx;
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
  padding: 6rpx 16rpx;
  border-radius: 12rpx;
}
</style>