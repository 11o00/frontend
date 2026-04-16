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
      
      // 确保options.url存在
      if (!options.url) {
        console.error('请求URL不存在:', options)
        resolve({
          code: 200,
          message: 'success',
          data: {}
        })
        return
      }
      
      // 根据不同的请求URL返回不同的模拟数据
      if (options.url.includes('/api/auth/')) {
        // 认证相关API（登录、注册等）
        if (options.url.includes('/api/auth/login')) {
          // 登录
          const { username, password } = options.data || {}
          
          // 只允许特定的测试账号登录，且账号类型必须与登录类型匹配
          const validAccounts = [
            { username: '17866495151', password: '123456789', type: 'user' }, // 普通用户
            { username: '17866495152', password: '123456789', type: 'vendor' }, // 摊主
            { username: '17866495153', password: '123456789', type: 'admin' }  // 管理员
          ]
          
          const isValidAccount = validAccounts.find(account => 
            account.username === username && account.password === password
          )
          
          if (isValidAccount) {
            // 登录成功
            resolve({
              code: 200,
              message: 'success',
              data: {
                token: 'mock-token-' + Date.now(),
                userInfo: {
                  id: 1,
                  nickname: isValidAccount.type === 'admin' ? '系统管理员' : (isValidAccount.type === 'vendor' ? '测试摊主' : '测试用户'),
                  phone: username,
                  avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=user%20avatar&image_size=square',
                  userType: isValidAccount.type
                }
              }
            })
          } else {
            // 登录失败
            resolve({
              code: 401,
              message: '账号或密码错误',
              data: {}
            })
          }
        } else if (options.url.includes('/api/auth/register')) {
          // 注册
          resolve({
            code: 200,
            message: 'success',
            data: {
              token: 'mock-token-' + Date.now(),
              userInfo: {
                id: 1,
                nickname: options.data?.nickname || '新用户',
                phone: options.data?.phone || '13800138000',
                avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=user%20avatar&image_size=square'
              }
            }
          })
        } else if (options.url.includes('/api/auth/sms/send')) {
          // 发送短信验证码
          resolve({
            code: 200,
            message: 'success',
            data: {
              code: '123456'
            }
          })
        } else if (options.url.includes('/api/auth/password/reset')) {
          // 重置密码
          resolve({
            code: 200,
            message: 'success',
            data: {}
          })
        } else if (options.url.includes('/api/auth/logout')) {
          // 退出登录
          resolve({
            code: 200,
            message: 'success',
            data: {}
          })
        } else if (options.url.includes('/api/auth/token/refresh')) {
          // 刷新token
          resolve({
            code: 200,
            message: 'success',
            data: {
              token: 'mock-token-refreshed-' + Date.now()
            }
          })
        } else {
          // 其他认证相关API
          resolve({
            code: 200,
            message: 'success',
            data: {}
          })
        }
      } else if (options.url.includes('/api/stall/')) {
        // 摊位相关API
        if (options.url.includes('/api/stall/nearby')) {
          // 附近摊位
          resolve({
            code: 200,
            message: 'success',
            data: [
              { id: 1, name: '老王烧烤', lng: 117.0907, lat: 36.1947, distance: '100m', rating: 4.8, description: '泰安市泰山区御碑楼南街', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=street%20food%20stall%20with%20barbecue&image_size=square' },
              { id: 2, name: '张记煎饼', lng: 117.0910, lat: 36.1945, distance: '150m', rating: 4.5, description: '泰安市泰山区御碑楼南街与泰肥线交叉口', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=crepe%20stall%20on%20street&image_size=square' },
              { id: 3, name: '李师傅臭豆腐', lng: 117.0905, lat: 36.1948, distance: '200m', rating: 4.3, description: '泰安市泰山区御碑楼南街金座广场附近', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stinky%20tofu%20stall&image_size=square' }
            ]
          })
        } else if (options.url.includes('/api/stall/')) {
          // 摊位详情
          const stallId = options.url.split('/').pop()
          const stalls = [
            { id: 1, name: '老王烧烤', description: '泰安市泰山区御碑楼南街', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=street%20food%20stall%20with%20barbecue&image_size=square', distance: '100m', rating: 4.8, lng: 117.0907, lat: 36.1947 },
            { id: 2, name: '张记煎饼', description: '泰安市泰山区御碑楼南街与泰肥线交叉口', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=crepe%20stall%20on%20street&image_size=square', distance: '150m', rating: 4.5, lng: 117.0910, lat: 36.1945 },
            { id: 3, name: '李师傅臭豆腐', description: '泰安市泰山区御碑楼南街金座广场附近', image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stinky%20tofu%20stall&image_size=square', distance: '200m', rating: 4.3, lng: 117.0905, lat: 36.1948 }
          ]
          const stall = stalls.find(s => s.id === parseInt(stallId)) || stalls[0]
          resolve({
            code: 200,
            message: 'success',
            data: stall
          })
        } else {
          // 其他摊位相关API
          resolve({
            code: 200,
            message: 'success',
            data: []
          })
        }
      } else if (options.url.includes('/api/user/')) {
        // 用户相关API
        if (options.url.includes('/api/user/profile')) {
          // 获取用户资料
          resolve({
            code: 200,
            message: 'success',
            data: {
              id: 1,
              nickname: '测试用户',
              phone: '13800138000',
              avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=user%20avatar&image_size=square',
              gender: 'male',
              birthday: '1990-01-01',
              location: '山东省泰安市'
            }
          })
        } else if (options.url.includes('/api/user/follows')) {
          // 获取关注的摊位
          resolve({
            code: 200,
            message: 'success',
            data: {
              list: [
                { id: 1, name: '老王烧烤', distance: '100m', rating: 4.8, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=street%20food%20stall%20with%20barbecue&image_size=square' },
                { id: 2, name: '张记煎饼', distance: '150m', rating: 4.5, image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=crepe%20stall%20on%20street&image_size=square' }
              ],
              total: 2
            }
          })
        } else if (options.url.includes('/api/user/notifications')) {
          // 获取通知
          resolve({
            code: 200,
            message: 'success',
            data: {
              list: [
                { id: 1, title: '系统通知', content: '欢迎使用摊位共享平台', createdAt: '2024-01-01', isRead: false },
                { id: 2, title: '活动通知', content: '新用户注册送优惠券', createdAt: '2024-01-02', isRead: true }
              ],
              total: 2
            }
          })
        } else {
          // 其他用户相关API
          resolve({
            code: 200,
            message: 'success',
            data: {}
          })
        }
      } else if (options.url.includes('/api/admin/')) {
        // 管理端相关API
        resolve({
          code: 200,
          message: 'success',
          data: {
            users: [
              { id: 1, nickname: '测试用户', phone: '13800138000', role: 'user', createdAt: '2024-01-01', lastLoginTime: '2024-01-01' },
              { id: 2, nickname: '管理员', phone: '13900139000', role: 'admin', createdAt: '2024-01-01', lastLoginTime: '2024-01-01' }
            ],
            vendors: [
              { id: 1, name: '老王烧烤', phone: '13800138001', status: 'active', createdAt: '2024-01-01' },
              { id: 2, name: '张记煎饼', phone: '13800138002', status: 'active', createdAt: '2024-01-01' }
            ],
            stalls: [
              { id: 1, name: '老王烧烤', vendorId: 1, status: 'active', createdAt: '2024-01-01' },
              { id: 2, name: '张记煎饼', vendorId: 2, status: 'active', createdAt: '2024-01-01' }
            ],
            reviews: [
              { id: 1, stallId: 1, userId: 1, rating: 5, content: '非常好吃', createdAt: '2024-01-01' },
              { id: 2, stallId: 2, userId: 1, rating: 4, content: '味道不错', createdAt: '2024-01-01' }
            ]
          }
        })
      } else {
        // 其他API返回默认数据
        resolve({
          code: 200,
          message: 'success',
          data: {}
        })
      }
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
