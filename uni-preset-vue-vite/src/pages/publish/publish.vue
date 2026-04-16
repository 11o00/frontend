<template>
  <view class="publish-container">
    <view class="page-header">
      <text class="page-title">发布摊位</text>
    </view>
    <view class="form-container">
      <view class="form-item">
        <text class="form-label">摊位名称</text>
        <input type="text" v-model="formData.name" placeholder="请输入摊位名称" class="form-input" />
      </view>
      <view class="form-item">
        <text class="form-label">摊位描述</text>
        <textarea v-model="formData.description" placeholder="请描述您的摊位" class="form-textarea"></textarea>
      </view>
      <view class="form-item">
        <text class="form-label">摊位位置</text>
        <input type="text" v-model="formData.location" placeholder="请输入摊位位置" class="form-input" />
      </view>
      <view class="form-item">
        <text class="form-label">联系方式</text>
        <input type="text" v-model="formData.contact" placeholder="请输入联系方式" class="form-input" />
      </view>
      <button class="publish-button" :disabled="isSubmitting" @click="handlePublish">
        {{ isSubmitting ? '发布中...' : '发布摊位' }}
      </button>
    </view>
    
    <custom-tabbar />
  </view>
</template>

<script setup>
import { ref, reactive } from 'vue'
import CustomTabbar from '../../components/custom-tabbar.vue'

const isSubmitting = ref(false)
const formData = reactive({
  name: '',
  description: '',
  location: '',
  contact: ''
})

const handlePublish = async () => {
  // 简单验证
  if (!formData.name || !formData.description || !formData.location || !formData.contact) {
    uni.showToast({
      title: '请填写完整信息',
      icon: 'none'
    })
    return
  }

  isSubmitting.value = true

  try {
    // 模拟发布请求
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    uni.showToast({
      title: '发布成功',
      icon: 'success'
    })

    // 重置表单
    Object.keys(formData).forEach(key => {
      formData[key] = ''
    })
  } catch (error) {
    uni.showToast({
      title: '发布失败',
      icon: 'none'
    })
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped>
.publish-container {
  padding: 20rpx;
  padding-bottom: 100rpx;
  background-color: #F8F8F8;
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

.form-container {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.form-item {
  display: flex;
  flex-direction: column;
  gap: 10rpx;
}

.form-label {
  font-size: 26rpx;
  font-weight: bold;
  color: #333;
}

.form-input {
  padding: 15rpx;
  border: 1rpx solid #ddd;
  border-radius: 10rpx;
  font-size: 24rpx;
}

.form-textarea {
  padding: 15rpx;
  border: 1rpx solid #ddd;
  border-radius: 10rpx;
  font-size: 24rpx;
  height: 150rpx;
  resize: none;
}

.publish-button {
  margin-top: 30rpx;
  padding: 20rpx;
  background: #667eea;
  color: white;
  font-size: 28rpx;
  font-weight: bold;
  border-radius: 10rpx;
  border: none;
}
</style>