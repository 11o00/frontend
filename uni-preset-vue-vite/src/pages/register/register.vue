<template>
  <view class="register-container">
    <view class="logo-section">
      <view class="logo">
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
          <path d="M12 7c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" fill="white" fill-opacity="0.3"/>
          <path d="M8 14l-2 3h12l-2-3H8zm-3 4l-1 2h16l-1-2H5z" fill="white" fill-opacity="0.2"/>
        </svg>
      </view>
      <text class="app-name">注册账号</text>
      <text class="app-slogan">加入觅摊，开启美食之旅</text>
    </view>

    <view class="form-group">
      <text class="form-label">手机号</text>
      <view class="input-wrapper">
        <input 
          class="form-input" 
          v-model="formData.phone" 
          type="number"
          placeholder="请输入手机号"
          maxlength="11"
          @input="clearError('phone')"
        />
        <svg class="input-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
        </svg>
      </view>
      <text v-if="errors.phone" class="error-message">{{ errors.phone }}</text>
    </view>

    <view class="form-group">
      <text class="form-label">验证码</text>
      <view class="input-wrapper code-wrapper">
        <input 
          class="form-input code-input" 
          v-model="formData.code" 
          type="number"
          placeholder="请输入验证码"
          maxlength="6"
          @input="clearError('code')"
        />
        <svg class="input-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
        </svg>
        <button 
          class="code-button" 
          :disabled="codeButton.disabled"
          @click="sendCode"
        >
          {{ codeButton.text }}
        </button>
      </view>
      <text v-if="errors.code" class="error-message">{{ errors.code }}</text>
    </view>

    <view class="form-group">
      <text class="form-label">密码</text>
      <view class="input-wrapper">
        <input 
          class="form-input" 
          v-model="formData.password" 
          :password="!showPassword"
          placeholder="请设置密码（6-20位）"
          @input="clearError('password')"
        />
        <svg class="input-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
        </svg>
        <svg class="password-toggle" @click="showPassword = !showPassword" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path v-if="!showPassword" d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
          <path v-else d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z"/>
        </svg>
      </view>
      <text v-if="errors.password" class="error-message">{{ errors.password }}</text>
    </view>

    <view class="form-group">
      <text class="form-label">确认密码</text>
      <view class="input-wrapper">
        <input 
          class="form-input" 
          v-model="formData.confirmPassword" 
          :password="!showConfirmPassword"
          placeholder="请再次输入密码"
          @input="clearError('confirmPassword')"
        />
        <svg class="input-icon" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z"/>
        </svg>
        <svg class="password-toggle" @click="showConfirmPassword = !showConfirmPassword" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path v-if="!showConfirmPassword" d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>
          <path v-else d="M12 7c2.76 0 5 2.24 5 5 0 .65-.13 1.26-.36 1.83l2.92 2.92c1.51-1.26 2.7-2.89 3.43-4.75-1.73-4.39-6-7.5-11-7.5-1.4 0-2.74.25-3.98.7l2.16 2.16C10.74 7.13 11.35 7 12 7zM2 4.27l2.28 2.28.46.46C3.08 8.3 1.78 10.02 1 12c1.73 4.39 6 7.5 11 7.5 1.55 0 3.03-.3 4.38-.84l.42.42L19.73 22 21 20.73 3.27 3 2 4.27zM7.53 9.8l1.55 1.55c-.05.21-.08.43-.08.65 0 1.66 1.34 3 3 3 .22 0 .44-.03.65-.08l1.55 1.55c-.67.33-1.41.53-2.2.53-2.76 0-5-2.24-5-5 0-.79.2-1.53.53-2.2zm4.31-.78l3.15 3.15.02-.16c0-1.66-1.34-3-3-3l-.17.01z"/>
        </svg>
      </view>
      <text v-if="errors.confirmPassword" class="error-message">{{ errors.confirmPassword }}</text>
    </view>

    <view class="agreement">
      <checkbox-group @change="handleAgreeChange">
        <checkbox :value="'agree'" :checked="formData.agree" color="#667eea" />
      </checkbox-group>
      <text class="agreement-text">
        我已阅读并同意
        <text class="link">《用户协议》</text>
        和
        <text class="link">《隐私政策》</text>
      </text>
    </view>

    <button class="register-button" :class="{ loading: isLoading }" :disabled="isLoading" @click="handleRegister">
      <text v-if="!isLoading">注册</text>
      <view v-else class="loading-spinner"></view>
    </button>

    <view class="login-link">
      <text>已有账号？</text>
      <text class="login-text" @click="goToLogin">立即登录</text>
    </view>
  </view>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useUserStore } from '../../stores/user'

const userStore = useUserStore()

const formData = reactive({
  phone: '',
  code: '',
  password: '',
  confirmPassword: '',
  agree: false
})

const errors = reactive({
  phone: '',
  code: '',
  password: '',
  confirmPassword: ''
})

const showPassword = ref(false)
const showConfirmPassword = ref(false)
const isLoading = ref(false)

const codeButton = reactive({
  text: '获取验证码',
  disabled: false,
  countdown: 60
})

const handleAgreeChange = (e) => {
  formData.agree = e.detail.value.length > 0
}

const clearError = (field) => {
  errors[field] = ''
}

const validatePhone = (phone) => {
  return /^1[3-9]\d{9}$/.test(phone)
}

