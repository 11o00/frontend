<template>
  <view class="map-container">
    <view id="map" ref="mapRef"></view>
    <view class="map-controls">
      <view class="control-item" @click="handleLocate">
        <text class="control-icon">📍</text>
        <text class="control-text">定位</text>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted, onUnmounted, defineProps, watch } from 'vue'
import { stallApi } from '../api/stall'

// 接收父组件传递的摊位数据
const props = defineProps({
  stalls: {
    type: Array,
    default: () => []
  }
})

const mapRef = ref(null)
let map = null
let markers = [] // 存储所有标记
let userMarker = null // 单独存储用户位置标记

// 监听摊位数据变化，更新标记
watch(() => props.stalls, (newStalls) => {
  if (map && newStalls.length > 0) {
    // 清除旧标记
    if (markers.length > 0) {
      map.remove(markers)
      markers = []
    }
    // 添加新标记
    addStallMarkers(newStalls)
  }
}, { deep: true })

onMounted(() => {
  // 初始化地图
  if (typeof AMap !== 'undefined') {
    // 泰山学院小吃街的坐标
    const taishanLng = 117.0907
    const taishanLat = 36.1947
    
    map = new AMap.Map('map', {
      zoom: 15,
      center: [taishanLng, taishanLat], // 默认泰山学院小吃街
      resizeEnable: true
    })

    // 添加控件
    map.addControl(new AMap.Scale())

    // 显示摊位标记
    if (props.stalls.length > 0) {
      addStallMarkers(props.stalls)
    } else {
      // 使用默认摊位数据
      const defaultStalls = [
        { id: 1, name: '老王烧烤', lng: 117.0907, lat: 36.1947, distance: '100m', rating: 4.8 },
        { id: 2, name: '张记煎饼', lng: 117.0910, lat: 36.1945, distance: '150m', rating: 4.5 },
        { id: 3, name: '李师傅臭豆腐', lng: 117.0905, lat: 36.1948, distance: '200m', rating: 4.3 }
      ]
      addStallMarkers(defaultStalls)
    }

    // 获取用户位置
    locateMe()
  } else {
    console.error('高德地图API加载失败')
  }
})

const handleLocate = () => {
  console.log('定位按钮被点击')
  uni.showToast({
    title: '正在定位...',
    icon: 'loading',
    duration: 5000
  })
  
  // 直接使用高德地图定位，绕过浏览器权限问题
  tryAmapLocation()
}

const locateMe = async () => {
  console.log('开始定位...')
  tryAmapLocation()
  // 确保摊位标记被添加
  await getNearbyStalls()
}

const tryAmapLocation = async () => {
  console.log('尝试使用高德地图定位')
  if (typeof AMap !== 'undefined') {
    console.log('高德地图API已加载')
    
    // 检查地图是否初始化
    if (!map) {
      console.error('地图未初始化')
      uni.showToast({
        title: '地图未初始化',
        icon: 'none'
      })
      return
    }
    
    AMap.plugin('AMap.Geolocation', async function() {
      console.log('高德地图定位插件加载成功')
      const geolocation = new AMap.Geolocation({
        enableHighAccuracy: true,
        timeout: 30000,
        buttonPosition: 'RB',
        buttonOffset: new AMap.Pixel(10, 20),
        zoomToAccuracy: true
      })
      
      console.log('开始获取位置...')
      geolocation.getCurrentPosition(async function(status, result) {
        console.log('高德地图定位结果:', { status, result })
        if (status === 'complete') {
          // 高德地图定位成功
          const { lng, lat } = result.position
          console.log('高德地图获取到的位置:', { lng, lat })
          
          // 使用高德地图获取的位置更新地图
          map.setCenter([lng, lat])
          map.setZoom(15)
          
          // 添加用户位置标记
          addUserMarker(lng, lat)
          
          // 重新添加摊位标记，确保摊位在泰山学院小吃街
          await getNearbyStalls()
          
          uni.showToast({
            title: '定位成功',
            icon: 'success'
          })
        } else {
          // 定位失败，使用泰山学院小吃街作为默认位置
          console.error('高德地图定位失败:', result)
          console.log('使用泰山学院小吃街作为默认位置...')
          
          // 泰山学院小吃街的坐标
          const taishanLng = 117.0907
          const taishanLat = 36.1947
          
          // 使用泰山学院小吃街的位置更新地图
          map.setCenter([taishanLng, taishanLat])
          map.setZoom(15)
          
          // 添加用户位置标记
          addUserMarker(taishanLng, taishanLat)
          
          // 重新添加摊位标记，确保摊位在泰山学院小吃街
          await getNearbyStalls()
          
          uni.showToast({
            title: '定位失败，使用泰山学院小吃街作为默认位置',
            icon: 'none'
          })
        }
      })
    })
  } else {
    // 高德地图API加载失败，使用泰山学院小吃街作为默认位置
    console.error('高德地图API加载失败')
    const taishanLng = 117.0907
    const taishanLat = 36.1947
    map.setCenter([taishanLng, taishanLat])
    map.setZoom(15)
    
    // 添加用户位置标记
    addUserMarker(taishanLng, taishanLat)
    
    // 重新添加摊位标记，确保摊位在泰山学院小吃街
    await getNearbyStalls()
    
    uni.showToast({
      title: '定位失败，使用泰山学院小吃街作为默认位置',
      icon: 'none'
    })
  }
}

