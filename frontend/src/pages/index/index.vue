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
        <view class="action-item" @tap="navigateTo('/pages/favorites/favorites')">
          <text class="action-icon">🏠</text>
          <text class="action-text">收藏</text>
        </view>
        <view class="action-item" @tap="navigateTo('/pages/message/message')">
          <text class="action-icon">🔔</text>
          <text class="action-text">通知</text>
        </view>
      </view>
    </view>

    <!-- 搜索栏 -->
    <view class="search-bar">
      <view class="search-wrapper">
        <view class="search-icon-wrapper">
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
        <view class="section-more">
          <text class="more-text">更多</text>
          <text class="more-arrow">›</text>
        </view>
      </view>
      <view class="stalls-list">
        <view class="stall-item" v-for="stall in recommendedStalls" :key="stall.id" @tap="showStallActions(stall)">
          <image :src="stall.image" class="stall-image"></image>
          <view class="stall-info">
            <text class="stall-name">{{ stall.name }}</text>
            <text class="stall-description">{{ stall.description }}</text>
            <view class="stall-meta">
              <view class="stall-location">
                <text class="location-icon">📍</text>
                <text class="stall-distance">{{ stall.distance }}</text>
              </view>
              <view class="stall-rating-badge">
                <text class="rating-star">⭐</text>
                <text class="rating-value">{{ stall.rating }}</text>
              </view>
            </view>
          </view>
          <view class="stall-action-hint">
            <text class="hint-icon">⋮</text>
          </view>
        </view>
      </view>
    </view>

    <!-- 自定义摊位操作面板 -->
    <stall-action-panel 
      :visible="showActionPanel"
      :stall="currentStall"
      @close="closeActionPanel"
      @action="handleStallAction"
    />

    <!-- 联系商家弹窗 -->
    <contact-modal
      :visible="showContactModal"
      :stall="currentStall"
      :phone-number="currentStall?.phone || ''"
      @close="showContactModal = false"
      @confirm="handleMakeCall"
    />

    <!-- 导航选择面板 -->
    <navigation-selector
      :visible="showNavigationSelector"
      :stall="currentStall"
      @close="showNavigationSelector = false"
      @select="handleMapNavigation"
    />

    <!-- 自定义底部导航栏 -->
    <custom-tabbar />
  </view>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useUserStore } from '../../stores/user'
import CustomTabbar from '../../components/custom-tabbar.vue'
import MapContainer from '../../components/map-container.vue'
import StallActionPanel from '../../components/stall-action-panel.vue'
import ContactModal from '../../components/contact-modal.vue'
import NavigationSelector from '../../components/navigation-selector.vue'

const userStore = useUserStore()

// 当前选中的摊位
const currentStall = ref(null)

// 操作面板显示状态
const showActionPanel = ref(false)

// 联系商家弹窗显示状态
const showContactModal = ref(false)

// 导航选择面板显示状态
const showNavigationSelector = ref(false)

// 搜索关键词
const searchKeyword = ref('')

// 搜索结果
const searchResults = ref([])

// 推荐摊位数据
const recommendedStalls = ref([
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
])

const navigateTo = (url) => {
  if (url === '/pages/favorites/favorites') {
    // 传递推荐摊位数据到收藏页面
    uni.navigateTo({
      url,
      success: (res) => {
        // 发送推荐摊位数据到收藏页面
        res.eventChannel.emit('setRecommendedStalls', {
          stalls: recommendedStalls.value
        })
      }
    })
  } else {
    uni.navigateTo({ url })
  }
}

// 处理搜索输入
const handleSearchInput = (e) => {
  const keyword = e.detail.value || searchKeyword.value
  if (!keyword.trim()) {
    searchResults.value = []
    return
  }
  // 实时搜索：过滤摊位数据
  searchResults.value = recommendedStalls.value.filter(stall => 
    stall.name.includes(keyword) || stall.description.includes(keyword)
  )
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
  
  // 执行搜索
  const keyword = searchKeyword.value.trim()
  searchResults.value = recommendedStalls.value.filter(stall => 
    stall.name.includes(keyword) || stall.description.includes(keyword)
  )
  
  if (searchResults.value.length === 0) {
    uni.showToast({
      title: '未找到相关摊位',
      icon: 'none'
    })
  }
}

// 显示摊位操作菜单
const showStallActions = (stall) => {
  currentStall.value = stall
  showActionPanel.value = true
}

// 关闭操作面板
const closeActionPanel = () => {
  showActionPanel.value = false
}

// 处理摊位操作
const handleStallAction = (type) => {
  const stall = currentStall.value
  if (!stall) return
  
  switch (type) {
    case 'contact':
      showContactModal.value = true
      break
    case 'navigate':
      showNavigationSelector.value = true
      break
    case 'detail':
      navigateTo(`/pages/stall-detail/stall-detail?id=${stall.id}`)
      break
  }
}

// 拨打电话
const handleMakeCall = () => {
  const phoneNumber = currentStall.value?.phone
  if (!phoneNumber) {
    uni.showToast({
      title: '暂无联系电话',
      icon: 'none'
    })
    return
  }
  uni.makePhoneCall({
    phoneNumber,
    fail: () => {
      uni.showToast({
        title: '拨打电话失败',
        icon: 'none'
      })
    }
  })
}

