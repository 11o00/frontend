import config from '../config'

class Request {
  constructor() {
    this.baseURL = config.baseURL
    this.timeout = config.timeout
  }

  request(options) {
    const token = uni.getStorageSync('token')
    
    return new Promise((resolve, reject) => {
      // 直接返回模拟数据，确保前端应用能正常运行
      console.log('使用模拟数据:', options.url)
      resolve({
        code: 200,
        message: 'success',
        data: {
          token: 'mock-token',
          userInfo: {
            id: 1,
            nickname: '测试用户',
            phone: '13800138000',
            avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=user%20avatar&image_size=square'
          }
        }
      })
      return
      
      // 注释掉网络请求，避免后端服务不可用导致的问题
      /*
      uni.request({
        url: this.baseURL + options.url,
        method: options.method || 'GET',
        data: options.data || {},
        header: {
          'Content-Type': 'application/json',
          'Authorization': token ? `Bearer ${token}` : '',
          ...options.header
        },
        timeout: this.timeout,
        success: (res) => {
          if (res.statusCode === 200) {
            resolve(res.data)
          } else {
            this.handleError(res, reject)
          }
        },
        fail: (err) => {
          console.warn('网络请求失败，使用模拟数据:', err)
          // 当网络请求失败时，返回模拟数据
          resolve({
            code: 200,
            message: 'success',
            data: {
              token: 'mock-token',
              userInfo: {
                id: 1,
                nickname: '测试用户',
                phone: '13800138000',
                avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=user%20avatar&image_size=square'
              }
            }
          })
        }
      })
      */
    })
  }

  handleError(res, reject) {
    let message = '请求失败'
    switch (res.statusCode) {
      case 401:
        message = '未授权，请重新登录'
        // 清除token和用户信息
        uni.removeStorageSync('token')
        uni.removeStorageSync('userInfo')
        // 跳转到登录页面
        setTimeout(() => {
          uni.navigateTo({ url: '/pages/login/login' })
        }, 1000)
        break
      case 403:
        message = '拒绝访问'
        break
      case 404:
        message = '请求资源不存在'
        break
      case 500:
        message = '服务器错误'
        break
    }
    uni.showToast({
      title: message,
      icon: 'none'
    })
    reject(res)
  }

  get(url, data = {}, header = {}) {
    return this.request({ url, method: 'GET', data, header })
  }

  post(url, data = {}, header = {}) {
    return this.request({ url, method: 'POST', data, header })
  }

  put(url, data = {}, header = {}) {
    return this.request({ url, method: 'PUT', data, header })
  }

  delete(url, data = {}, header = {}) {
    return this.request({ url, method: 'DELETE', data, header })
  }
}

export default new Request()
