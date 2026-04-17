<template>
  <view class="favorites-container">
    <!-- 顶部导航栏 -->
    <view class="nav-bar">
      <view class="nav-left" @tap="navigateBack">
        <text class="nav-icon">←</text>
      </view>
      <text class="nav-title">我的收藏</text>
      <view class="nav-right">
        <text class="nav-text">{{ filteredFavorites.length }}</text>
      </view>
    </view>
    
    <!-- 搜索栏 -->
    <view class="search-bar">
      <view class="search-wrapper">
        <view class="search-icon">🔍</view>
        <input 
          class="search-input" 
          type="text" 
          v-model="searchKeyword"
          placeholder="搜索收藏的摊位"
          placeholder-class="search-placeholder"
          @confirm="handleSearch"
          @input="handleSearchInput"
        />
        <view v-if="searchKeyword" class="search-clear" @tap="clearSearch">
          <text class="clear-icon">✕</text>
        </view>
      </view>
    </view>
    
    <!-- 收藏列表 -->
    <view class="content-wrapper">
      <view v-if="filteredFavorites.length === 0" class="empty-state">
        <view class="empty-icon">❤️</view>
        <text class="empty-title">{{ searchKeyword ? '未找到相关摊位' : '还没有收藏的摊位' }}</text>
        <text class="empty-subtitle">{{ searchKeyword ? '尝试其他关键词' : '收藏的摊位会显示在这里' }}</text>
        <button v-if="!searchKeyword" class="empty-button" @tap="navigateToHome">
          去发现美食
        </button>
      </view>
      
      <view v-else class="favorites-list">
        <view 
          class="stall-card" 
          v-for="(stall, index) in filteredFavorites" 
          :key="stall.id"
          :style="{ animationDelay: `${index * 0.1}s` }"
          @tap="navigateToStallDetail(stall.id)"
        >
          <div class="card-image-container">
            <image :src="stall.image" class="card-image"></image>
            <div class="rating-badge">
              <span class="rating-value">{{ stall.rating }}</span>
              <span class="rating-star">⭐</span>
            </div>
          </div>
          
          <div class="card-content">
            <div class="card-header">
              <h3 class="stall-name">{{ stall.name }}</h3>
              <button class="favorite-button" @tap.stop="removeFavorite(stall.id)">
                <span class="favorite-icon">❤️</span>
              </button>
            </div>
            
            <p class="stall-description">{{ stall.description }}</p>
            
            <div class="card-footer">
              <div class="stall-meta">
                <span class="distance-icon">📍</span>
                <span class="stall-distance">{{ stall.distance }}</span>
              </div>
              <span class="stall-phone">{{ stall.phone }}</span>
            </div>
          </div>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'

// 收藏数据
const favorites = ref([])

// 搜索关键词
const searchKeyword = ref('')

// 推荐摊位数据
const recommendedStalls = [
  {
    id: 1,
    name: '老王烧烤',
    description: '泰安市泰山区御碑楼南街',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=street%20food%20stall%20with%20barbecue&image_size=square',
    distance: '100m',
    rating: 4.8,
    phone: '13812345678',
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
    phone: '13923456789',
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
    phone: '13734567890',
    lng: 117.0905,
    lat: 36.1948
  }
]

// 过滤后的收藏数据
const filteredFavorites = computed(() => {
  if (!searchKeyword.value.trim()) {
    return favorites.value
  }
  const keyword = searchKeyword.value.toLowerCase().trim()
  return favorites.value.filter(stall => 
    stall.name.toLowerCase().includes(keyword) || 
    stall.description.toLowerCase().includes(keyword)
  )
})

// 加载收藏数据
const loadFavorites = () => {
  const storedFavorites = uni.getStorageSync('favorites') || []
  favorites.value = storedFavorites
  
  // 添加推荐摊位到收藏
  recommendedStalls.forEach(stall => {
    const isExist = favorites.value.some(item => item.id === stall.id)
    if (!isExist) {
      favorites.value.push(stall)
    }
  })
  
  // 更新本地存储
  uni.setStorageSync('favorites', favorites.value)
}

// 移除收藏
const removeFavorite = (id) => {
  uni.showModal({
    title: '取消收藏',
    content: '确定要取消收藏这个摊位吗？',
    success: (res) => {
      if (res.confirm) {
        const index = favorites.value.findIndex(stall => stall.id === id)
        if (index > -1) {
          favorites.value.splice(index, 1)
          // 更新本地存储
          uni.setStorageSync('favorites', favorites.value)
          uni.showToast({
            title: '已取消收藏',
            icon: 'success'
          })
        }
      }
    }
  })
}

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
  
  const results = filteredFavorites.value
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

