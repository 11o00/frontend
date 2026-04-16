<template>
  <view class="admin-dashboard">
    <!-- 顶部导航栏 -->
    <view class="admin-header">
      <view class="header-left">
        <view class="logo-section">
          <view class="admin-logo">🎯</view>
          <text class="admin-title">觅摊管理平台</text>
        </view>
      </view>
      <view class="header-right">
        <view class="notification-icon" @click="showNotifications">
          <text class="icon">🔔</text>
          <view v-if="unreadCount > 0" class="badge">{{ unreadCount }}</view>
        </view>
        <view class="admin-info">
          <image class="admin-avatar" src="/static/logo.png" mode="aspectFill"></image>
          <text class="admin-name">管理员</text>
        </view>
      </view>
    </view>

    <!-- 侧边栏导航 -->
    <view class="admin-sidebar">
      <view class="sidebar-menu">
        <view 
          class="menu-item" 
          :class="{ active: currentMenu === 'dashboard' }"
          @click="switchMenu('dashboard')"
        >
          <text class="menu-icon">📊</text>
          <text class="menu-text">数据概览</text>
        </view>
        <view 
          class="menu-item" 
          :class="{ active: currentMenu === 'users' }"
          @click="switchMenu('users')"
        >
          <text class="menu-icon">👥</text>
          <text class="menu-text">用户管理</text>
        </view>
        <view 
          class="menu-item" 
          :class="{ active: currentMenu === 'vendors' }"
          @click="switchMenu('vendors')"
        >
          <text class="menu-icon">🏪</text>
          <text class="menu-text">摊主管理</text>
        </view>
        <view 
          class="menu-item" 
          :class="{ active: currentMenu === 'stalls' }"
          @click="switchMenu('stalls')"
        >
          <text class="menu-icon">📍</text>
          <text class="menu-text">摊位管理</text>
        </view>
        <view 
          class="menu-item" 
          :class="{ active: currentMenu === 'reviews' }"
          @click="switchMenu('reviews')"
        >
          <text class="menu-icon">⭐</text>
          <text class="menu-text">评价管理</text>
        </view>
        <view 
          class="menu-item" 
          :class="{ active: currentMenu === 'settings' }"
          @click="switchMenu('settings')"
        >
          <text class="menu-icon">⚙️</text>
          <text class="menu-text">系统设置</text>
        </view>
      </view>
    </view>

    <!-- 主内容区域 -->
    <view class="admin-main">
      <!-- 页面标题 -->
      <view class="page-header">
        <text class="page-title">系统设置</text>
        <text class="page-desc">管理平台系统配置和参数设置</text>
      </view>

      <!-- 设置选项卡 -->
      <view class="settings-tabs">
        <view 
          class="tab-item" 
          :class="{ active: activeTab === 'basic' }"
          @click="activeTab = 'basic'"
        >
          基本设置
        </view>
        <view 
          class="tab-item" 
          :class="{ active: activeTab === 'security' }"
          @click="activeTab = 'security'"
        >
          安全设置
        </view>
        <view 
          class="tab-item" 
          :class="{ active: activeTab === 'notification' }"
          @click="activeTab = 'notification'"
        >
          通知设置
        </view>
        <view 
          class="tab-item" 
          :class="{ active: activeTab === 'system' }"
          @click="activeTab = 'system'"
        >
          系统管理
        </view>
      </view>

      <!-- 基本设置 -->
      <view v-if="activeTab === 'basic'" class="settings-content">
        <view class="settings-card">
          <view class="card-header">
            <text class="card-title">平台信息</text>
          </view>
          <view class="card-body">
            <view class="form-item">
              <text class="form-label">平台名称</text>
              <input 
                v-model="platformSettings.name" 
                class="form-input"
                placeholder="请输入平台名称"
              />
            </view>
            <view class="form-item">
              <text class="form-label">平台描述</text>
              <textarea 
                v-model="platformSettings.description" 
                class="form-textarea"
                placeholder="请输入平台描述"
                rows="3"
              ></textarea>
            </view>
            <view class="form-item">
              <text class="form-label">联系邮箱</text>
              <input 
                v-model="platformSettings.email" 
                class="form-input"
                placeholder="请输入联系邮箱"
                type="email"
              />
            </view>
            <view class="form-item">
              <text class="form-label">联系电话</text>
              <input 
                v-model="platformSettings.phone" 
                class="form-input"
                placeholder="请输入联系电话"
                type="tel"
              />
            </view>
          </view>
        </view>

        <view class="settings-card">
          <view class="card-header">
            <text class="card-title">上传设置</text>
          </view>
          <view class="card-body">
            <view class="form-item">
              <text class="form-label">最大上传文件大小</text>
              <input 
                v-model="uploadSettings.maxSize" 
                class="form-input"
                placeholder="请输入最大上传文件大小（MB）"
                type="number"
              />
            </view>
            <view class="form-item">
              <text class="form-label">允许的文件类型</text>
              <input 
                v-model="uploadSettings.allowedTypes" 
                class="form-input"
                placeholder="请输入允许的文件类型，用逗号分隔"
              />
            </view>
          </view>
        </view>
      </view>

      <!-- 安全设置 -->
      <view v-if="activeTab === 'security'" class="settings-content">
        <view class="settings-card">
          <view class="card-header">
            <text class="card-title">账户安全</text>
          </view>
          <view class="card-body">
            <view class="form-item">
              <text class="form-label">密码强度要求</text>
              <view class="form-select">
                <text class="select-text">{{ securitySettings.passwordStrength }}</text>
                <text class="select-arrow">▼</text>
              </view>
            </view>
            <view class="form-item">
              <text class="form-label">登录尝试次数限制</text>
              <input 
                v-model="securitySettings.loginAttempts" 
                class="form-input"
                placeholder="请输入登录尝试次数限制"
                type="number"
              />
            </view>
            <view class="form-item">
              <text class="form-label">会话超时时间</text>
              <input 
                v-model="securitySettings.sessionTimeout" 
                class="form-input"
                placeholder="请输入会话超时时间（分钟）"
                type="number"
              />
            </view>
          </view>
        </view>

        <view class="settings-card">
          <view class="card-header">
            <text class="card-title">API安全</text>
          </view>
          <view class="card-body">
            <view class="form-item">
              <text class="form-label">API密钥</text>
              <input 
                v-model="securitySettings.apiKey" 
                class="form-input"
                placeholder="请输入API密钥"
              />
              <button class="generate-btn" @click="generateApiKey">生成密钥</button>
            </view>
            <view class="form-item">
              <text class="form-label">API访问限制</text>
              <input 
                v-model="securitySettings.apiRateLimit" 
                class="form-input"
                placeholder="请输入API访问限制（次/分钟）"
                type="number"
              />
            </view>
          </view>
        </view>
      </view>

      <!-- 通知设置 -->
      <view v-if="activeTab === 'notification'" class="settings-content">
        <view class="settings-card">
          <view class="card-header">
            <text class="card-title">邮件通知</text>
          </view>
          <view class="card-body">
            <view class="form-item">
              <text class="form-label">SMTP服务器</text>
              <input 
                v-model="notificationSettings.smtpServer" 
                class="form-input"
                placeholder="请输入SMTP服务器地址"
              />
            </view>
            <view class="form-item">
              <text class="form-label">SMTP端口</text>
              <input 
                v-model="notificationSettings.smtpPort" 
                class="form-input"
                placeholder="请输入SMTP端口"
                type="number"
              />
            </view>
            <view class="form-item">
              <text class="form-label">发件人邮箱</text>
              <input 
                v-model="notificationSettings.senderEmail" 
                class="form-input"
                placeholder="请输入发件人邮箱"
                type="email"
              />
            </view>
            <view class="form-item">
              <text class="form-label">SMTP密码</text>
              <input 
                v-model="notificationSettings.smtpPassword" 
                class="form-input"
                placeholder="请输入SMTP密码"
                type="password"
              />
            </view>
          </view>
        </view>

        <view class="settings-card">
          <view class="card-header">
            <text class="card-title">系统通知</text>
          </view>
          <view class="card-body">
            <view class="form-item checkbox">
              <checkbox v-model="notificationSettings.enableEmailNotifications"></checkbox>
              <text class="checkbox-label">启用邮件通知</text>
            </view>
            <view class="form-item checkbox">
              <checkbox v-model="notificationSettings.enableSmsNotifications"></checkbox>
              <text class="checkbox-label">启用短信通知</text>
            </view>
            <view class="form-item checkbox">
              <checkbox v-model="notificationSettings.enableSystemNotifications"></checkbox>
              <text class="checkbox-label">启用系统内通知</text>
            </view>
          </view>
        </view>
      </view>

      <!-- 系统管理 -->
      <view v-if="activeTab === 'system'" class="settings-content">
        <view class="settings-card">
          <view class="card-header">
            <text class="card-title">系统信息</text>
          </view>
          <view class="card-body">
            <view class="info-item">
              <text class="info-label">系统版本</text>
              <text class="info-value">{{ systemInfo.version }}</text>
            </view>
            <view class="info-item">
              <text class="info-label">最后更新</text>
              <text class="info-value">{{ systemInfo.lastUpdate }}</text>
            </view>
            <view class="info-item">
              <text class="info-label">服务器状态</text>
              <text class="info-value status online">在线</text>
            </view>
            <view class="info-item">
              <text class="info-label">数据库状态</text>
              <text class="info-value status online">正常</text>
            </view>
          </view>
        </view>

        <view class="settings-card">
          <view class="card-header">
            <text class="card-title">系统维护</text>
          </view>
          <view class="card-body">
            <button class="maintenance-btn" @click="backupDatabase">备份数据库</button>
            <button class="maintenance-btn" @click="clearCache">清理缓存</button>
            <button class="maintenance-btn danger" @click="restartSystem">重启系统</button>
          </view>
        </view>
      </view>

      <!-- 保存按钮 -->
      <view class="save-section">
        <button class="save-btn" @click="saveSettings">保存设置</button>
      </view>
    </view>
  </view>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const currentMenu = ref('settings')
