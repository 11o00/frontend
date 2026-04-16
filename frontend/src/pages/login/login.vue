<template>
  <view class="login-container">
    <view class="logo-section">
      <view class="logo">
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
          <path d="M12 7c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" fill="white" fill-opacity="0.3"/>
          <path d="M8 14l-2 3h12l-2-3H8zm-3 4l-1 2h16l-1-2H5z" fill="white" fill-opacity="0.2"/>
        </svg>
      </view>
      <text class="app-name">觅摊</text>
      <text class="app-slogan">寻觅人间烟火</text>
    </view>

    <view class="form-group">
      <text class="form-label">账号</text>
      <view class="input-wrapper">
        <input 
          class="form-input" 
          v-model="formData.username" 
          placeholder="请输入手机号或邮箱"
          @input="clearError('username')"
        />
        <svg class="input-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
        </svg>
      </view>
      <text v-if="errors.username" class="error-message">{{ errors.username }}</text>
    </view>

    <view class="form-group">
      <text class="form-label">密码</text>
      <view class="input-wrapper">
        <input 
          class="form-input" 
          v-model="formData.password" 
          :password="!showPassword"
          placeholder="请输入密码"
          @input="clearError('password')"
        />
        <svg class="input-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
        </svg>
        <svg class="password-toggle" @click="togglePassword" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path v-if="!showPassword" d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
          <path v-else d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z"/>
        </svg>
      </view>
      <text v-if="errors.password" class="error-message">{{ errors.password }}</text>
    </view>

    <view class="user-type">
      <text class="type-label">登录类型</text>
      <view class="type-options">
        <label class="type-option" :class="{ active: formData.userType === 'user' }" @click="formData.userType = 'user'">
          <text class="option-text">普通用户</text>
        </label>
        <label class="type-option" :class="{ active: formData.userType === 'vendor' }" @click="formData.userType = 'vendor'">
          <text class="option-text">摊主</text>
        </label>
        <label class="type-option" :class="{ active: formData.userType === 'admin' }" @click="formData.userType = 'admin'">
          <text class="option-text">管理员</text>
        </label>
      </view>
    </view>

    <view class="remember-forgot">
      <label class="remember-me">
        <checkbox v-model="formData.rememberMe" color="#667eea" />
        <text>记住我</text>
      </label>
      <text class="forgot-password" @click="goToForgotPassword">忘记密码？</text>
    </view>

    <button class="login-button" :class="{ loading: isLoading }" :disabled="isLoading" @click="handleLogin">
      <text v-if="!isLoading">登录</text>
      <view v-else class="loading-spinner"></view>
    </button>

    <view class="divider">
      <text>其他登录方式</text>
    </view>

    <view class="social-login">
      <button class="social-button" @click="handleWechatLogin">
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path fill="#07c160" d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 0 1 .213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 0 0 .167-.054l1.903-1.114a.864.864 0 0 1 .717-.098 10.16 10.16 0 0 0 2.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178A1.17 1.17 0 0 1 4.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 0 1-1.162 1.178 1.17 1.17 0 0 1-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 0 1 .598.082l1.584.926a.272.272 0 0 0 .14.045c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 0 1-.023-.156.49.49 0 0 1 .201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-6.656-6.088V8.89c-.135-.01-.269-.03-.407-.03zm-2.53 3.274c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.97-.982zm4.844 0c.535 0 .969.44.969.982a.976.976 0 0 1-.969.983.976.976 0 0 1-.969-.983c0-.542.434-.982.969-.982z"/>
        </svg>
      </button>
      <button class="social-button" @click="handleQQLogin">
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path fill="#12b7f5" d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zm6.93 6h-2.95c-.32-1.25-.78-2.45-1.38-3.56 1.84.63 3.37 1.91 4.33 3.56zM12 4.04c.83 1.2 1.48 2.53 1.91 3.96h-3.82c.43-1.43 1.08-2.76 1.91-3.96zM4.26 14C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2 0 .68.06 1.34.14 2H4.26zm.82 2h2.95c.32 1.25.78 2.45 1.38 3.56-1.84-.63-3.37-1.9-4.33-3.56zm2.95-8H5.08c.96-1.66 2.49-2.93 4.33-3.56C8.81 5.55 8.35 6.75 8.03 8zM12 19.96c-.83-1.2-1.48-2.53-1.91-3.96h3.82c-.43 1.43-1.08 2.76-1.91 3.96zM14.34 14H9.66c-.09-.66-.16-1.32-.16-2 0-.68.07-1.35.16-2h4.68c.09.65.16 1.32.16 2 0 .68-.07 1.34-.16 2zm.25 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95c-.96 1.65-2.49 2.93-4.33 3.56zM16.36 14c.08-.66.14-1.32.14-2 0-.68-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2h-3.38z"/>
        </svg>
      </button>
    </view>

    <view class="register-link">
      <text>还没有账号？</text>
      <text class="register-text" @click="goToRegister">立即注册</text>
    </view>

    <view class="success-message" :class="{ show: showSuccess }">
      登录成功！正在跳转...
    </view>
  </view>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useUserStore } from '../../stores/user'

