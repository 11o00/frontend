<template>
  <view class="stall-detail-container">
    <!-- 自定义导航选择面板 -->
    <navigation-sheet 
      ref="navigationSheetRef"
    />
    
    <!-- 自定义模态框 -->
    <custom-modal 
      v-if="modalVisible" 
      :visible="modalVisible"
      :title="modalTitle"
      :confirm-text="modalConfirmText"
      :cancel-text="modalCancelText"
      :show-cancel="modalShowCancel"
      @confirm="handleModalConfirm"
      @cancel="handleModalCancel"
      @close="handleModalClose"
    >
      <view class="modal-content">
        {{ modalContent }}
      </view>
    </custom-modal>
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
        <button class="action-button favorite-button" @tap="toggleFavorite">
          <text class="action-icon" :class="{ 'favorited': isFavorited }">❤️</text>
          <text class="action-text">{{ isFavorited ? '已收藏' : '收藏' }}</text>
        </button>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { onLoad } from '@dcloudio/uni-app'
import { stallApi } from '../../api/stall'
import NavigationSheet from '../../components/navigation-sheet.vue'
import CustomModal from '../../components/custom-modal.vue'

// 导航选项配置
const navigationOptions = ref([
  {
    title: '高德地图导航',
    desc: '推荐使用，路线精准',
    icon: '🗺️',
    bgColor: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'
  },
  {
    title: '百度地图导航',
    desc: '备选导航方案',
    icon: '🧭',
    bgColor: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
  },
  {
    title: '复制坐标',
    desc: '复制到剪贴板',
    icon: '📋',
    bgColor: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
  }
])

// 导航面板引用
const navigationSheetRef = ref(null)

// 模态框状态
const modalVisible = ref(false)
const modalTitle = ref('提示')
const modalContent = ref('')
const modalConfirmText = ref('确定')
const modalCancelText = ref('取消')
const modalShowCancel = ref(true)
let modalCallback = null

// 显示模态框
const showModal = (options) => {
  return new Promise((resolve) => {
    modalTitle.value = options.title || '提示'
    modalContent.value = options.content || ''
    modalConfirmText.value = options.confirmText || '确定'
    modalCancelText.value = options.cancelText || '取消'
    modalShowCancel.value = options.showCancel !== false
    modalCallback = resolve
    modalVisible.value = true
  })
}

// 处理模态框确认
const handleModalConfirm = () => {
  modalVisible.value = false
  if (modalCallback) {
    modalCallback({ confirm: true })
  }
}

// 处理模态框取消
const handleModalCancel = () => {
  modalVisible.value = false
  if (modalCallback) {
    modalCallback({ confirm: false })
  }
}

// 处理模态框关闭
const handleModalClose = () => {
  modalVisible.value = false
  if (modalCallback) {
    modalCallback({ confirm: false })
  }
}

// 获取用户当前位置
const getCurrentLocation = () => {
  return new Promise((resolve) => {
    uni.showToast({
      title: '正在获取位置...',
      icon: 'loading',
      duration: 3000
    })
    
    uni.getLocation({
      type: 'gcj02',
      success: (res) => {
        console.log('获取位置成功:', res)
        resolve({
          latitude: res.latitude,
          longitude: res.longitude
        })
      },
      fail: (err) => {
        console.error('获取位置失败:', err)
        resolve(null)
      }
    })
  })
}

