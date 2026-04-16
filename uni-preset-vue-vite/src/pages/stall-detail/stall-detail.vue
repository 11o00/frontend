<template>
  <view class="stall-detail-container">
    <!-- 顶部导航栏 -->
    <view class="navbar">
      <view class="back-button" @click="goBack">
        <text class="back-icon">←</text>
        <text class="back-text">返回</text>
      </view>
      <view class="navbar-title">摊位详情</view>
      <view class="placeholder"></view>
    </view>

    <!-- 加载状态 -->
    <view v-if="isLoading" class="loading-container">
      <view class="loading-spinner"></view>
      <text class="loading-text">加载中...</text>
    </view>

    <!-- 摊位详情内容 -->
    <view v-else>
      <!-- 摊位图片 -->
      <view class="stall-image-container">
        <image :src="stallInfo.image" class="stall-image"></image>
      </view>

      <!-- 摊位信息 -->
      <view class="stall-info">
        <view class="stall-name">{{ stallInfo.name }}</view>
        <view class="stall-meta">
          <view class="meta-item">
            <text class="meta-icon">📍</text>
            <text class="meta-text">{{ stallInfo.description }}</text>
          </view>
          <view class="meta-item">
            <text class="meta-icon">⭐</text>
            <text class="meta-text">{{ stallInfo.rating }}分</text>
          </view>
          <view class="meta-item">
            <text class="meta-icon">📏</text>
            <text class="meta-text">{{ stallInfo.distance }}</text>
          </view>
        </view>
      </view>

      <!-- 摊位描述 -->
      <view class="stall-description">
        <view class="section-title">摊位介绍</view>
        <view class="description-content">
          {{ stallInfo.name }}是一家位于{{ stallInfo.description }}的特色摊位，提供美味的特色小吃，深受当地居民和游客的喜爱。
        </view>
      </view>

      <!-- 导航按钮 -->
      <view class="navigation-section">
        <view class="section-title">导航信息</view>
        <view class="navigation-info">
          <view class="nav-item">
            <text class="nav-label">经度：</text>
            <text class="nav-value">{{ stallInfo.lng }}</text>
          </view>
          <view class="nav-item">
            <text class="nav-label">纬度：</text>
            <text class="nav-value">{{ stallInfo.lat }}</text>
          </view>
        </view>
        <button class="nav-button" @click="navigateToStall">
          <text class="nav-button-icon">🧭</text>
          <text class="nav-button-text">导航到这里</text>
        </button>
      </view>

      <!-- 底部操作栏 -->
      <view class="bottom-bar">
        <button class="action-button call-button">
          <text class="action-icon">📞</text>
          <text class="action-text">联系商家</text>
        </button>
        <button class="action-button favorite-button">
          <text class="action-icon">❤️</text>
          <text class="action-text">收藏</text>
        </button>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { stallApi } from '../../api/stall'

// 接收路由参数
import { useRoute } from 'vue-router'
const route = useRoute()
const stallId = route.query.id

// 摊位信息
const stallInfo = ref({
  id: 0,
  name: '',
  description: '',
  image: '',
  distance: '',
  rating: 0,
  lng: 0,
  lat: 0
})

// 加载状态
const isLoading = ref(true)

// 模拟摊位数据（作为fallback）
const stallData = [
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
]

// 页面加载时获取摊位信息
const getStallDetail = async () => {
  console.log('页面加载，获取摊位信息')
  console.log('路由参数:', route.query)
  console.log('stallId:', stallId)
  
  isLoading.value = true
  
  try {
    // 确保stallId存在且是数字
    if (!stallId) {
      console.error('缺少摊位ID参数')
      uni.showToast({
        title: '缺少摊位信息',
        icon: 'none'
      })
      // 使用默认摊位数据
      stallInfo.value = stallData[0]
      return
    }
    
    // 调用API获取摊位详情
    const response = await stallApi.getDetail(stallId)
    
    if (response && response.data) {
      console.log('API返回的摊位信息:', response.data)
      stallInfo.value = response.data
    } else {
      console.error('API返回数据格式不正确，使用默认数据')
      // 使用默认摊位数据
      const stall = stallData.find(s => s.id === parseInt(stallId))
      if (stall) {
        stallInfo.value = stall
      } else {
        stallInfo.value = stallData[0]
      }
    }
  } catch (error) {
    console.error('获取摊位详情失败:', error)
    uni.showToast({
      title: '获取摊位信息失败',
      icon: 'none'
    })
    // 使用默认摊位数据
    const stall = stallData.find(s => s.id === parseInt(stallId))
    if (stall) {
      stallInfo.value = stall
    } else {
      stallInfo.value = stallData[0]
    }
  } finally {
    isLoading.value = false
  }
}

onMounted(() => {
  getStallDetail()
})

// 返回上一页
const goBack = () => {
  console.log('返回按钮被点击')
  // 先显示一个提示，确认事件被触发
  uni.showToast({
    title: '正在返回...',
    icon: 'loading',
    duration: 1000
  })
  
  // 尝试返回上一页
  uni.navigateBack({
    delta: 1,
    success: () => {
      console.log('返回上一页成功')
    },
    fail: (err) => {
      console.error('返回上一页失败:', err)
      // 如果返回失败，跳转到首页
      uni.switchTab({
        url: '/pages/index/index',
        success: () => {
          console.log('跳转到首页成功')
        },
        fail: (err) => {
          console.error('跳转到首页失败:', err)
          uni.showToast({
            title: '跳转失败，请手动返回',
            icon: 'none'
          })
        }
      })
    }
  })
}

