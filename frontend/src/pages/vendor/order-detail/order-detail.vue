<template>
  <view class="vendor-page">
    <view class="page-header">
      <view class="back-btn" @click="goBack">
        <text class="back-icon">←</text>
      </view>
      <text class="page-title">订单详情</text>
    </view>
    
    <view class="page-content">
      <!-- 订单状态 -->
      <view class="order-status-card">
        <view class="status-indicator completed"></view>
        <text class="status-text">订单已完成</text>
        <text class="status-time">2026-03-26 10:30</text>
      </view>
      
      <!-- 订单信息 -->
      <view class="info-section">
        <view class="section-header">
          <text class="section-title">订单信息</text>
        </view>
        <view class="info-item">
          <text class="info-label">订单编号</text>
          <text class="info-value">{{ orderInfo.id }}</text>
        </view>
        <view class="info-item">
          <text class="info-label">下单时间</text>
          <text class="info-value">{{ orderInfo.time }}</text>
        </view>
        <view class="info-item">
          <text class="info-label">支付方式</text>
          <text class="info-value">微信支付</text>
        </view>
        <view class="info-item">
          <text class="info-label">支付时间</text>
          <text class="info-value">{{ orderInfo.time }}</text>
        </view>
      </view>
      
      <!-- 商品信息 -->
      <view class="items-section">
        <view class="section-header">
          <text class="section-title">商品信息</text>
        </view>
        <view class="item-card" v-for="item in orderInfo.items" :key="item.id">
          <text class="item-name">{{ item.name }}</text>
          <view class="item-price">
            <text class="item-quantity">×{{ item.quantity }}</text>
            <text class="item-amount">¥{{ item.price }}</text>
          </view>
        </view>
      </view>
      
      <!-- 金额信息 -->
      <view class="amount-section">
        <view class="info-item">
          <text class="info-label">商品金额</text>
          <text class="info-value">¥{{ orderInfo.subtotal }}</text>
        </view>
        <view class="info-item">
          <text class="info-label">配送费</text>
          <text class="info-value">¥{{ orderInfo.deliveryFee }}</text>
        </view>
        <view class="info-item total">
          <text class="info-label">合计</text>
          <text class="info-value total">{{ orderInfo.total }}</text>
        </view>
      </view>
      
      <!-- 买家信息 -->
      <view class="buyer-section">
        <view class="section-header">
          <text class="section-title">买家信息</text>
        </view>
        <view class="info-item">
          <text class="info-label">买家姓名</text>
          <text class="info-value">张先生</text>
        </view>
        <view class="info-item">
          <text class="info-label">联系电话</text>
          <text class="info-value">138****8888</text>
        </view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const orderInfo = ref({
  id: '20260326001',
  time: '2026-03-26 10:30',
  status: '已完成',
  items: [
    {
      id: 1,
      name: '羊肉串',
      quantity: 2,
      price: 30
    },
    {
      id: 2,
      name: '烤鸡翅',
      quantity: 1,
      price: 15
    }
  ],
  subtotal: 45,
  deliveryFee: 0,
  total: '¥45'
})

const goBack = () => {
  uni.navigateBack()
}

onMounted(() => {
  console.log('订单详情页面加载')
  // 这里可以通过uni.getStorageSync获取订单ID并请求详情
  // const orderId = uni.getStorageSync('orderId')
  // fetchOrderDetail(orderId)
})
</script>

<style scoped>
.vendor-page {
  min-height: 100vh;
  background-color: #F8F8F8;
  padding-bottom: 120rpx;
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

.page-content {
  padding: 24rpx;
}

.order-status-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 20rpx;
  padding: 32rpx;
  text-align: center;
  color: white;
  margin-bottom: 24rpx;
  box-shadow: 0 8rpx 24rpx rgba(102, 126, 234, 0.3);
  transition: all 0.3s ease;
}

.order-status-card:hover {
  box-shadow: 0 12rpx 32rpx rgba(102, 126, 234, 0.4);
  transform: translateY(-2rpx);
}

.status-indicator {
  width: 24rpx;
  height: 24rpx;
  border-radius: 50%;
  margin: 0 auto 16rpx;
  box-shadow: 0 0 12rpx rgba(255, 255, 255, 0.5);
}

.status-indicator.completed {
  background: #10b981;
}

.status-indicator.pending {
  background: #f59e0b;
}

.status-indicator.processing {
  background: #3b82f6;
}

.status-text {
  font-size: 32rpx;
  font-weight: bold;
  margin-bottom: 8rpx;
  display: block;
}

.status-time {
  font-size: 22rpx;
  opacity: 0.9;
  display: block;
}

.info-section,
.items-section,
.amount-section,
.buyer-section {
  background: white;
  border-radius: 16rpx;
  margin-bottom: 24rpx;
  box-shadow: 0 4rpx 16rpx rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
  overflow: hidden;
}

.info-section:hover,
.items-section:hover,
.amount-section:hover,
.buyer-section:hover {
  box-shadow: 0 8rpx 24rpx rgba(0, 0, 0, 0.08);
}

.section-header {
  padding: 20rpx 24rpx;
  border-bottom: 1rpx solid #e2e8f0;
}

.section-title {
  font-size: 24rpx;
  font-weight: 500;
  color: #64748b;
}

.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20rpx 24rpx;
  border-bottom: 1rpx solid #f1f5f9;
  transition: all 0.3s ease;
}

.info-item:last-child {
  border-bottom: none;
}

.info-item:hover {
  background: #f8fafc;
}

.info-label {
  font-size: 24rpx;
  color: #64748b;
}

.info-value {
  font-size: 24rpx;
  color: #333;
  font-weight: 500;
}

.info-item.total {
  background: #f8fafc;
  font-weight: bold;
}

.info-item.total .info-label {
  font-weight: bold;
  color: #333;
}

.info-item.total .info-value {
  font-size: 28rpx;
  color: #ef4444;
}

.item-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20rpx 24rpx;
  border-bottom: 1rpx solid #f1f5f9;
  transition: all 0.3s ease;
}

.item-card:last-child {
  border-bottom: none;
}

.item-card:hover {
  background: #f8fafc;
}

.item-name {
  font-size: 24rpx;
  color: #333;
  flex: 1;
}

.item-price {
  display: flex;
  align-items: center;
  gap: 16rpx;
}

.item-quantity {
  font-size: 22rpx;
  color: #64748b;
}

.item-amount {
  font-size: 24rpx;
  font-weight: 500;
  color: #333;
}
</style>