// 处理地图导航选择
const handleMapNavigation = (mapType) => {
  const stall = currentStall.value
  if (!stall) return
  
  const { lng, lat, name, description } = stall
  const destination = description || name
  let url = ''
  
  if (mapType === 'amap') {
    const amapKey = '625e996036d9c96743f140f78b17599b'
    url = `https://uri.amap.com/navigation?key=${amapKey}&from=&to=${lng},${lat},${encodeURIComponent(destination)}&mode=driving&src=mypage`
  } else {
    url = `http://api.map.baidu.com/direction?origin=我的位置&destination=latlng:${lat},${lng}|name:${encodeURIComponent(name)}&mode=driving&output=html&src=webapp.baidu.openAPIdemo`
  }
  
  window.location.href = url
}

// 清除搜索
const clearSearch = () => {
  searchKeyword.value = ''
  searchResults.value = []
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
  background: linear-gradient(180deg, #f8f9ff 0%, #f0f2f5 100%);
  min-height: 100vh;
}

.user-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #a855f7 100%);
  padding: 50rpx 30rpx 60rpx;
  color: white;
  border-bottom-left-radius: 48rpx;
  border-bottom-right-radius: 48rpx;
  margin-bottom: 24rpx;
  position: relative;
  overflow: hidden;
}

.user-header::before {
  content: '';
  position: absolute;
  top: -40%;
  right: -15%;
  width: 350rpx;
  height: 350rpx;
  background: radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%);
  border-radius: 50%;
}

.user-header::after {
  content: '';
  position: absolute;
  bottom: -25%;
  left: -10%;
  width: 250rpx;
  height: 250rpx;
  background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%);
  border-radius: 50%;
}

.user-info {
  display: flex;
  align-items: center;
  margin-bottom: 28rpx;
  position: relative;
  z-index: 1;
}

.avatar {
  width: 120rpx;
  height: 120rpx;
  border-radius: 50%;
  margin-right: 28rpx;
  border: 5rpx solid rgba(255, 255, 255, 0.5);
  box-shadow: 0 12rpx 32rpx rgba(0, 0, 0, 0.2);
}

.user-details {
  flex: 1;
}

.user-name {
  font-size: 40rpx;
  font-weight: 700;
  margin-bottom: 8rpx;
  display: block;
  letter-spacing: 2rpx;
}

.header-actions {
  display: flex;
  justify-content: flex-start;
  gap: 24rpx;
  position: relative;
  z-index: 1;
}

.action-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 16rpx 28rpx;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 20rpx;
  backdrop-filter: blur(12px);
  transition: all 0.3s;
}

.action-item:active {
  transform: scale(0.95);
  background: rgba(255, 255, 255, 0.25);
}

.action-icon {
  font-size: 40rpx;
  margin-bottom: 6rpx;
}

.action-text {
  font-size: 22rpx;
  opacity: 0.95;
  font-weight: 500;
}

.search-bar {
  padding: 0 30rpx;
  margin-bottom: 32rpx;
  margin-top: -30rpx;
  position: relative;
  z-index: 2;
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
}

.search-icon {
  font-size: 26rpx;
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

.feature-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20rpx;
  padding: 0 30rpx;
  margin-bottom: 40rpx;
}

.feature-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 28rpx 12rpx;
  background: white;
  border-radius: 24rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.feature-item:active {
  transform: scale(0.95);
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.08);
}

.feature-icon {
  font-size: 56rpx;
  margin-bottom: 14rpx;
}

.feature-text {
  font-size: 24rpx;
  color: #555;
  font-weight: 500;
}

.recommended-stalls {
  padding: 0 30rpx;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 28rpx;
}

.section-title {
  font-size: 36rpx;
  font-weight: 700;
  color: #1a1a2e;
  letter-spacing: 1rpx;
}

.section-more {
  display: flex;
  align-items: center;
  padding: 8rpx 20rpx;
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
  border-radius: 24rpx;
}

.more-text {
  font-size: 24rpx;
  color: #667eea;
  font-weight: 500;
}

.more-arrow {
  font-size: 28rpx;
  color: #667eea;
  margin-left: 4rpx;
}

.stalls-list {
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}

.stall-item {
  display: flex;
  background: white;
  border-radius: 28rpx;
  overflow: hidden;
  box-shadow: 0 6rpx 24rpx rgba(0, 0, 0, 0.06);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.stall-item:active {
  transform: scale(0.99);
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.08);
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
  letter-spacing: 1rpx;
}

.stall-description {
  font-size: 24rpx;
  color: #888;
  margin-bottom: 16rpx;
  line-height: 1.5;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.stall-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.stall-location {
  display: flex;
  align-items: center;
}

.location-icon {
  font-size: 22rpx;
  margin-right: 6rpx;
}

.stall-distance {
  font-size: 22rpx;
  color: #999;
  font-weight: 500;
}

.stall-rating-badge {
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, rgba(245, 158, 11, 0.12) 0%, rgba(245, 158, 11, 0.08) 100%);
  padding: 6rpx 14rpx;
  border-radius: 14rpx;
}

.rating-star {
  font-size: 20rpx;
  margin-right: 4rpx;
}

.rating-value {
  font-size: 22rpx;
  font-weight: 700;
  color: #f59e0b;
}

.stall-action-hint {
  display: flex;
  align-items: center;
  padding: 0 20rpx;
  color: #ddd;
}

.hint-icon {
  font-size: 36rpx;
  font-weight: bold;
}
</style>