const userStore = useUserStore()

const formData = reactive({
  username: '',
  password: '',
  rememberMe: false,
  userType: 'user' // 默认普通用户
})

const errors = reactive({
  username: '',
  password: ''
})

const showPassword = ref(false)
const isLoading = ref(false)
const showSuccess = ref(false)

const togglePassword = () => {
  showPassword.value = !showPassword.value
}

const clearError = (field) => {
  errors[field] = ''
}

const validateForm = () => {
  let isValid = true

  if (!formData.username.trim()) {
    errors.username = '请输入账号'
    isValid = false
  } else {
    errors.username = ''
  }

  if (!formData.password) {
    errors.password = '请输入密码'
    isValid = false
  } else if (formData.password.length < 6) {
    errors.password = '密码长度不能少于6位'
    isValid = false
  } else {
    errors.password = ''
  }

  return isValid
}

const handleLogin = async () => {
  if (!validateForm()) return

  isLoading.value = true

  try {
    // 管理员账号登录
    if (formData.username === '17866495153' && formData.password === '123456789') {
      if (formData.userType !== 'admin') {
        uni.showToast({
          title: '该账号只能在管理员模式下登录',
          icon: 'none'
        })
        isLoading.value = false
        return
      }
      
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      const adminUserInfo = {
        id: 999,
        username: '17866495153',
        phone: '17866495153',
        nickname: '系统管理员',
        avatar: '/static/logo.png',
        isAdmin: true,
        userType: 'admin'
      }
      
      uni.setStorageSync('token', 'admin-token')
      uni.setStorageSync('userInfo', adminUserInfo)
      userStore.token = 'admin-token'
      userStore.userInfo = adminUserInfo
      
      showSuccess.value = true
      setTimeout(() => {
        uni.navigateTo({ 
          url: '/pages/admin/index/index',
          success: (res) => {
            console.log('管理员登录成功，跳转成功', res)
          },
          fail: (err) => {
            console.log('跳转失败', err)
            uni.showToast({
              title: '跳转失败: ' + err.errMsg,
              icon: 'none'
            })
          }
        })
      }, 1500)
      return
    }
    
    if ((formData.username === '17866495151' && formData.password === '123456789') || (formData.username === '17866495152' && formData.password === '123456789')) {
      // 检查账号类型与登录类型是否匹配
      if ((formData.username === '17866495151' && formData.userType !== 'user') || (formData.username === '17866495152' && formData.userType !== 'vendor')) {
        uni.showToast({
          title: '账号类型与选择的登录类型不匹配',
          icon: 'none'
        })
        isLoading.value = false
        return
      }
      
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // 根据登录类型创建不同的用户信息
      let mockUserInfo
      if (formData.username === '17866495152') {
        // 摊主测试账号
        mockUserInfo = {
          id: 2,
          username: '17866495152',
          phone: '17866495152',
          nickname: '测试摊主',
          avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=street%20food%20stall%20owner&image_size=square',
          isVendor: true,
          userType: 'vendor'
        }
      } else {
        // 普通用户测试账号
        mockUserInfo = {
          id: 1,
          username: '17866495151',
          phone: '17866495151',
          nickname: '测试用户',
          avatar: 'https://example.com/avatar.jpg',
          isVendor: false,
          userType: 'user'
        }
      }
      
      // 同时更新localStorage和Pinia store
      uni.setStorageSync('token', 'test-token')
      uni.setStorageSync('userInfo', mockUserInfo)
      
      // 更新Pinia store状态
      userStore.token = 'test-token'
      userStore.userInfo = mockUserInfo
    } else {
      // 非测试账号登录，需要检查账号类型与登录类型是否匹配
      await userStore.login({
        username: formData.username,
        password: formData.password
      })
      
      // 检查返回的用户类型是否与选择的登录类型匹配
      if (userStore.userInfo && userStore.userInfo.userType && userStore.userInfo.userType !== formData.userType) {
        uni.showToast({
          title: '账号类型与选择的登录类型不匹配',
          icon: 'none'
        })
        // 清除登录状态
        userStore.token = ''
        userStore.userInfo = null
        uni.removeStorageSync('token')
        uni.removeStorageSync('userInfo')
        isLoading.value = false
        return
      }
    }

    showSuccess.value = true
    setTimeout(() => {
      if (formData.userType === 'vendor') {
        // 跳转到摊主端首页
        uni.navigateTo({ 
          url: '/pages/vendor/index/index',
          success: (res) => {
            console.log('跳转成功', res)
          },
          fail: (err) => {
            console.log('跳转失败', err)
            uni.showToast({
              title: '跳转失败: ' + err.errMsg,
              icon: 'none'
            })
          }
        })
      } else if (formData.userType === 'admin') {
        // 跳转到管理员首页
        uni.navigateTo({ 
          url: '/pages/admin/index/index',
          success: (res) => {
            console.log('跳转成功', res)
          },
          fail: (err) => {
            console.log('跳转失败', err)
            uni.showToast({
              title: '跳转失败: ' + err.errMsg,
              icon: 'none'
            })
          }
        })
      } else {
        // 跳转到普通用户首页
        uni.navigateTo({ url: '/pages/index/index' })
      }
    }, 1500)
  } catch (error) {
    uni.showToast({
      title: typeof error === 'object' ? (error.message || error.errMsg || '登录失败') : error || '登录失败',
      icon: 'none'
    })
  } finally {
    isLoading.value = false
  }
}