// 返回上一页
const navigateBack = () => {
  uni.navigateBack()
}

// 跳转到首页
const navigateToHome = () => {
  uni.navigateTo({ url: '/pages/index/index' })
}

// 跳转到摊位详情
const navigateToStallDetail = (id) => {
  uni.navigateTo({ url: `/pages/stall-detail/stall-detail?id=${id}` })
}

// 页面加载时加载收藏数据
onMounted(() => {
  loadFavorites()
})
</script>

<style>
/* 全局页面背景 */
page {
  background: #f5f7fa !important;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
}
</style>

<style scoped>
/* 全局样式变量 */
:root {
  --primary-color: #1a73e8;
  --primary-hover: #174ea6;
  --secondary-color: #f8f9fa;
  --text-primary: #202124;
  --text-secondary: #5f6368;
  --text-tertiary: #9aa0a6;
  --border-color: #dadce0;
  --card-shadow: 0 2px 10px rgba(0, 0, 0, 0.08);
  --card-hover-shadow: 0 4px 16px rgba(0, 0, 0, 0.12);
  --background: #f5f7fa;
  --success-color: #34a853;
  --warning-color: #fbbc05;
  --error-color: #ea4335;
}

.favorites-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  position: relative;
  overflow: hidden;
}

/* 背景装饰 */
.favorites-container::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
  animation: float 20s infinite linear;
}

@keyframes float {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

/* 导航栏 */
.nav-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20rpx 24rpx;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20rpx);
  -webkit-backdrop-filter: blur(20rpx);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1rpx solid rgba(255, 255, 255, 0.2);
}

.nav-left, .nav-right {
  width: 80rpx;
  display: flex;
  align-items: center;
}

.nav-left {
  justify-content: flex-start;
}

.nav-right {
  justify-content: flex-end;
}

.nav-icon {
  font-size: 36rpx;
  color: white;
  font-weight: 300;
  text-shadow: 0 1rpx 2rpx rgba(0, 0, 0, 0.2);
}

.nav-title {
  font-size: 32rpx;
  font-weight: 600;
  color: white;
  flex: 1;
  text-align: center;
  text-shadow: 0 1rpx 2rpx rgba(0, 0, 0, 0.2);
}

.nav-text {
  font-size: 28rpx;
  color: rgba(255, 255, 255, 0.8);
  font-weight: 500;
  text-shadow: 0 1rpx 2rpx rgba(0, 0, 0, 0.2);
}

/* 搜索栏 */
.search-bar {
  padding: 16rpx 24rpx;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20rpx);
  -webkit-backdrop-filter: blur(20rpx);
  border-bottom: 1rpx solid rgba(255, 255, 255, 0.2);
}

.search-wrapper {
  display: flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10rpx);
  -webkit-backdrop-filter: blur(10rpx);
  border-radius: 12rpx;
  padding: 12rpx 16rpx;
  transition: all 0.3s ease;
  border: 1rpx solid rgba(255, 255, 255, 0.3);
}

.search-wrapper:focus-within {
  background: rgba(255, 255, 255, 0.3);
  box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.3);
}

.search-icon {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.8);
  margin-right: 12rpx;
}

.search-input {
  flex: 1;
  font-size: 28rpx;
  color: white;
  background: transparent;
  border: none;
  outline: none;
}

.search-placeholder {
  color: rgba(255, 255, 255, 0.6);
  font-size: 28rpx;
}

.search-clear {
  width: 40rpx;
  height: 40rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  margin-left: 8rpx;
  transition: all 0.2s ease;
}

.search-clear:active {
  background: rgba(255, 255, 255, 0.3);
}

.clear-icon {
  font-size: 18rpx;
  color: rgba(255, 255, 255, 0.8);
}

/* 内容容器 */
.content-wrapper {
  padding: 24rpx;
  min-height: calc(100vh - 200rpx);
}

/* 空状态 */
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80rpx 0;
  text-align: center;
  position: relative;
  z-index: 1;
}

.empty-icon {
  font-size: 120rpx;
  margin-bottom: 32rpx;
  opacity: 0.8;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

.empty-title {
  font-size: 32rpx;
  font-weight: 600;
  color: white;
  margin-bottom: 16rpx;
  text-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.2);
}

.empty-subtitle {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 40rpx;
  max-width: 80%;
  line-height: 1.5;
  text-shadow: 0 1rpx 2rpx rgba(0, 0, 0, 0.2);
}