// 导航到摊位
const navigateToStall = () => {
  console.log('导航按钮被点击')
  const { lng, lat, name, description } = stallInfo.value
  
  console.log('摊位信息:', { lng, lat, name, description })
  
  // 检查摊位信息是否完整
  if (!lng || !lat) {
    uni.showToast({
      title: '摊位位置信息不完整',
      icon: 'none'
    })
    return
  }
  
  // 直接使用高德地图导航链接
  const url = `https://uri.amap.com/navigation?from=&to=${lat},${lng},${encodeURIComponent(name)}&mode=driving&src=mypage`
  console.log('导航链接:', url)
  
  try {
    // 尝试多种方式打开导航链接
    if (typeof window !== 'undefined' && window.open) {
      // 方式1：使用window.open
      const newWindow = window.open(url, '_blank')
      if (newWindow) {
        console.log('导航窗口已打开')
        uni.showToast({
          title: '正在打开导航',
          icon: 'success'
        })
      } else {
        console.log('浏览器阻止了弹出窗口')
        // 方式2：使用location.href
        window.location.href = url
        uni.showToast({
          title: '正在打开导航',
          icon: 'success'
        })
      }
    } else {
      // 方式3：使用uni.navigateTo
      uni.navigateTo({
        url: `/pages/webview/webview?url=${encodeURIComponent(url)}`
      })
    }
  } catch (error) {
    console.error('导航失败:', error)
    // 方式4：显示导航链接，让用户手动复制
    uni.showModal({
      title: '导航失败',
      content: `请复制以下链接到浏览器打开：\n${url}`,
      success: (res) => {
        if (res.confirm) {
          // 复制链接到剪贴板
          if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(url).then(() => {
              uni.showToast({
                title: '链接已复制',
                icon: 'success'
              })
            })
          }
        }
      }
    })
  }
}
</script>

<style scoped>
.stall-detail-container {
  min-height: 100vh;
  background-color: #F8F8F8;
  padding-bottom: 100rpx; /* 为底部操作栏留出空间 */
}

/* 加载状态 */
.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 80vh;
  margin-top: 88rpx;
}

.loading-spinner {
  width: 40rpx;
  height: 40rpx;
  border: 3rpx solid rgba(102, 126, 234, 0.3);
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 20rpx;
}

.loading-text {
  font-size: 28rpx;
  color: #666;
}

/* 顶部导航栏 */
.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 88rpx;
  background-color: #667eea;
  color: white;
  padding: 0 20rpx;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
}

.back-button {
  display: flex;
  align-items: center;
}

.back-icon {
  font-size: 32rpx;
  margin-right: 5rpx;
}

.back-text {
  font-size: 28rpx;
}

.navbar-title {
  font-size: 32rpx;
  font-weight: bold;
}

.placeholder {
  width: 100rpx;
}

/* 摊位图片 */
.stall-image-container {
  margin-top: 88rpx;
  width: 100%;
  height: 300rpx;
  overflow: hidden;
}

.stall-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 摊位信息 */
.stall-info {
  background-color: white;
  padding: 20rpx;
  margin-bottom: 10rpx;
}

.stall-name {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 15rpx;
}

.stall-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 15rpx;
}

.meta-item {
  display: flex;
  align-items: center;
  background-color: #f5f5f5;
  padding: 8rpx 15rpx;
  border-radius: 20rpx;
}

.meta-icon {
  font-size: 24rpx;
  margin-right: 5rpx;
}

.meta-text {
  font-size: 22rpx;
  color: #666;
}

/* 摊位描述 */
.stall-description {
  background-color: white;
  padding: 20rpx;
  margin-bottom: 10rpx;
}

.section-title {
  font-size: 28rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 15rpx;
}

.description-content {
  font-size: 24rpx;
  color: #666;
  line-height: 1.5;
}

/* 导航信息 */
.navigation-section {
  background-color: white;
  padding: 20rpx;
  margin-bottom: 10rpx;
}

.navigation-info {
  margin-bottom: 20rpx;
}

.nav-item {
  display: flex;
  margin-bottom: 10rpx;
}

.nav-label {
  font-size: 24rpx;
  color: #666;
  width: 100rpx;
}

.nav-value {
  font-size: 24rpx;
  color: #333;
  flex: 1;
}

.nav-button {
  width: 100%;
  height: 80rpx;
  background-color: #667eea;
  color: white;
  border-radius: 40rpx;
  font-size: 28rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.nav-button-icon {
  font-size: 32rpx;
  margin-right: 10rpx;
}

.nav-button-text {
  font-weight: bold;
}

/* 底部操作栏 */
.bottom-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background-color: white;
  display: flex;
  padding: 15rpx 20rpx;
  box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.1);
}

.action-button {
  flex: 1;
  height: 70rpx;
  border-radius: 35rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24rpx;
  margin: 0 10rpx;
}

.call-button {
  background-color: #667eea;
  color: white;
}

.favorite-button {
  background-color: #f5f5f5;
  color: #666;
}

.action-icon {
  font-size: 28rpx;
  margin-right: 10rpx;
}

.action-text {
  font-weight: bold;
}
</style>