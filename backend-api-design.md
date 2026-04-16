# 管理端后端API设计文档

## 项目概述
流动摊位共享平台管理端后端API，为前端管理界面提供数据支持和业务逻辑处理。

## 技术栈建议
- 后端框架：Spring Boot / Node.js / PHP / Python
- 数据库：MySQL
- 认证：JWT Token
- API文档：Swagger

## 基础配置

### API基础路径
```
http://your-domain/api/admin
```

### 请求头
```
Content-Type: application/json
Authorization: Bearer {token}
```

### 统一响应格式
```json
{
  "code": 200,
  "message": "操作成功",
  "data": {}
}
```

### 错误响应格式
```json
{
  "code": 400,
  "message": "错误信息",
  "data": null
}
```

## 认证模块

### 1. 管理员登录
- **接口路径**：`POST /api/admin/login`
- **请求参数**：
```json
{
  "username": "admin",
  "password": "123456"
}
```
- **响应数据**：
```json
{
  "code": 200,
  "message": "登录成功",
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "adminInfo": {
      "id": 1,
      "username": "admin",
      "nickname": "超级管理员",
      "avatar": "https://example.com/avatar.jpg"
    }
  }
}
```

### 2. 管理员登出
- **接口路径**：`POST /api/admin/logout`
- **请求头**：需要携带token
- **响应数据**：
```json
{
  "code": 200,
  "message": "登出成功",
  "data": null
}
```

## 用户管理模块

### 1. 获取用户列表
- **接口路径**：`GET /api/admin/users`
- **请求参数**：
```json
{
  "page": 1,
  "pageSize": 10,
  "keyword": "张三",
  "status": "active",
  "timeRange": "7d"
}
```
- **响应数据**：
```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "list": [
      {
        "id": 1,
        "nickname": "张三",
        "phone": "13800138001",
        "avatar": "https://example.com/avatar.jpg",
        "wechatOpenid": "o123456",
        "registerTime": "2026-03-20 10:30",
        "lastLoginTime": "2026-03-26 09:15",
        "status": "active"
      }
    ],
    "total": 1258,
    "page": 1,
    "pageSize": 10,
    "totalPages": 126
  }
}
```

### 2. 更新用户状态
- **接口路径**：`PUT /api/admin/user/{id}/status`
- **请求参数**：
```json
{
  "status": "banned"
}
```
- **状态值**：`active`(活跃)、`inactive`(不活跃)、`banned`(封禁)
- **响应数据**：
```json
{
  "code": 200,
  "message": "状态更新成功",
  "data": null
}
```

### 3. 删除用户
- **接口路径**：`DELETE /api/admin/user/{id}`
- **响应数据**：
```json
{
  "code": 200,
  "message": "删除成功",
  "data": null
}
```

### 4. 导出用户数据
- **接口路径**：`GET /api/admin/users/export`
- **请求参数**：同获取用户列表
- **响应数据**：Excel文件流

## 摊主管理模块

### 1. 获取摊主列表
- **接口路径**：`GET /api/admin/vendors`
- **请求参数**：
```json
{
  "page": 1,
  "pageSize": 10,
  "keyword": "张记",
  "status": "active",
  "timeRange": "7d"
}
```
- **响应数据**：
```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "list": [
      {
        "id": 1,
        "name": "张记小吃",
        "phone": "13800138001",
        "avatar": "https://example.com/avatar.jpg",
        "stallCount": 2,
        "registerTime": "2026-03-20 10:30",
        "status": "active"
      }
    ],
    "total": 86,
    "page": 1,
    "pageSize": 10,
    "totalPages": 9
  }
}
```

### 2. 审核摊主
- **接口路径**：`PUT /api/admin/vendor/{id}/status`
- **请求参数**：
```json
{
  "status": "active",
  "remark": "审核通过"
}
```
- **状态值**：`active`(活跃)、`inactive`(不活跃)、`banned`(封禁)、`pending`(待审核)
- **响应数据**：
```json
{
  "code": 200,
  "message": "审核成功",
  "data": null
}
```