const unreadCount = ref(5)
const activeTab = ref('basic')

// 平台设置
const platformSettings = ref({
  name: '觅摊管理平台',
  description: '一站式摊位管理解决方案',
  email: 'admin@mitan.com',
  phone: '13800138000'
})

// 上传设置
const uploadSettings = ref({
  maxSize: 10,
  allowedTypes: 'jpg,png,jpeg,gif,mp4,mp3'
})

// 安全设置
const securitySettings = ref({
  passwordStrength: '中',
  loginAttempts: 5,
  sessionTimeout: 30,
  apiKey: 'api_key_123456',
  apiRateLimit: 100
})

// 通知设置
const notificationSettings = ref({
  smtpServer: 'smtp.mitan.com',
  smtpPort: 587,
  senderEmail: 'noreply@mitan.com',
  smtpPassword: 'password123',
  enableEmailNotifications: true,
  enableSmsNotifications: false,
  enableSystemNotifications: true
})

// 系统信息
const systemInfo = ref({
  version: '1.0.0',
  lastUpdate: '2026-03-26 10:00:00'
})

// 切换菜单
const switchMenu = (menu) => {
  if (menu === 'dashboard') {
    uni.navigateTo({ url: '/pages/admin/index/index' })
  } else if (menu === 'users') {
    uni.navigateTo({ url: '/pages/admin/users/users' })
  } else if (menu === 'vendors') {
    uni.navigateTo({ url: '/pages/admin/vendors/vendors' })
  } else if (menu === 'stalls') {
    uni.navigateTo({ url: '/pages/admin/stalls/stalls' })
  } else if (menu === 'reviews') {
    uni.navigateTo({ url: '/pages/admin/reviews/reviews' })
  }
}