const handleWechatLogin = async () => {
  try {
    const loginRes = await new Promise((resolve, reject) => {
      uni.login({
        provider: 'weixin',
        success: resolve,
        fail: reject
      })
    })

    if (loginRes.code) {
      uni.showLoading({
        title: '登录中...'
      })

      await userStore.loginWithCode(loginRes.code)

      uni.hideLoading()

      showSuccess.value = true

      setTimeout(() => {
        uni.navigateTo({ url: '/pages/index/index' })
      }, 1500)
    }
  } catch (error) {
    uni.hideLoading()
    uni.showToast({
      title: error.message || '微信登录失败',
      icon: 'none'
    })
  }
}

const handleQQLogin = () => {
  uni.showToast({
    title: 'QQ登录功能开发中',
    icon: 'none'
  })
}

const goToRegister = () => {
  uni.navigateTo({
    url: '/pages/register/register'
  })
}

const goToForgotPassword = () => {
  uni.navigateTo({
    url: '/pages/forgot-password/forgot-password'
  })
}
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  background: linear-gradient(160deg, #0f0c29 0%, #302b63 50%, #24243e 100%);
  padding: 60px 32px;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;
}

.login-container::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle at 30% 40%, rgba(102, 126, 234, 0.15) 0%, transparent 50%),
              radial-gradient(circle at 70% 60%, rgba(118, 75, 162, 0.12) 0%, transparent 50%),
              radial-gradient(circle at 50% 80%, rgba(240, 147, 251, 0.08) 0%, transparent 50%);
  animation: bgFloat 20s ease-in-out infinite;
  z-index: 0;
}