### 3. 查看摊主详情
- **接口路径**：`GET /api/admin/vendor/{id}`
- **响应数据**：
```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "id": 1,
    "name": "张记小吃",
    "phone": "13800138001",
    "avatar": "https://example.com/avatar.jpg",
    "stallCount": 2,
    "registerTime": "2026-03-20 10:30",
    "status": "active",
    "stalls": [
      {
        "id": 1,
        "name": "张记小吃摊1",
        "address": "北京市朝阳区建国路88号",
        "category": "food"
      }
    ]
  }
}
```

### 4. 删除摊主
- **接口路径**：`DELETE /api/admin/vendor/{id}`
- **响应数据**：
```json
{
  "code": 200,
  "message": "删除成功",
  "data": null
}
```

### 5. 导出摊主数据
- **接口路径**：`GET /api/admin/vendors/export`
- **请求参数**：同获取摊主列表
- **响应数据**：Excel文件流

## 摊位管理模块

### 1. 获取摊位列表
- **接口路径**：`GET /api/admin/stalls`
- **请求参数**：
```json
{
  "page": 1,
  "pageSize": 10,
  "keyword": "小吃",
  "status": "active",
  "category": "food",
  "timeRange": "7d"
}
```
- **响应数据**：
```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "list": [
      {
        "id": 1,
        "name": "张记小吃摊",
        "address": "北京市朝阳区建国路88号",
        "image": "https://example.com/stall.jpg",
        "vendorName": "张记小吃",
        "category": "food",
        "views": 1258,
        "status": "active"
      }
    ],
    "total": 124,
    "page": 1,
    "pageSize": 10,
    "totalPages": 13
  }
}
```

### 2. 审核摊位
- **接口路径**：`PUT /api/admin/stall/{id}/status`
- **请求参数**：
```json
{
  "status": "active",
  "remark": "审核通过"
}
```
- **状态值**：`active`(活跃)、`inactive`(不活跃)、`banned`(封禁)、`pending`(待审核)
- **响应数据**：
```json
{
  "code": 200,
  "message": "审核成功",
  "data": null
}
```

### 3. 查看摊位详情
- **接口路径**：`GET /api/admin/stall/{id}`
- **响应数据**：
```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "id": 1,
    "name": "张记小吃摊",
    "address": "北京市朝阳区建国路88号",
    "image": "https://example.com/stall.jpg",
    "vendorName": "张记小吃",
    "vendorId": 1,
    "category": "food",
    "views": 1258,
    "status": "active",
    "description": "美味小吃，欢迎光临",
    "businessHours": "09:00-21:00",
    "images": [
      "https://example.com/stall1.jpg",
      "https://example.com/stall2.jpg"
    ]
  }
}
```

### 4. 删除摊位
- **接口路径**：`DELETE /api/admin/stall/{id}`
- **响应数据**：
```json
{
  "code": 200,
  "message": "删除成功",
  "data": null
}
```

### 5. 导出摊位数据
- **接口路径**：`GET /api/admin/stalls/export`
- **请求参数**：同获取摊位列表
- **响应数据**：Excel文件流

## 评价管理模块

### 1. 获取评价列表
- **接口路径**：`GET /api/admin/reviews`
- **请求参数**：
```json
{
  "page": 1,
  "pageSize": 10,
  "keyword": "好吃",
  "status": "normal",
  "rating": 5,
  "timeRange": "7d"
}
```
- **响应数据**：
```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "list": [
      {
        "id": 1,
        "content": "摊位很干净，食物味道不错，服务态度好！",
        "userName": "张三",
        "stallName": "张记小吃摊",
        "rating": 5,
        "createTime": "2026-03-26 10:30",
        "status": "normal"
      }
    ],
    "total": 532,
    "page": 1,
    "pageSize": 10,
    "totalPages": 54
  }
}
```