// 导航选项选择处理
const handleNavigationSelect = (index) => {
  const { lng, lat, name, description } = stallInfo.value
  const destination = description || name
  
  switch (index) {
    case 0:
      // 使用高德地图API Key
      const amapKey = '625e996036d9c96743f140f78b17599b'
      // 高德地图导航，获取用户当前位置作为起点
      getCurrentLocation().then(currentLocation => {
        if (currentLocation) {
          const amapUrl = `https://uri.amap.com/navigation?key=${amapKey}&from=${currentLocation.longitude},${currentLocation.latitude},我的位置&to=${lng},${lat},${encodeURIComponent(destination)}&mode=driving&src=mypage`
          console.log('高德地图导航链接:', amapUrl)
          openNavigation(amapUrl)
        } else {
          const amapUrl = `https://uri.amap.com/navigation?key=${amapKey}&from=&to=${lng},${lat},${encodeURIComponent(destination)}&mode=driving&src=mypage`
          console.log('高德地图导航链接（默认）:', amapUrl)
          openNavigation(amapUrl)
        }
      }).catch((error) => {
        console.error('获取位置时发生错误:', error)
        const amapUrl = `https://uri.amap.com/navigation?key=${amapKey}&from=&to=${lng},${lat},${encodeURIComponent(destination)}&mode=driving&src=mypage`
        console.log('高德地图导航链接（错误）:', amapUrl)
        openNavigation(amapUrl)
      })
      break
    case 1:
      // 百度地图导航，获取用户当前位置作为起点
      getCurrentLocation().then(currentLocation => {
        if (currentLocation) {
          // 百度地图API需要使用正确的参数格式
          const bmapUrl = `http://api.map.baidu.com/direction?origin=latlng:${currentLocation.latitude},${currentLocation.longitude}|name:我的位置&destination=latlng:${lat},${lng}|name:${encodeURIComponent(name)}&mode=driving&output=html&src=webapp.baidu.openAPIdemo`
          console.log('百度地图导航链接:', bmapUrl)
          openNavigation(bmapUrl)
        } else {
          // 如果获取位置失败，使用默认起点
          const bmapUrl = `http://api.map.baidu.com/direction?origin=我的位置&destination=latlng:${lat},${lng}|name:${encodeURIComponent(name)}&mode=driving&output=html&src=webapp.baidu.openAPIdemo`
          console.log('百度地图导航链接（默认）:', bmapUrl)
          openNavigation(bmapUrl)
        }
      }).catch((error) => {
        console.error('获取位置时发生错误:', error)
        // 发生错误时使用默认起点
        const bmapUrl = `http://api.map.baidu.com/direction?origin=我的位置&destination=latlng:${lat},${lng}|name:${encodeURIComponent(name)}&mode=driving&output=html&src=webapp.baidu.openAPIdemo`
        console.log('百度地图导航链接（错误）:', bmapUrl)
        openNavigation(bmapUrl)
      })
      break
    case 2:
      const coords = `${lat},${lng}`
      copyToClipboard(coords)
      break
  }
}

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

// 收藏状态
const isFavorited = ref(false)

// 当前摊位ID
let currentStallId = null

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
const getStallDetail = async (stallId) => {
  console.log('页面加载，获取摊位信息')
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
    } else {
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
    // 检查收藏状态
    checkFavoriteStatus()
  }
}

// uni-app 页面生命周期 - 页面加载时触发
onLoad((options) => {
  console.log('onLoad 页面参数:', options)
  currentStallId = options.id
  getStallDetail(currentStallId)
})

// 兼容 H5 的 onMounted
onMounted(() => {
  // 如果 onLoad 没有触发（在 H5 中），尝试从 URL 获取参数
  if (!currentStallId && typeof window !== 'undefined') {
    const urlParams = new URLSearchParams(window.location.search)
    const idFromUrl = urlParams.get('id')
    if (idFromUrl) {
      console.log('从 URL 获取到 stallId:', idFromUrl)
      currentStallId = idFromUrl
      getStallDetail(currentStallId)
    }
  }
})