const sendCode = async () => {
  if (!formData.phone) {
    errors.phone = '请输入手机号'
    return
  }

  if (!validatePhone(formData.phone)) {
    errors.phone = '手机号格式不正确'
    return
  }

  codeButton.disabled = true
  codeButton.text = '发送中...'

  try {
    // 测试模式：使用测试手机号
    if (formData.phone === '17866495151') {
      // 模拟发送成功
      await new Promise(resolve => setTimeout(resolve, 1000))
      uni.showToast({
        title: '验证码已发送（测试模式）',
        icon: 'success'
      })
    } else {
      // 真实API调用
      await userStore.sendSmsCode(formData.phone, 'register')
      uni.showToast({
        title: '验证码已发送',
        icon: 'success'
      })
    }

    const timer = setInterval(() => {
      codeButton.countdown--
      codeButton.text = `${codeButton.countdown}秒后重试`
      
      if (codeButton.countdown <= 0) {
        clearInterval(timer)
        codeButton.text = '获取验证码'
        codeButton.disabled = false
        codeButton.countdown = 60
      }
    }, 1000)
  } catch (error) {
    codeButton.disabled = false
    codeButton.text = '获取验证码'
    uni.showToast({
      title: typeof error === 'object' ? (error.message || error.errMsg || '发送失败') : error || '发送失败',
      icon: 'none'
    })
  }
}

const validateForm = () => {
  let isValid = true

  if (!formData.phone) {
    errors.phone = '请输入手机号'
    isValid = false
  } else if (!validatePhone(formData.phone)) {
    errors.phone = '手机号格式不正确'
    isValid = false
  }

  if (!formData.code) {
    errors.code = '请输入验证码'
    isValid = false
  } else if (formData.code.length !== 6) {
    errors.code = '验证码为6位数字'
    isValid = false
  }

  if (!formData.password) {
    errors.password = '请设置密码'
    isValid = false
  } else if (formData.password.length < 6 || formData.password.length > 20) {
    errors.password = '密码长度为6-20位'
    isValid = false
  }

  if (!formData.confirmPassword) {
    errors.confirmPassword = '请确认密码'
    isValid = false
  } else if (formData.password !== formData.confirmPassword) {
    errors.confirmPassword = '两次密码不一致'
    isValid = false
  }

  if (!formData.agree) {
    uni.showToast({
      title: '请同意用户协议',
      icon: 'none'
    })
    isValid = false
  }

  return isValid
}

const handleRegister = async () => {
  if (!validateForm()) return

  isLoading.value = true

  try {
    // 测试模式
    if (formData.phone === '17866495151' && formData.code === '123456') {
      // 模拟注册成功
      await new Promise(resolve => setTimeout(resolve, 1500))
      uni.showToast({
        title: '注册成功（测试模式）',
        icon: 'success'
      })
    } else {
      // 真实API调用
      await userStore.register({
        phone: formData.phone,
        code: formData.code,
        password: formData.password
      })
      uni.showToast({
        title: '注册成功',
        icon: 'success'
      })
    }

    setTimeout(() => {
      uni.redirectTo({
        url: '/pages/login/login'
      })
    }, 1500)
  } catch (error) {
    uni.showToast({
      title: typeof error === 'object' ? (error.message || error.errMsg || '注册失败') : error || '注册失败',
      icon: 'none'
    })
  } finally {
    isLoading.value = false
  }
}

const goToLogin = () => {
  uni.redirectTo({
    url: '/pages/login/login'
  })
}
</script>

<style scoped>
.register-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 40px 32px;
  display: flex;
  flex-direction: column;
}

.logo-section {
  text-align: center;
  margin-bottom: 32px;
}

.logo {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 20px;
  margin: 0 auto 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 24px rgba(102, 126, 234, 0.4);
}

.logo svg {
  width: 48px;
  height: 48px;
  fill: white;
}

.app-name {
  font-size: 28px;
  font-weight: 700;
  color: white;
  margin-bottom: 8px;
  display: block;
}

.app-slogan {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.8);
  display: block;
}

.form-group {
  margin-bottom: 24px;
}

.form-label {
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 8px;
}

.input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.form-input {
  width: 100%;
  padding: 16px 16px 16px 48px;
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  font-size: 16px;
  background: rgba(255, 255, 255, 0.1);
  color: white;
  transition: all 0.3s;
}

.form-input::placeholder {
  color: rgba(255, 255, 255, 0.5);
}

.form-input:focus {
  outline: none;
  border-color: rgba(255, 255, 255, 0.5);
  background: rgba(255, 255, 255, 0.15);
}

.input-icon {
  position: absolute;
  left: 16px;
  width: 20px;
  height: 20px;
  fill: rgba(255, 255, 255, 0.6);
}

.password-toggle {
  position: absolute;
  right: 16px;
  width: 20px;
  height: 20px;
  fill: rgba(255, 255, 255, 0.6);
}

.code-wrapper {
  position: relative;
}

.code-input {
  padding-right: 120px;
}

.code-button {
  position: absolute;
  right: 8px;
  padding: 8px 16px;
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 14px;
  white-space: nowrap;
}

.code-button:disabled {
  opacity: 0.6;
}

.error-message {
  color: #ff6b6b;
  font-size: 12px;
  margin-top: 8px;
  display: block;
}

.agreement {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  margin-bottom: 24px;
}

.agreement-text {
  font-size: 13px;
  color: rgba(255, 255, 255, 0.8);
  line-height: 1.5;
}

.link {
  color: white;
  text-decoration: underline;
}

.register-button {
  width: 100%;
  padding: 16px;
  background: white;
  color: #667eea;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.2);
  transition: all 0.3s;
}

.register-button:active {
  transform: scale(0.98);
}

.register-button:disabled {
  opacity: 0.7;
}

.loading-spinner {
  width: 20px;
  height: 20px;
  border: 2px solid rgba(102, 126, 234, 0.3);
  border-top-color: #667eea;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin: 0 auto;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.login-link {
  text-align: center;
  margin-top: 24px;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.8);
}

.login-text {
  color: white;
  font-weight: 600;
  margin-left: 4px;
}
</style>
