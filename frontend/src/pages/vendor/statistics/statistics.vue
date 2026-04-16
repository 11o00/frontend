<template>
  <view class="vendor-page">
    <view class="page-header">
      <view class="back-btn" @click="goBack">
        <text class="back-icon">←</text>
      </view>
      <text class="page-title">经营统计</text>
    </view>
    
    <view class="stat-tabs">
      <view class="tab-item active" @click="switchTab('day')">今日</view>
      <view class="tab-item" @click="switchTab('week')">本周</view>
      <view class="tab-item" @click="switchTab('month')">本月</view>
      <view class="tab-item" @click="switchTab('year')">本年</view>
    </view>
    
    <view class="page-content">
      <!-- 关键指标 -->
      <view class="key-metrics">
        <view class="metric-card">
          <text class="metric-value">{{ metrics.orders }}</text>
          <text class="metric-label">订单数</text>
          <view class="metric-trend positive">
            <text class="trend-icon">↗</text>
            <text class="trend-text">+12%</text>
          </view>
        </view>
        <view class="metric-card">
          <text class="metric-value">¥{{ metrics.revenue }}</text>
          <text class="metric-label">总收入</text>
          <view class="metric-trend positive">
            <text class="trend-icon">↗</text>
            <text class="trend-text">+8%</text>
          </view>
        </view>
        <view class="metric-card">
          <text class="metric-value">{{ metrics.average }}</text>
          <text class="metric-label">客单价</text>
          <view class="metric-trend positive">
            <text class="trend-icon">↗</text>
            <text class="trend-text">+5%</text>
          </view>
        </view>
      </view>
      
      <!-- 销售趋势图 -->
      <view class="chart-card">
        <view class="chart-header">
          <text class="chart-title">销售趋势</text>
        </view>
        <view class="chart-container">
          <!-- 网格背景 -->
          <view class="chart-grid-bg">
            <view v-for="i in 5" :key="`grid-h-${i}`" class="grid-line horizontal"></view>
            <view v-for="(item, index) in salesTrend[currentTab].labels" :key="`grid-v-${index}`" class="grid-line vertical"></view>
          </view>
          
          <!-- X轴标签 -->
          <view class="chart-grid">
            <view v-for="(item, index) in salesTrend[currentTab].labels" :key="index" class="chart-label">
              <text class="label-text">{{ item }}</text>
            </view>
          </view>
          
          <!-- 折线和数据点 -->
          <view class="chart-line-container">
            <!-- 折线 -->
            <view v-for="(value, index) in salesTrend[currentTab].data" :key="`line-${index}`" v-if="index < salesTrend[currentTab].data.length - 1" class="chart-line-segment" :style="getLineSegmentStyle(index)"></view>
            <!-- 数据点 -->
            <view v-for="(value, index) in salesTrend[currentTab].data" :key="index" class="chart-point" :style="getPointStyle(value, index)">
              <view class="point-tooltip">{{ value }}</view>
            </view>
          </view>
        </view>
      </view>
      
      <!-- 热门商品 -->
      <view class="popular-items">
        <view class="section-header">
          <text class="section-title">热门商品</text>
        </view>
        <view class="item-list">
          <view class="item-card" v-for="item in popularItems" :key="item.id">
            <text class="item-name">{{ item.name }}</text>
            <text class="item-sales">{{ item.sales }}份</text>
            <text class="item-revenue">¥{{ item.revenue }}</text>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const currentTab = ref('day')
const metrics = ref({
  orders: 12,
  revenue: 388,
  average: 32
})

const popularItems = ref([
  {
    id: 1,
    name: '羊肉串',
    sales: 25,
    revenue: 150
  },
  {
    id: 2,
    name: '烤鸡翅',
    sales: 18,
    revenue: 108
  },
  {
    id: 3,
    name: '烤茄子',
    sales: 12,
    revenue: 72
  }
])

// 销售趋势数据
const salesTrend = ref({
  day: {
    labels: ['09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'],
    data: [2, 5, 8, 12, 10, 6, 4, 3, 7, 15, 18, 12]
  },
  week: {
    labels: ['周一', '周二', '周三', '周四', '周五', '周六', '周日'],
    data: [85, 92, 78, 105, 120, 150, 135]
  },
  month: {
    labels: ['1日', '5日', '10日', '15日', '20日', '25日', '30日'],
    data: [450, 520, 480, 600, 650, 720, 680]
  },
  year: {
    labels: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
    data: [3200, 3500, 4200, 4800, 5200, 5800, 6500, 7200, 6800, 7500, 8200, 9000]
  }
})