// 返回上一页
const goBack = () => {
  console.log('返回按钮被点击，开始执行goBack函数')
  
  // 使用 uni.redirectTo 跳转到首页，确保用户总是能回到主页面
  uni.redirectTo({
    url: '/pages/index/index',
    success: () => {
      console.log('跳转到首页成功')
      uni.showToast({
        title: '已跳转到首页',
        icon: 'success'
      })
    },
    fail: (err) => {
      console.error('跳转到首页失败:', err)
      uni.showToast({
        title: '跳转失败',
        icon: 'none'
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
  
  // 显示导航选项
  showNavigationOptions()
}

// 显示导航选项
const showNavigationOptions = async () => {
  try {
    const result = await navigationSheetRef.value?.show(navigationOptions.value)
    if (result && result.tapIndex >= 0) {
      handleNavigationSelect(result.tapIndex)
    }
  } catch (error) {
    console.error('显示导航选项失败:', error)
  }
}

// 打开导航链接
const openNavigation = (url) => {
  console.log('打开导航链接:', url)
  
  // 检查网络连接
  if (!navigator.onLine) {
    showModal({
      title: '网络连接问题',
      content: '当前网络连接不稳定，可能影响导航功能',
      confirmText: '继续尝试',
      cancelText: '取消',
      showCancel: true
    }).then((res) => {
      if (res.confirm) {
        attemptOpenNavigation(url)
      }
    })
    return
  }
  
  attemptOpenNavigation(url)
}

// 尝试打开导航链接
const attemptOpenNavigation = (url) => {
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
        
        // 添加超时检测
        setTimeout(() => {
          if (!newWindow.closed) {
            showModal({
              title: '导航提示',
              content: '如果导航页面未正常加载，请尝试复制下方链接到浏览器打开',
              confirmText: '复制链接',
              cancelText: '取消',
              showCancel: true
            }).then((res) => {
              if (res.confirm) {
                copyToClipboard(url)
              }
            })
          }
        }, 5000)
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
    showNavigationError(url)
  }
}

// 显示导航错误
const showNavigationError = (url) => {
  showModal({
    title: '导航失败',
    content: '导航服务暂时不可用，您可以：\n1. 稍后再试\n2. 复制链接到浏览器打开\n3. 使用其他导航应用',
    confirmText: '复制链接',
    cancelText: '取消',
    showCancel: true
  }).then((res) => {
    if (res.confirm) {
      copyToClipboard(url)
    }
  })
}

// 复制到剪贴板
const copyToClipboard = (text) => {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => {
      uni.showToast({
        title: '已复制到剪贴板',
        icon: 'success'
      })
    }).catch(() => {
      uni.showToast({
        title: '复制失败，请手动复制',
        icon: 'none'
      })
    })
  } else {
    uni.showToast({
      title: '复制失败，请手动复制',
      icon: 'none'
    })
  }
}

// 切换收藏状态
const toggleFavorite = () => {
  isFavorited.value = !isFavorited.value
  
  if (isFavorited.value) {
    // 添加收藏
    addToFavorites()
  } else {
    // 取消收藏
    removeFromFavorites()
  }
}

// 添加到收藏
const addToFavorites = () => {
  // 获取本地存储的收藏列表
  const favorites = uni.getStorageSync('favorites') || []
  
  // 检查是否已经收藏
  const isAlreadyFavorited = favorites.some(item => item.id === stallInfo.value.id)
  
  if (!isAlreadyFavorited) {
    // 添加到收藏列表
    favorites.push({
      id: stallInfo.value.id,
      name: stallInfo.value.name,
      description: stallInfo.value.description,
      image: stallInfo.value.image,
      distance: stallInfo.value.distance,
      rating: stallInfo.value.rating
    })
    
    // 保存到本地存储
    uni.setStorageSync('favorites', favorites)
    
    uni.showToast({
      title: '收藏成功',
      icon: 'success'
    })
  }
}

// 从收藏中移除
const removeFromFavorites = () => {
  // 获取本地存储的收藏列表
  let favorites = uni.getStorageSync('favorites') || []
  
  // 过滤掉当前摊位
  favorites = favorites.filter(item => item.id !== stallInfo.value.id)
  
  // 保存到本地存储
  uni.setStorageSync('favorites', favorites)
  
  uni.showToast({
    title: '已取消收藏',
    icon: 'success'
  })
}

// 检查是否已收藏
const checkFavoriteStatus = () => {
  const favorites = uni.getStorageSync('favorites') || []
  isFavorited.value = favorites.some(item => item.id === stallInfo.value.id)
}
</script>

<style scoped>
.stall-detail-container {
  min-height: 100vh;
  background: linear-gradient(180deg, #f0f2f5 0%, #e8ecf1 100%);
  padding-bottom: 120rpx;
}

.loading-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 80vh;
  margin-top: 88rpx;
}

.loading-spinner {
  width: 48rpx;
  height: 48rpx;
  border: 3rpx solid rgba(102, 126, 234, 0.2);
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin-bottom: 24rpx;
}

.loading-text {
  font-size: 28rpx;
  color: #888;
  font-weight: 500;
}

.navbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 88rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 0 24rpx;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  box-shadow: 0 4rpx 20rpx rgba(102, 126, 234, 0.3);
}

.back-button {
  display: flex;
  align-items: center;
  cursor: pointer;
  z-index: 101;
  padding: 12rpx 20rpx;
  border-radius: 12rpx;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  transition: all 0.3s;
}

.back-button:active {
  background: rgba(255, 255, 255, 0.25);
  transform: scale(0.95);
}

.back-icon {
  font-size: 32rpx;
  margin-right: 6rpx;
}

.back-text {
  font-size: 28rpx;
  font-weight: 500;
}

.navbar-title {
  font-size: 34rpx;
  font-weight: 700;
  letter-spacing: 2rpx;
}

.placeholder {
  width: 120rpx;
}

.stall-image-container {
  margin-top: 88rpx;
  width: 100%;
  height: 400rpx;
  overflow: hidden;
  position: relative;
}

.stall-image-container::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 80rpx;
  background: linear-gradient(transparent, rgba(0,0,0,0.05));
}