// 生成API密钥
const generateApiKey = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  let apiKey = 'api_key_'
  for (let i = 0; i < 12; i++) {
    apiKey += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  securitySettings.value.apiKey = apiKey
  uni.showToast({ title: 'API密钥已生成', icon: 'success' })
}

// 备份数据库
const backupDatabase = () => {
  uni.showToast({ title: '数据库备份中...', icon: 'loading' })
  setTimeout(() => {
    uni.showToast({ title: '数据库备份成功', icon: 'success' })
  }, 1500)
}

// 清理缓存
const clearCache = () => {
  uni.showToast({ title: '缓存清理中...', icon: 'loading' })
  setTimeout(() => {
    uni.showToast({ title: '缓存清理成功', icon: 'success' })
  }, 1000)
}

// 重启系统
const restartSystem = () => {
  uni.showModal({
    title: '重启系统',
    content: '确定要重启系统吗？重启过程中系统将暂时不可用。',
    success: (res) => {
      if (res.confirm) {
        uni.showToast({ title: '系统重启中...', icon: 'loading' })
        setTimeout(() => {
          uni.showToast({ title: '系统重启成功', icon: 'success' })
        }, 2000)
      }
    }
  })
}

// 保存设置
const saveSettings = () => {
  uni.showToast({ title: '设置保存中...', icon: 'loading' })
  setTimeout(() => {
    uni.showToast({ title: '设置保存成功', icon: 'success' })
  }, 1000)
}

// 显示通知
const showNotifications = () => {
  uni.showToast({ title: '暂无新通知', icon: 'none' })
}

onMounted(() => {
  console.log('系统设置页面加载')
})
</script>

<style scoped>
.admin-dashboard {
  min-height: 100vh;
  background: #f5f7fa;
  display: flex;
  flex-direction: column;
}

/* 顶部导航栏 */
.admin-header {
  height: 64px;
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
}

.header-left {
  display: flex;
  align-items: center;
}

.logo-section {
  display: flex;
  align-items: center;
  gap: 12px;
}

.admin-logo {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
}

.admin-title {
  font-size: 20px;
  font-weight: 600;
  color: #333;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.notification-icon {
  position: relative;
  padding: 8px;
  cursor: pointer;
}

.notification-icon .icon {
  font-size: 20px;
}