.empty-button {
  padding: 16rpx 48rpx;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10rpx);
  -webkit-backdrop-filter: blur(10rpx);
  color: white;
  border: 1rpx solid rgba(255, 255, 255, 0.3);
  border-radius: 8rpx;
  font-size: 28rpx;
  font-weight: 500;
  transition: all 0.3s ease;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);
}

.empty-button:active {
  background: rgba(255, 255, 255, 0.3);
  transform: scale(0.98);
}

/* 收藏列表 */
.favorites-list {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
  position: relative;
  z-index: 1;
}

/* 摊位卡片 */
.stall-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20rpx);
  -webkit-backdrop-filter: blur(20rpx);
  border-radius: 16rpx;
  overflow: hidden;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  opacity: 0;
  transform: translateY(20rpx);
  animation: slideIn 0.5s ease-out forwards;
  cursor: pointer;
  border: 1rpx solid rgba(255, 255, 255, 0.2);
}

@keyframes slideIn {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.stall-card:hover {
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.15);
  transform: translateY(-2rpx);
  background: rgba(255, 255, 255, 0.15);
}

.stall-card:active {
  transform: scale(0.98);
}

.card-image-container {
  position: relative;
  height: 240rpx;
  overflow: hidden;
}

.card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.stall-card:hover .card-image {
  transform: scale(1.05);
}

.rating-badge {
  position: absolute;
  top: 16rpx;
  right: 16rpx;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10rpx);
  -webkit-backdrop-filter: blur(10rpx);
  color: white;
  padding: 8rpx 16rpx;
  border-radius: 20rpx;
  display: flex;
  align-items: center;
  font-size: 20rpx;
  font-weight: 600;
  border: 1rpx solid rgba(255, 255, 255, 0.3);
}

.rating-value {
  margin-right: 4rpx;
}

.card-content {
  padding: 20rpx;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12rpx;
}

.stall-name {
  font-size: 32rpx;
  font-weight: 600;
  color: white;
  margin: 0;
  flex: 1;
  margin-right: 16rpx;
  line-height: 1.3;
  text-shadow: 0 1rpx 2rpx rgba(0, 0, 0, 0.2);
}

.favorite-button {
  width: 56rpx;
  height: 56rpx;
  border: none;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10rpx);
  -webkit-backdrop-filter: blur(10rpx);
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: all 0.2s ease;
  padding: 0;
  border: 1rpx solid rgba(255, 255, 255, 0.3);
}

.favorite-button:active {
  background: rgba(255, 255, 255, 0.3);
}

.favorite-icon {
  font-size: 32rpx;
  color: rgba(255, 255, 255, 0.8);
}

.stall-description {
  font-size: 24rpx;
  color: rgba(255, 255, 255, 0.8);
  margin: 0 0 16rpx 0;
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  text-shadow: 0 1rpx 1rpx rgba(0, 0, 0, 0.1);
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.stall-meta {
  display: flex;
  align-items: center;
  gap: 8rpx;
}

.distance-icon {
  font-size: 20rpx;
  color: rgba(255, 255, 255, 0.7);
}

.stall-distance {
  font-size: 22rpx;
  color: rgba(255, 255, 255, 0.8);
  font-weight: 500;
}

.stall-phone {
  font-size: 22rpx;
  color: rgba(255, 255, 255, 0.8);
  font-weight: 500;
}

/* 响应式设计 */
@media (max-width: 750rpx) {
  .card-image-container {
    height: 200rpx;
  }
  
  .stall-name {
    font-size: 28rpx;
  }
  
  .stall-description {
    font-size: 22rpx;
  }
  
  .content-wrapper {
    padding: 16rpx;
  }
  
  .nav-bar {
    padding: 16rpx 20rpx;
  }
  
  .search-bar {
    padding: 12rpx 16rpx;
  }
}

/* 深色模式支持 */
@media (prefers-color-scheme: dark) {
  :root {
    --primary-color: #8ab4f8;
    --primary-hover: #aecbfa;
    --secondary-color: #303134;
    --text-primary: #e8eaed;
    --text-secondary: #9aa0a6;
    --text-tertiary: #5f6368;
    --border-color: #5f6368;
    --card-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
    --card-hover-shadow: 0 4px 16px rgba(0, 0, 0, 0.4);
    --background: #202124;
  }
  
  .search-wrapper {
    background: var(--secondary-color);
  }
  
  .search-wrapper:focus-within {
    background: #3c4043;
  }
  
  .nav-bar,
  .search-bar,
  .stall-card {
    background: #2d2d2d;
  }
  
  .empty-button {
    background: var(--primary-color);
  }
  
  .empty-button:active {
    background: var(--primary-hover);
  }
}
</style>