### 2. 删除评价
- **接口路径**：`DELETE /api/admin/review/{id}`
- **响应数据**：
```json
{
  "code": 200,
  "message": "删除成功",
  "data": null
}
```

### 3. 批量删除评价
- **接口路径**：`DELETE /api/admin/reviews/batch`
- **请求参数**：
```json
{
  "ids": [1, 2, 3]
}
```
- **响应数据**：
```json
{
  "code": 200,
  "message": "批量删除成功",
  "data": null
}
```

### 4. 导出评价数据
- **接口路径**：`GET /api/admin/reviews/export`
- **请求参数**：同获取评价列表
- **响应数据**：Excel文件流

## 统计数据模块

### 1. 获取统计数据
- **接口路径**：`GET /api/admin/stats`
- **响应数据**：
```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "totalUsers": 1258,
    "totalVendors": 86,
    "totalStalls": 124,
    "pendingApprovals": 12,
    "userGrowth": {
      "week": 45,
      "month": 180,
      "year": 1258
    },
    "categoryStats": [
      {
        "name": "美食小吃",
        "value": 45,
        "color": "#667eea"
      },
      {
        "name": "水果生鲜",
        "value": 25,
        "color": "#764ba2"
      },
      {
        "name": "日用百货",
        "value": 20,
        "color": "#f093fb"
      },
      {
        "name": "其他",
        "value": 10,
        "color": "#4facfe"
      }
    ]
  }
}
```

### 2. 获取用户增长趋势
- **接口路径**：`GET /api/admin/stats/user-growth`
- **请求参数**：
```json
{
  "period": "week"
}
```
- **period值**：`week`(本周)、`month`(本月)、`year`(本年)
- **响应数据**：
```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "labels": ["周一", "周二", "周三", "周四", "周五", "周六", "周日"],
    "values": [12, 19, 3, 5, 2, 3, 15]
  }
}
```

## 系统设置模块

### 1. 获取系统设置
- **接口路径**：`GET /api/admin/settings`
- **响应数据**：
```json
{
  "code": 200,
  "message": "获取成功",
  "data": {
    "basic": {
      "siteName": "觅摊",
      "siteUrl": "https://example.com",
      "siteDescription": "流动摊位共享平台",
      "contactEmail": "admin@example.com",
      "contactPhone": "400-123-4567"
    },
    "security": {
      "loginAttempts": 5,
      "sessionTimeout": 30,
      "apiKey": "sk-xxxxxxxxxxxx",
      "apiRateLimit": 100
    },
    "notification": {
      "smtpServer": "smtp.example.com",
      "smtpPort": 587,
      "senderEmail": "noreply@example.com",
      "emailEnabled": true,
      "systemEnabled": true
    }
  }
}
```

### 2. 更新系统设置
- **接口路径**：`PUT /api/admin/settings`
- **请求参数**：
```json
{
  "basic": {
    "siteName": "觅摊",
    "siteUrl": "https://example.com",
    "siteDescription": "流动摊位共享平台",
    "contactEmail": "admin@example.com",
    "contactPhone": "400-123-4567"
  },
  "security": {
    "loginAttempts": 5,
    "sessionTimeout": 30,
    "apiKey": "sk-xxxxxxxxxxxx",
    "apiRateLimit": 100
  },
  "notification": {
    "smtpServer": "smtp.example.com",
    "smtpPort": 587,
    "senderEmail": "noreply@example.com",
    "emailEnabled": true,
    "systemEnabled": true
  }
}
```
- **响应数据**：
```json
{
  "code": 200,
  "message": "更新成功",
  "data": null
}
```

## 数据库表结构建议

### 管理员表 (admin)
```sql
CREATE TABLE `admin` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `username` varchar(50) NOT NULL COMMENT '用户名',
  `password` varchar(255) NOT NULL COMMENT '密码(加密)',
  `nickname` varchar(50) DEFAULT NULL COMMENT '昵称',
  `avatar` varchar(255) DEFAULT NULL COMMENT '头像',
  `status` tinyint(1) DEFAULT '1' COMMENT '状态：1-正常，0-禁用',
  `last_login_time` datetime DEFAULT NULL COMMENT '最后登录时间',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='管理员表';
```