.stall-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.stall-info {
  background-color: white;
  padding: 28rpx;
  margin: 20rpx 24rpx;
  border-radius: 24rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.04);
}

.stall-name {
  font-size: 38rpx;
  font-weight: 800;
  color: #1a1a2e;
  margin-bottom: 20rpx;
  letter-spacing: 1rpx;
}

.stall-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 16rpx;
}

.meta-item {
  display: flex;
  align-items: center;
  background: linear-gradient(135deg, #f8f9ff 0%, #f0f2ff 100%);
  padding: 12rpx 20rpx;
  border-radius: 16rpx;
  border: 1rpx solid rgba(102, 126, 234, 0.08);
}

.meta-icon {
  font-size: 24rpx;
  margin-right: 8rpx;
}

.meta-text {
  font-size: 24rpx;
  color: #555;
  font-weight: 500;
}

.stall-description {
  background-color: white;
  padding: 28rpx;
  margin: 0 24rpx 20rpx;
  border-radius: 24rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.04);
}

.section-title {
  font-size: 30rpx;
  font-weight: 700;
  color: #1a1a2e;
  margin-bottom: 20rpx;
  letter-spacing: 1rpx;
}

.description-content {
  font-size: 26rpx;
  color: #666;
  line-height: 1.8;
}

.navigation-section {
  background-color: white;
  padding: 28rpx;
  margin: 0 24rpx 20rpx;
  border-radius: 24rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.04);
}

.navigation-info {
  margin-bottom: 24rpx;
}

.nav-item {
  display: flex;
  margin-bottom: 12rpx;
  padding: 8rpx 0;
}

.nav-label {
  font-size: 26rpx;
  color: #888;
  width: 100rpx;
  font-weight: 500;
}

.nav-value {
  font-size: 26rpx;
  color: #333;
  flex: 1;
  font-weight: 500;
}

.nav-button {
  width: 100%;
  height: 88rpx;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-radius: 44rpx;
  font-size: 30rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8rpx 24rpx rgba(102, 126, 234, 0.35);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}

.nav-button::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.15), transparent);
  transition: left 0.5s;
}

.nav-button:active::before {
  left: 100%;
}

.nav-button:active {
  transform: scale(0.97);
  box-shadow: 0 4rpx 16rpx rgba(102, 126, 234, 0.3);
}

.nav-button-icon {
  font-size: 36rpx;
  margin-right: 12rpx;
}

.nav-button-text {
  font-weight: 700;
  letter-spacing: 2rpx;
}

.bottom-bar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: white;
  display: flex;
  padding: 20rpx 24rpx;
  padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
  box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.06);
  gap: 20rpx;
  z-index: 99;
}

.action-button {
  flex: 1;
  height: 80rpx;
  border-radius: 40rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 26rpx;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.action-button:active {
  transform: scale(0.96);
}

.call-button {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  box-shadow: 0 6rpx 20rpx rgba(102, 126, 234, 0.3);
}

.favorite-button {
  background: linear-gradient(135deg, #fef3f2 0%, #ffe4e6 100%);
  color: #e11d48;
  border: 1rpx solid rgba(225, 29, 72, 0.1);
}

.action-icon {
  font-size: 30rpx;
  margin-right: 10rpx;
  transition: all 0.3s;
}

.action-icon.favorited {
  color: #ff4757;
  animation: favorite-pulse 0.6s ease-in-out;
}

@keyframes favorite-pulse {
  0% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.3);
  }
  100% {
    transform: scale(1);
  }
}

.action-text {
  font-weight: 600;
  letter-spacing: 1rpx;
}
</style>