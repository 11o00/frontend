const whiteList = [
  '/pages/login/login',
  '/pages/register/register',
  '/pages/forgot-password/forgot-password'
]

export function setupInterceptor() {
  const list = ['navigateTo', 'redirectTo', 'reLaunch', 'switchTab', 'navigateBack']
  
  list.forEach(item => {
    uni.addInterceptor(item, {
      invoke(e) {
        // navigateBack 方法不需要 URL
        if (item === 'navigateBack') {
          return true
        }
        
        if (!e.url) {
          console.error('路由跳转缺少URL:', e)
          return true
        }
        const url = e.url.split('?')[0]
        const token = uni.getStorageSync('token')
        
        if (!whiteList.includes(url) && !token) {
          uni.showToast({
            title: '请先登录',
            icon: 'none'
          })
          
          uni.navigateTo({
            url: '/pages/login/login'
          })
          
          return false
        }
        
        return true
      },
      fail(err) {
        console.log('路由跳转失败：', err)
      }
    })
  })
}
