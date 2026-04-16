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
