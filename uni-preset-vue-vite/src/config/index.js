export default {
  baseURL: process.env.NODE_ENV === 'development' ? 'http://localhost:8080' : '',
  timeout: 10000,
  // 模拟数据开关，当后端服务不可用时启用
  useMockData: true
}