const goBack = () => {
  uni.navigateBack()
}

const switchTab = (tab) => {
  currentTab.value = tab
  // 模拟切换数据
  if (tab === 'day') {
    metrics.value = { orders: 12, revenue: 388, average: 32 }
  } else if (tab === 'week') {
    metrics.value = { orders: 85, revenue: 2680, average: 31.5 }
  } else if (tab === 'month') {
    metrics.value = { orders: 360, revenue: 11520, average: 32 }
  } else if (tab === 'year') {
    metrics.value = { orders: 4320, revenue: 138240, average: 32 }
  }
}

// 计算图表线条样式
const getLineStyle = () => {
  const data = salesTrend.value[currentTab.value].data
  const maxValue = Math.max(...data)
  const width = 100 / (data.length - 1)
  
  let path = ''
  data.forEach((value, index) => {
    const x = index * width
    const y = 100 - (value / maxValue) * 100
    if (index === 0) {
      path += `M ${x}% ${y}%`
    } else {
      path += ` L ${x}% ${y}%`
    }
  })
  
  return {
    background: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`,
    clipPath: `polygon(${path} L 100% 100% L 0% 100% Z)`,
    opacity: 0.3
  }
}

// 计算图表点的样式
const getPointStyle = (value, index) => {
  const data = salesTrend.value[currentTab.value].data
  const maxValue = Math.max(...data)
  const width = 100 / (data.length - 1)
  
  const x = index * width
  const y = 100 - (value / maxValue) * 100
  
  return {
    left: `${x}%`,
    top: `${y}%`,
    transform: 'translate(-50%, -50%)'
  }
}

// 计算折线线段样式
const getLineSegmentStyle = (index) => {
  const data = salesTrend.value[currentTab.value].data
  const maxValue = Math.max(...data)
  const width = 100 / (data.length - 1)
  
  const startX = index * width
  const startY = 100 - (data[index] / maxValue) * 100
  const endX = (index + 1) * width
  const endY = 100 - (data[index + 1] / maxValue) * 100
  
  // 计算线段长度和角度
  const dx = endX - startX
  const dy = endY - startY
  const length = Math.sqrt(dx * dx + dy * dy)
  const angle = Math.atan2(dy, dx) * 180 / Math.PI
  
  return {
    position: 'absolute',
    left: `${startX}%`,
    top: `${startY}%`,
    width: `${length}%`,
    height: '2px',
    background: '#667eea',
    transformOrigin: '0 50%',
    transform: `translate(-50%, -50%) rotate(${angle}deg)`,
    zIndex: '1',
    borderRadius: '1px'
  }
}

onMounted(() => {
  console.log('经营统计页面加载')
})
</script>

<style scoped>
.vendor-page {
  min-height: 100vh;
  background-color: #F8F8F8;
}

.page-header {
  display: flex;
  align-items: center;
  padding: 24rpx;
  background: white;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
  position: sticky;
  top: 0;
  z-index: 100;
}

.back-btn {
  margin-right: 24rpx;
}

.back-icon {
  font-size: 36rpx;
  color: #333;
}

.page-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  flex: 1;
  text-align: center;
  margin-right: 60rpx;
}

.stat-tabs {
  display: flex;
  background: white;
  padding: 0 24rpx;
  border-bottom: 1rpx solid #e2e8f0;
  position: sticky;
  top: 88rpx;
  z-index: 99;
}

.tab-item {
  flex: 1;
  padding: 20rpx 0;
  text-align: center;
  font-size: 24rpx;
  color: #64748b;
  position: relative;
  transition: all 0.3s ease;
  cursor: pointer;
}

.tab-item.active {
  color: #667eea;
  font-weight: 500;
}

.tab-item.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 20%;
  width: 60%;
  height: 4rpx;
  background: #667eea;
  border-radius: 2rpx;
}

.page-content {
  padding: 24rpx;
}

.key-metrics {
  display: flex;
  gap: 16rpx;
  margin-bottom: 24rpx;
}

.metric-card {
  flex: 1;
  background: white;
  padding: 20rpx;
  border-radius: 16rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.05);
  text-align: center;
  transition: all 0.3s ease;
}

.metric-card:hover {
  transform: translateY(-4rpx);
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.08);
}

.metric-value {
  font-size: 32rpx;
  font-weight: bold;
  color: #667eea;
  margin-bottom: 4rpx;
  display: block;
}

.metric-label {
  font-size: 20rpx;
  color: #64748b;
  margin-bottom: 8rpx;
  display: block;
}

.metric-trend {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4rpx;
  font-size: 18rpx;
}

.metric-trend.positive {
  color: #10b981;
}

.metric-trend.negative {
  color: #ef4444;
}

.trend-icon {
  font-size: 20rpx;
}

.chart-card {
  background: white;
  border-radius: 16rpx;
  padding: 24rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.05);
  margin-bottom: 24rpx;
  transition: all 0.3s ease;
}

.chart-card:hover {
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.08);
}

.chart-header {
  margin-bottom: 20rpx;
}

.chart-title {
  font-size: 28rpx;
  font-weight: bold;
  color: #333;
}

.chart-container {
  position: relative;
  height: 300rpx;
  background: white;
  border-radius: 12rpx;
  border: 1rpx solid #e2e8f0;
  padding: 20rpx;
  overflow: hidden;
}

/* 网格背景 */
.chart-grid-bg {
  position: absolute;
  top: 20rpx;
  left: 20rpx;
  right: 20rpx;
  bottom: 60rpx;
  z-index: 0;
}

.grid-line {
  position: absolute;
  background: #e2e8f0;
}

.grid-line.horizontal {
  width: 100%;
  height: 1rpx;
}

.grid-line.horizontal:nth-child(1) { top: 0; }
.grid-line.horizontal:nth-child(2) { top: 25%; }
.grid-line.horizontal:nth-child(3) { top: 50%; }
.grid-line.horizontal:nth-child(4) { top: 75%; }
.grid-line.horizontal:nth-child(5) { top: 100%; }

.grid-line.vertical {
  width: 1rpx;
  height: 100%;
}

.chart-grid {
  display: flex;
  justify-content: space-between;
  position: absolute;
  bottom: 20rpx;
  left: 20rpx;
  right: 20rpx;
  z-index: 2;
}

.chart-label {
  flex: 1;
  text-align: center;
}

.label-text {
  font-size: 18rpx;
  color: #64748b;
}

.chart-line-container {
  position: absolute;
  top: 20rpx;
  left: 20rpx;
  right: 20rpx;
  bottom: 60rpx;
  z-index: 1;
}

.chart-line {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  transition: all 0.3s ease;
}

.chart-svg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  transition: all 0.3s ease;
}

.chart-svg path {
  stroke-width: 2px !important;
  stroke: #667eea !important;
  fill: none !important;
}

.chart-point {
  position: absolute;
  width: 12rpx;
  height: 12rpx;
  background: #667eea;
  border-radius: 50%;
  z-index: 2;
  transition: all 0.3s ease;
  cursor: pointer;
}

.chart-point:hover {
  transform: translate(-50%, -50%) scale(1.5);
  box-shadow: 0 4rpx 12rpx rgba(102, 126, 234, 0.6);
}

.point-tooltip {
  position: absolute;
  top: -40rpx;
  left: 50%;
  transform: translateX(-50%);
  background: rgba(0, 0, 0, 0.8);
  color: white;
  padding: 8rpx 12rpx;
  border-radius: 8rpx;
  font-size: 20rpx;
  white-space: nowrap;
  opacity: 0;
  transition: opacity 0.3s ease;
  pointer-events: none;
}

.chart-point:hover .point-tooltip {
  opacity: 1;
}

.point-tooltip::after {
  content: '';
  position: absolute;
  bottom: -8rpx;
  left: 50%;
  transform: translateX(-50%);
  border-width: 8rpx 8rpx 0;
  border-style: solid;
  border-color: rgba(0, 0, 0, 0.8) transparent transparent;
}

/* 折线线段 */
.chart-line-segment {
  position: absolute;
  background: #667eea;
  height: 2px;
  z-index: 1;
  border-radius: 1px;
}

.popular-items {
  background: white;
  border-radius: 16rpx;
  padding: 24rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

.popular-items:hover {
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.08);
}

.section-header {
  margin-bottom: 20rpx;
}

.section-title {
  font-size: 28rpx;
  font-weight: bold;
  color: #333;
}

.item-list {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.item-card {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16rpx;
  background: #f8fafc;
  border-radius: 12rpx;
  border: 1rpx solid #e2e8f0;
  transition: all 0.3s ease;
}

.item-card:hover {
  transform: translateX(4rpx);
  border-color: #667eea;
}

.item-name {
  font-size: 24rpx;
  font-weight: 500;
  color: #333;
  flex: 1;
}

.item-sales {
  font-size: 22rpx;
  color: #64748b;
  margin-right: 24rpx;
}

.item-revenue {
  font-size: 24rpx;
  font-weight: bold;
  color: #667eea;
}
</style>