@keyframes bgFloat {
  0%, 100% { transform: translate(0, 0) rotate(0deg); }
  33% { transform: translate(2%, -1%) rotate(1deg); }
  66% { transform: translate(-1%, 1%) rotate(-1deg); }
}

.login-container > * {
  position: relative;
  z-index: 1;
}

.logo-section {
  text-align: center;
  margin-bottom: 48px;
}

.logo {
  width: 88px;
  height: 88px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
  border-radius: 24px;
  margin: 0 auto 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 12px 40px rgba(102, 126, 234, 0.5),
              0 0 80px rgba(118, 75, 162, 0.2);
  animation: logoFloat 3s ease-in-out infinite;
}

@keyframes logoFloat {
  0%, 100% {
    transform: translateY(0);
    box-shadow: 0 12px 40px rgba(102, 126, 234, 0.5), 0 0 80px rgba(118, 75, 162, 0.2);
  }
  50% {
    transform: translateY(-8px);
    box-shadow: 0 20px 50px rgba(102, 126, 234, 0.6), 0 0 100px rgba(118, 75, 162, 0.3);
  }
}

.logo svg {
  width: 48px;
  height: 48px;
  fill: white;
}

.app-name {
  font-size: 36px;
  font-weight: 800;
  color: white;
  margin-bottom: 8px;
  display: block;
  letter-spacing: 4px;
  text-shadow: 0 2px 20px rgba(102, 126, 234, 0.5);
}

.app-slogan {
  font-size: 15px;
  color: rgba(255, 255, 255, 0.6);
  display: block;
  letter-spacing: 6px;
  font-weight: 300;
}

.form-group {
  margin-bottom: 24px;
}

.form-label {
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 10px;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.form-input {
  width: 100%;
  padding: 18px 16px 18px 52px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 16px;
  font-size: 16px;
  background: rgba(255, 255, 255, 0.06);
  color: white;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  backdrop-filter: blur(10px);
}

.form-input::placeholder {
  color: rgba(255, 255, 255, 0.3);
}

.form-input:focus {
  outline: none;
  border-color: rgba(102, 126, 234, 0.6);
  background: rgba(255, 255, 255, 0.1);
  box-shadow: 0 0 0 4px rgba(102, 126, 234, 0.15),
              0 8px 32px rgba(102, 126, 234, 0.1);
}

.input-icon {
  position: absolute;
  left: 18px;
  width: 20px;
  height: 20px;
  fill: rgba(255, 255, 255, 0.4);
  transition: fill 0.3s;
}

.form-input:focus ~ .input-icon,
.input-wrapper:focus-within .input-icon {
  fill: rgba(102, 126, 234, 0.8);
}

.password-toggle {
  position: absolute;
  right: 18px;
  width: 20px;
  height: 20px;
  fill: rgba(255, 255, 255, 0.4);
  cursor: pointer;
  transition: fill 0.3s;
}

.password-toggle:hover {
  fill: rgba(255, 255, 255, 0.7);
}

.error-message {
  color: #ff6b9d;
  font-size: 12px;
  margin-top: 8px;
  display: block;
  animation: shake 0.5s;
  text-shadow: 0 0 10px rgba(255, 107, 157, 0.3);
}

@keyframes shake {
  0%, 100% { transform: translateX(0); }
  25% { transform: translateX(-5px); }
  75% { transform: translateX(5px); }
}

.user-type {
  margin-bottom: 28px;
}

.type-label {
  display: block;
  font-size: 13px;
  font-weight: 600;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 14px;
  letter-spacing: 1px;
  text-transform: uppercase;
}

.type-options {
  display: flex;
  gap: 12px;
}

.type-option {
  flex: 1;
  padding: 14px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 14px;
  text-align: center;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  backdrop-filter: blur(10px);
  cursor: pointer;
}

.type-option:hover {
  background: rgba(255, 255, 255, 0.08);
  border-color: rgba(255, 255, 255, 0.15);
}

.type-option.active {
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.25) 0%, rgba(118, 75, 162, 0.25) 100%);
  border-color: rgba(102, 126, 234, 0.5);
  box-shadow: 0 4px 20px rgba(102, 126, 234, 0.2),
              inset 0 1px 0 rgba(255, 255, 255, 0.1);
}