.badge {
  position: absolute;
  top: 4px;
  right: 4px;
  background: #ff4757;
  color: white;
  font-size: 12px;
  padding: 2px 6px;
  border-radius: 10px;
  min-width: 18px;
  text-align: center;
}

.admin-info {
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}

.admin-avatar {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 2px solid #e2e8f0;
}

.admin-name {
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

/* 侧边栏 */
.admin-sidebar {
  width: 200px;
  background: white;
  box-shadow: 2px 0 8px rgba(0, 0, 0, 0.1);
  position: fixed;
  top: 64px;
  left: 0;
  bottom: 0;
  z-index: 999;
}

.sidebar-menu {
  padding: 20px 0;
}

.menu-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 20px;
  margin: 4px 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.menu-item:hover {
  background: #f8fafc;
}

.menu-item.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.menu-icon {
  font-size: 18px;
  width: 24px;
  text-align: center;
}

.menu-text {
  font-size: 14px;
  font-weight: 500;
}

/* 主内容区域 */
.admin-main {
  margin-left: 200px;
  margin-top: 64px;
  padding: 24px;
  min-height: calc(100vh - 64px);
}

/* 页面标题 */
.page-header {
  margin-bottom: 24px;
}

.page-title {
  font-size: 24px;
  font-weight: 700;
  color: #333;
  display: block;
  margin-bottom: 8px;
}

.page-desc {
  font-size: 14px;
  color: #64748b;
}

/* 设置选项卡 */
.settings-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}

.tab-item {
  padding: 10px 20px;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 14px;
  color: #64748b;
  cursor: pointer;
  transition: all 0.3s ease;
}

.tab-item:hover {
  border-color: #667eea;
  color: #667eea;
}

.tab-item.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border-color: #667eea;
}

/* 设置内容 */
.settings-content {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 32px;
}

/* 设置卡片 */
.settings-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  overflow: hidden;
}

.card-header {
  padding: 16px 20px;
  border-bottom: 1px solid #e2e8f0;
  background: #f8fafc;
}

.card-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.card-body {
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

/* 表单项目 */
.form-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-item.checkbox {
  flex-direction: row;
  align-items: center;
}

.form-label {
  font-size: 14px;
  font-weight: 500;
  color: #333;
}

.form-input {
  padding: 10px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 14px;
  color: #333;
  background: #f8fafc;
}

.form-input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.form-textarea {
  padding: 10px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 14px;
  color: #333;
  background: #f8fafc;
  resize: vertical;
  min-height: 80px;
}

.form-textarea:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.form-select {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  background: white;
  cursor: pointer;
}

.select-text {
  flex: 1;
  font-size: 14px;
  color: #333;
}

.select-arrow {
  font-size: 12px;
  color: #64748b;
}

.checkbox-label {
  font-size: 14px;
  color: #333;
  margin-left: 8px;
}

/* 信息项目 */
.info-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 0;
  border-bottom: 1px solid #f1f5f9;
}

.info-item:last-child {
  border-bottom: none;
}

.info-label {
  font-size: 14px;
  color: #64748b;
}

.info-value {
  font-size: 14px;
  color: #333;
  font-weight: 500;
}

.info-value.status {
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.info-value.status.online {
  background: rgba(16, 185, 129, 0.1);
  color: #10b981;
}

.info-value.status.offline {
  background: rgba(239, 68, 68, 0.1);
  color: #ef4444;
}

/* 按钮 */
.generate-btn {
  padding: 6px 12px;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 12px;
  color: #667eea;
  cursor: pointer;
  transition: all 0.3s ease;
  align-self: flex-start;
}

.generate-btn:hover {
  background: #667eea;
  color: white;
  border-color: #667eea;
}

.maintenance-btn {
  padding: 10px 20px;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  font-size: 14px;
  color: #333;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-right: 12px;
  margin-bottom: 12px;
}

.maintenance-btn:hover {
  border-color: #667eea;
  color: #667eea;
}

.maintenance-btn.danger {
  border-color: #ef4444;
  color: #ef4444;
}

.maintenance-btn.danger:hover {
  background: #ef4444;
  color: white;
}

/* 保存按钮 */
.save-section {
  display: flex;
  justify-content: flex-end;
  margin-top: 24px;
}

.save-btn {
  padding: 12px 24px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.save-btn:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
}

/* 响应式设计 */
@media (max-width: 768px) {
  .admin-sidebar {
    width: 60px;
  }
  
  .admin-main {
    margin-left: 60px;
  }
  
  .menu-text {
    display: none;
  }
  
  .settings-tabs {
    flex-direction: column;
  }
  
  .tab-item {
    width: 100%;
    text-align: center;
  }
  
  .maintenance-btn {
    width: 100%;
    margin-right: 0;
  }
}
</style>