### 用户表 (user)
```sql
CREATE TABLE `user` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nickname` varchar(50) DEFAULT NULL COMMENT '昵称',
  `phone` varchar(20) DEFAULT NULL COMMENT '手机号',
  `avatar` varchar(255) DEFAULT NULL COMMENT '头像',
  `wechat_openid` varchar(100) DEFAULT NULL COMMENT '微信openid',
  `status` tinyint(1) DEFAULT '1' COMMENT '状态：1-活跃，0-不活跃，2-封禁',
  `last_login_time` datetime DEFAULT NULL COMMENT '最后登录时间',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `phone` (`phone`),
  KEY `wechat_openid` (`wechat_openid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='用户表';
```

### 摊主表 (vendor)
```sql
CREATE TABLE `vendor` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `name` varchar(50) NOT NULL COMMENT '摊主名称',
  `phone` varchar(20) NOT NULL COMMENT '手机号',
  `avatar` varchar(255) DEFAULT NULL COMMENT '头像',
  `status` tinyint(1) DEFAULT '0' COMMENT '状态：1-活跃，0-不活跃，2-封禁，3-待审核',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `phone` (`phone`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='摊主表';
```

### 摊位表 (stall)
```sql
CREATE TABLE `stall` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `vendor_id` int(11) NOT NULL COMMENT '摊主ID',
  `name` varchar(100) NOT NULL COMMENT '摊位名称',
  `address` varchar(255) NOT NULL COMMENT '地址',
  `category` varchar(20) DEFAULT NULL COMMENT '分类：food-美食，fruit-水果，daily-百货，other-其他',
  `description` text COMMENT '描述',
  `images` json DEFAULT NULL COMMENT '图片数组',
  `business_hours` varchar(50) DEFAULT NULL COMMENT '营业时间',
  `views` int(11) DEFAULT '0' COMMENT '浏览量',
  `status` tinyint(1) DEFAULT '0' COMMENT '状态：1-活跃，0-不活跃，2-封禁，3-待审核',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `vendor_id` (`vendor_id`),
  KEY `category` (`category`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='摊位表';
```

### 评价表 (review)
```sql
CREATE TABLE `review` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `user_id` int(11) NOT NULL COMMENT '用户ID',
  `stall_id` int(11) NOT NULL COMMENT '摊位ID',
  `content` text NOT NULL COMMENT '评价内容',
  `rating` tinyint(1) DEFAULT '5' COMMENT '评分：1-5星',
  `status` tinyint(1) DEFAULT '1' COMMENT '状态：1-正常，0-已举报，2-已删除',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `user_id` (`user_id`),
  KEY `stall_id` (`stall_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='评价表';
```

### 系统设置表 (system_settings)
```sql
CREATE TABLE `system_settings` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `key` varchar(50) NOT NULL COMMENT '配置键',
  `value` text COMMENT '配置值',
  `category` varchar(20) DEFAULT NULL COMMENT '分类：basic-基础，security-安全，notification-通知',
  `description` varchar(255) DEFAULT NULL COMMENT '描述',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `key` (`key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='系统设置表';
```

## 错误码说明

| 错误码 | 说明 |
|--------|------|
| 200 | 操作成功 |
| 400 | 请求参数错误 |
| 401 | 未授权，需要登录 |
| 403 | 无权限访问 |
| 404 | 资源不存在 |
| 500 | 服务器内部错误 |

## 注意事项

1. 所有接口都需要JWT Token认证（登录接口除外）
2. 所有时间格式统一使用：`YYYY-MM-DD HH:mm:ss`
3. 所有分页接口都支持搜索和筛选功能
4. 导出功能需要返回Excel文件流
5. 删除操作建议使用软删除（添加deleted_at字段）
6. 敏感信息（如密码）需要加密存储
7. 建议使用Redis缓存热点数据
8. 建议使用日志记录重要操作