const addUserMarker = (lng, lat) => {
  // 清除旧的用户位置标记
  if (userMarker) {
    map.remove(userMarker)
  }
  
  // 添加用户位置标记
  userMarker = new AMap.Marker({
    position: [lng, lat],
    icon: new AMap.Icon({
      size: new AMap.Size(32, 32),
      image: 'https://webapi.amap.com/theme/v1.3/markers/n/mark_r.png',
      imageSize: new AMap.Size(32, 32)
    }),
    title: '我的位置'
  })
  
  map.add(userMarker)
}

const getNearbyStalls = async () => {
  try {
    // 调用API获取附近摊位
    const response = await stallApi.getNearby({
      longitude: 117.0907, // 泰山学院小吃街经度
      latitude: 36.1947,   // 泰山学院小吃街纬度
      radius: 2000         // 2公里范围内
    })
    
    // 处理API返回结果
    if (response && response.data) {
      if (Array.isArray(response.data) && response.data.length > 0) {
        // API返回了摊位数据
        addStallMarkers(response.data)
      } else {
        // API返回null或空数组，使用默认数据
        useDefaultStalls()
      }
    } else {
      // API调用失败或返回格式不正确，使用默认数据
      useDefaultStalls()
    }
  } catch (error) {
    console.error('获取附近摊位失败:', error)
    // 出错时使用默认数据
    useDefaultStalls()
  }
}

const useDefaultStalls = () => {
  // 始终使用默认的泰山学院小吃街摊位数据，确保摊位标记显示在正确位置
  const defaultStalls = [
    { id: 1, name: '老王烧烤', lng: 117.0907, lat: 36.1947, distance: '100m', rating: 4.8, description: '泰安市泰山区御碑楼南街', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=street%20food%20stall%20with%20barbecue&image_size=square' },
    { id: 2, name: '张记煎饼', lng: 117.0910, lat: 36.1945, distance: '150m', rating: 4.5, description: '泰安市泰山区御碑楼南街与泰肥线交叉口', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=crepe%20stall%20on%20street&image_size=square' },
    { id: 3, name: '李师傅臭豆腐', lng: 117.0905, lat: 36.1948, distance: '200m', rating: 4.3, description: '泰安市泰山区御碑楼南街金座广场附近', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stinky%20tofu%20stall&image_size=square' }
  ]
  addStallMarkers(defaultStalls)
}

const addStallMarkers = (stalls) => {
  // 清除旧摊位标记
  if (markers.length > 0) {
    map.remove(markers)
    markers = []
  }
  
  // 添加摊位标记
  stalls.forEach(stall => {
    // 创建自定义信息窗口
    const infoWindow = new AMap.InfoWindow({
      content: `
        <div style="padding: 12px; min-width: 160px; background: white; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
          <div style="font-weight: bold; margin-bottom: 8px; font-size: 14px; color: #333;">${stall.name}</div>
          <div style="font-size: 12px; color: #666; margin-bottom: 4px;">${stall.description || stall.address || ''}</div>
          <div style="font-size: 12px; color: #ff9500;">评分：${stall.rating}⭐</div>
        </div>
      `,
      offset: new AMap.Pixel(0, -40)
    })
    
    const marker = new AMap.Marker({
      position: [stall.lng, stall.lat],
      icon: new AMap.Icon({
        size: new AMap.Size(36, 44),
        image: 'https://webapi.amap.com/theme/v1.3/markers/n/mark_b.png',
        imageSize: new AMap.Size(36, 44)
      }),
      title: stall.name
    })
    
    // 添加鼠标悬停事件，显示信息窗口
    marker.on('mouseover', () => {
      infoWindow.open(map, marker.getPosition())
    })
    
    // 添加鼠标离开事件，关闭信息窗口
    marker.on('mouseout', () => {
      infoWindow.close()
    })
    
    // 添加点击事件
    marker.on('click', () => {
      showStallInfo(stall)
    })
    
    markers.push(marker)
  })
  
  map.add(markers)
  
  // 确保用户位置标记仍然存在
  if (userMarker) {
    map.add(userMarker)
  }
  
  // 不强制设置地图中心，保持当前中心位置
  // 这样定位功能可以正常工作，同时摊位标记仍然显示在泰山学院小吃街
}

const showStallInfo = (stall) => {
  uni.showModal({
    title: stall.name,
    content: `距离：${stall.distance}\n点击确定查看详情`,
    success: () => {
      // 跳转到摊位详情页
      uni.navigateTo({
        url: `/pages/stall-detail/stall-detail?id=${stall.id}`
      })
    }
  })
}

onUnmounted(() => {
  if (map) {
    map.destroy()
  }
})
</script>

<style scoped>
.map-container {
  width: 100%;
  height: 500rpx;
  position: relative;
}

#map {
  width: 100%;
  height: 100%;
}

.map-controls {
  position: absolute;
  bottom: 20rpx;
  right: 20rpx;
  z-index: 100;
}

.control-item {
  background: white;
  padding: 15rpx;
  border-radius: 8rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 10rpx;
}

.control-icon {
  font-size: 32rpx;
  margin-bottom: 5rpx;
}

.control-text {
  font-size: 20rpx;
  color: #333;
}
</style>