.option-text {
  font-size: 15px;
  color: white;
  font-weight: 500;
}

.remember-forgot {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 32px;
}

.remember-me {
  display: flex;
  align-items: center;
  gap: 8px;
}

.remember-me text {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.6);
}

.forgot-password {
  font-size: 13px;
  color: rgba(102, 126, 234, 0.8);
  font-weight: 500;
  transition: color 0.3s;
}

.forgot-password:hover {
  color: rgba(102, 126, 234, 1);
}

.login-button {
  width: 100%;
  padding: 18px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 16px;
  font-size: 17px;
  font-weight: 700;
  letter-spacing: 2px;
  box-shadow: 0 8px 32px rgba(102, 126, 234, 0.4),
              0 2px 8px rgba(0, 0, 0, 0.2);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
}

.login-button::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.15), transparent);
  transition: left 0.5s;
}

.login-button:hover::before {
  left: 100%;
}

.login-button:active {
  transform: scale(0.98);
  box-shadow: 0 4px 16px rgba(102, 126, 234, 0.4);
}

.login-button:disabled {
  opacity: 0.6;
}

.login-button.loading {
  opacity: 0.8;
}

.loading-spinner {
  width: 22px;
  height: 22px;
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-top-color: white;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin: 0 auto;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.divider {
  display: flex;
  align-items: center;
  margin: 36px 0;
  color: rgba(255, 255, 255, 0.3);
  font-size: 13px;
  letter-spacing: 1px;
}

.divider::before,
.divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.15), transparent);
}

.divider text {
  padding: 0 20px;
}

.social-login {
  display: flex;
  justify-content: center;
  gap: 24px;
}

.social-button {
  width: 60px;
  height: 60px;
  border-radius: 18px;
  border: 1px solid rgba(255, 255, 255, 0.08);
  background: rgba(255, 255, 255, 0.04);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  backdrop-filter: blur(10px);
}

.social-button:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.2);
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
}

.social-button:active {
  transform: scale(0.95);
}

.social-button svg {
  width: 28px;
  height: 28px;
}

.register-link {
  text-align: center;
  margin-top: 32px;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.5);
}

.register-text {
  color: rgba(102, 126, 234, 0.9);
  font-weight: 600;
  margin-left: 4px;
  transition: color 0.3s;
}

.register-text:hover {
  color: rgba(102, 126, 234, 1);
}

.success-message {
  position: fixed;
  top: 20px;
  left: 50%;
  transform: translateX(-50%) translateY(-100px);
  background: linear-gradient(135deg, #10b981, #059669);
  color: white;
  padding: 16px 32px;
  border-radius: 16px;
  box-shadow: 0 12px 40px rgba(16, 185, 129, 0.4);
  z-index: 1000;
  transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 1px;
  backdrop-filter: blur(10px);
}

.success-message.show {
  transform: translateX(-50%) translateY(0);
}
</style>
