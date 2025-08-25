# 📚 Nuxt 4 Template 使用指南

欢迎使用 Nuxt 4 Template！这是一个现代化的全栈应用模板，集成了最佳实践和企业级功能。本指南将帮助你快速上手并充分利用模板的所有功能。

## 🎯 目标读者

- 前端开发者
- 全栈开发者
- 项目架构师
- DevOps 工程师

## 📋 前置要求

### 必需
- **Node.js**: 20.x 或更高版本
- **包管理器**: pnpm (推荐) / npm / yarn
- **Git**: 用于版本控制

### 可选
- **Docker**: 用于容器化开发和部署
- **Kubernetes**: 用于生产环境部署
- **VS Code**: 推荐的开发环境

## 🚀 快速开始

### 1. 创建新项目

```bash
# 使用 GitHub CLI（推荐）
gh repo create my-nuxt-app --template your-username/nuxt4-template
cd my-nuxt-app

# 或者直接克隆
git clone https://github.com/your-username/nuxt4-template.git my-nuxt-app
cd my-nuxt-app
rm -rf .git
git init
```

### 2. 安装依赖

```bash
# 使用 pnpm（推荐）
pnpm install

# 或使用其他包管理器
npm install
yarn install
```

### 3. 配置环境变量

```bash
# 复制环境变量模板
cp .env.example .env

# 编辑环境变量
vim .env  # 或使用你喜欢的编辑器
```

### 4. 启动开发服务器

```bash
pnpm dev
```

🎉 访问 http://localhost:3000 查看你的应用！

## 📁 项目结构详解

```
nuxt4-template/
├── app/                    # 应用源码
│   ├── assets/            # 静态资源（CSS、图片等）
│   ├── components/        # Vue 组件
│   │   ├── AppHeader.vue  # 头部组件
│   │   └── AppFooter.vue  # 底部组件
│   ├── layouts/           # 布局组件
│   │   └── default.vue    # 默认布局
│   ├── pages/             # 页面组件（自动路由）
│   │   └── index.vue      # 首页
│   ├── plugins/           # 插件
│   │   ├── globalloading.ts
│   │   └── naive-ui.client.ts
│   ├── types/             # TypeScript 类型定义
│   │   ├── index.ts       # 通用类型
│   │   └── course.ts      # 业务类型示例
│   ├── utils/             # 工具函数
│   │   ├── index.ts       # 通用工具
│   │   └── api.ts         # API 工具
│   ├── app.vue           # 根组件
│   └── error.vue         # 错误页面
├── server/                # 服务端代码
│   └── api/              # API 路由
│       ├── health.get.ts  # 健康检查
│       ├── metrics.get.ts # 指标收集
│       └── ready.get.ts   # 就绪检查
├── public/               # 公共静态文件
├── tests/                # 测试文件
│   ├── components/       # 组件测试
│   ├── utils/            # 工具函数测试
│   ├── api/              # API 测试
│   └── setup.ts          # 测试设置
├── k8s/                  # Kubernetes 配置
├── .github/              # GitHub Actions
├── docs/                 # 项目文档
├── docker-compose.yml    # Docker Compose 配置
├── Dockerfile           # Docker 镜像构建
├── nuxt.config.ts       # Nuxt 配置
└── package.json         # 项目依赖
```

## 🛠️ 开发指南

### 创建新页面

1. 在 `app/pages/` 目录下创建 Vue 文件
2. Nuxt 会自动生成路由

```vue
<!-- app/pages/about.vue -->
<script setup lang="ts">
import { useSeoMeta } from '#app'

useSeoMeta({
  title: '关于我们',
  description: '了解更多关于我们的信息'
})
</script>

<template>
  <div>
    <h1>关于我们</h1>
    <p>这是关于页面的内容。</p>
  </div>
</template>
```

### 创建新组件

1. 在 `app/components/` 目录下创建组件
2. 使用 PascalCase 命名
3. 组件会自动导入

```vue
<!-- app/components/UserCard.vue -->
<script setup lang="ts">
interface Props {
  name: string
  email: string
  avatar?: string
}

interface Emits {
  click: [user: Props]
}

defineProps<Props>()
defineEmits<Emits>()
</script>

<template>
  <div class="user-card" @click="$emit('click', { name, email, avatar })">
    <img v-if="avatar" :src="avatar" :alt="name" class="avatar" />
    <div class="info">
      <h3>{{ name }}</h3>
      <p>{{ email }}</p>
    </div>
  </div>
</template>

<style scoped>
.user-card {
  @apply p-4 border rounded-lg cursor-pointer hover:shadow-md transition-shadow;
}

.avatar {
  @apply w-12 h-12 rounded-full;
}

.info h3 {
  @apply font-semibold text-gray-900;
}

.info p {
  @apply text-gray-600;
}
</style>
```

### 添加 API 路由

1. 在 `server/api/` 目录下创建文件
2. 使用 HTTP 方法作为文件扩展名

```typescript
// server/api/users.get.ts
export default defineEventHandler(async (event) => {
  // 获取查询参数
  const query = getQuery(event)
  
  // 模拟数据库查询
  const users = [
    { id: 1, name: 'Alice', email: 'alice@example.com' },
    { id: 2, name: 'Bob', email: 'bob@example.com' }
  ]
  
  return {
    success: true,
    data: users,
    total: users.length
  }
})
```

```typescript
// server/api/users.post.ts
export default defineEventHandler(async (event) => {
  // 获取请求体
  const body = await readBody(event)
  
  // 验证数据
  if (!body.name || !body.email) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Name and email are required'
    })
  }
  
  // 模拟创建用户
  const newUser = {
    id: Date.now(),
    name: body.name,
    email: body.email,
    createdAt: new Date().toISOString()
  }
  
  return {
    success: true,
    data: newUser
  }
})
```

### 使用工具函数

```typescript
// 在组件中使用
import { stringUtils, dateUtils, api } from '~/utils'

// 字符串工具
const formattedName = stringUtils.capitalize('john doe') // 'John doe'
const slug = stringUtils.kebabCase('Hello World') // 'hello-world'

// 日期工具
const formattedDate = dateUtils.format(new Date(), 'YYYY-MM-DD')
const relativeTime = dateUtils.relative(new Date('2024-01-01'))

// API 调用
const users = await api.get('/api/users')
const newUser = await api.post('/api/users', {
  name: 'John Doe',
  email: 'john@example.com'
})
```

### 状态管理

使用 Nuxt 3 的内置状态管理：

```typescript
// composables/useAuth.ts
export const useAuth = () => {
  const user = useState('auth.user', () => null)
  const isLoggedIn = computed(() => !!user.value)
  
  const login = async (credentials: LoginCredentials) => {
    const response = await api.post('/api/auth/login', credentials)
    user.value = response.data.user
    
    // 存储 token
    const token = useCookie('auth-token')
    token.value = response.data.token
  }
  
  const logout = async () => {
    await api.post('/api/auth/logout')
    user.value = null
    
    // 清除 token
    const token = useCookie('auth-token')
    token.value = null
    
    await navigateTo('/login')
  }
  
  return {
    user: readonly(user),
    isLoggedIn,
    login,
    logout
  }
}
```

## 🎨 样式指南

### Tailwind CSS

本模板使用 Tailwind CSS 作为主要的样式框架：

```vue
<template>
  <!-- 使用 Tailwind 类 -->
  <div class="max-w-4xl mx-auto px-4 py-8">
    <h1 class="text-3xl font-bold text-gray-900 mb-6">
      标题
    </h1>
    <p class="text-lg text-gray-600 leading-relaxed">
      内容文本
    </p>
  </div>
</template>
```

### 组件样式

推荐使用 scoped 样式和 CSS Modules：

```vue
<template>
  <div :class="$style.container">
    <h2 :class="$style.title">标题</h2>
  </div>
</template>

<style module>
.container {
  @apply max-w-2xl mx-auto p-6;
}

.title {
  @apply text-2xl font-semibold mb-4;
  color: theme('colors.primary.600');
}
</style>
```

### 响应式设计

```vue
<template>
  <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    <!-- 移动端 1 列，平板 2 列，桌面 3 列 -->
  </div>
</template>
```

## 🧪 测试指南

### 运行测试

```bash
# 运行所有测试
pnpm test

# 监听模式
pnpm test:watch

# 覆盖率报告
pnpm test:coverage

# UI 模式
pnpm test:ui
```

### 编写组件测试

```typescript
// tests/components/UserCard.test.ts
import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import UserCard from '~/components/UserCard.vue'

describe('UserCard', () => {
  it('应该渲染用户信息', () => {
    const wrapper = mount(UserCard, {
      props: {
        name: 'John Doe',
        email: 'john@example.com'
      }
    })
    
    expect(wrapper.text()).toContain('John Doe')
    expect(wrapper.text()).toContain('john@example.com')
  })
  
  it('点击时应该发射事件', async () => {
    const wrapper = mount(UserCard, {
      props: {
        name: 'John Doe',
        email: 'john@example.com'
      }
    })
    
    await wrapper.trigger('click')
    
    expect(wrapper.emitted('click')).toBeTruthy()
    expect(wrapper.emitted('click')?.[0]).toEqual([{
      name: 'John Doe',
      email: 'john@example.com'
    }])
  })
})
```

### 编写工具函数测试

```typescript
// tests/utils/stringUtils.test.ts
import { describe, it, expect } from 'vitest'
import { stringUtils } from '~/utils'

describe('stringUtils', () => {
  describe('capitalize', () => {
    it('应该将首字母大写', () => {
      expect(stringUtils.capitalize('hello')).toBe('Hello')
      expect(stringUtils.capitalize('WORLD')).toBe('World')
    })
  })
})
```

## 🐳 Docker 开发

### 开发环境

```bash
# 启动开发环境（包括数据库、Redis 等）
docker-compose --profile dev up

# 仅启动应用
docker-compose up app-dev

# 查看日志
docker-compose logs -f app-dev
```

### 生产环境

```bash
# 构建并启动生产环境
docker-compose --profile prod up -d

# 查看状态
docker-compose ps

# 查看日志
docker-compose logs -f app-prod
```

### 自定义 Docker 配置

```dockerfile
# 扩展基础镜像
FROM nuxt4-template:latest

# 添加自定义配置
COPY custom-config.json /app/config/

# 安装额外依赖
RUN pnpm add custom-package

# 设置环境变量
ENV CUSTOM_VAR=value
```

## ☸️ Kubernetes 部署

### 部署到 Kubernetes

```bash
# 应用所有配置
kubectl apply -f k8s/

# 查看部署状态
kubectl get pods -l app=nuxt4-template

# 查看服务
kubectl get services

# 查看日志
kubectl logs -l app=nuxt4-template -f
```

### 自定义 Kubernetes 配置

```yaml
# k8s/custom-configmap.yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: nuxt4-template-custom-config
data:
  CUSTOM_FEATURE_ENABLED: "true"
  CUSTOM_API_URL: "https://api.custom.com"
```

## 🚀 部署指南

### Vercel 部署

1. 连接 GitHub 仓库到 Vercel
2. 设置环境变量
3. 部署

```bash
# 使用 Vercel CLI
npx vercel
```

### Netlify 部署

1. 连接 GitHub 仓库到 Netlify
2. 设置构建命令：`pnpm build`
3. 设置发布目录：`.output/public`

### 自托管部署

```bash
# 构建应用
pnpm build

# 启动生产服务器
pnpm start

# 或使用 PM2
pm2 start ecosystem.config.js
```

## 🔧 配置指南

### Nuxt 配置

```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  // 自定义配置
  runtimeConfig: {
    // 私有配置（仅服务端）
    apiSecret: process.env.API_SECRET,
    
    // 公共配置（客户端和服务端）
    public: {
      apiBase: process.env.API_BASE_URL
    }
  },
  
  // CSS 配置
  css: [
    '~/assets/css/main.css'
  ],
  
  // 模块配置
  modules: [
    '@nuxt/ui',
    '@nuxt/image'
  ]
})
```

### 环境变量配置

```bash
# .env.local（本地开发）
APP_NAME=My Nuxt App
API_BASE_URL=http://localhost:3001
DATABASE_URL=postgresql://user:pass@localhost:5432/mydb

# .env.production（生产环境）
APP_NAME=My Nuxt App
API_BASE_URL=https://api.myapp.com
DATABASE_URL=postgresql://user:pass@prod-db:5432/mydb
```

## 📈 性能优化

### 图片优化

```vue
<template>
  <!-- 使用 Nuxt Image 组件 -->
  <NuxtImg
    src="/images/hero.jpg"
    alt="Hero image"
    width="800"
    height="600"
    loading="lazy"
    format="webp"
  />
</template>
```

### 代码分割

```vue
<script setup lang="ts">
// 懒加载组件
const LazyComponent = defineAsyncComponent(() => import('~/components/HeavyComponent.vue'))

// 懒加载工具函数
const { heavyFunction } = await import('~/utils/heavy')
</script>
```

### 缓存策略

```typescript
// server/api/cached-data.get.ts
export default defineCachedEventHandler(async (event) => {
  // 这个 API 的响应会被缓存
  const data = await fetchExpensiveData()
  return data
}, {
  maxAge: 60 * 60, // 缓存 1 小时
  name: 'cached-data'
})
```

## 🔒 安全最佳实践

### 环境变量安全

```typescript
// 永远不要在客户端暴露敏感信息
export default defineNuxtConfig({
  runtimeConfig: {
    // ✅ 安全：仅在服务端可用
    jwtSecret: process.env.JWT_SECRET,
    databaseUrl: process.env.DATABASE_URL,
    
    public: {
      // ✅ 安全：可以在客户端使用的公共配置
      appName: process.env.APP_NAME,
      apiBaseUrl: process.env.API_BASE_URL
    }
  }
})
```

### API 安全

```typescript
// server/api/protected.get.ts
export default defineEventHandler(async (event) => {
  // 验证认证
  const token = getCookie(event, 'auth-token') || getHeader(event, 'authorization')
  
  if (!token) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Unauthorized'
    })
  }
  
  // 验证 token
  const user = await verifyToken(token)
  
  if (!user) {
    throw createError({
      statusCode: 401,
      statusMessage: 'Invalid token'
    })
  }
  
  // 返回受保护的数据
  return {
    message: 'Protected data',
    user
  }
})
```

### 输入验证

```typescript
// server/api/users.post.ts
import { z } from 'zod'

const createUserSchema = z.object({
  name: z.string().min(1).max(100),
  email: z.string().email(),
  age: z.number().min(0).max(150).optional()
})

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  
  // 验证输入
  const result = createUserSchema.safeParse(body)
  
  if (!result.success) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Invalid input',
      data: result.error.issues
    })
  }
  
  // 处理验证后的数据
  const userData = result.data
  // ...
})
```

## 🐛 调试指南

### 开发工具

```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  devtools: {
    enabled: true,
    timeline: {
      enabled: true
    }
  },
  
  // 开发环境配置
  ...(process.env.NODE_ENV === 'development' && {
    sourcemap: {
      server: true,
      client: true
    }
  })
})
```

### 日志记录

```typescript
// utils/logger.ts
export const logger = {
  info: (message: string, data?: any) => {
    if (process.env.NODE_ENV === 'development') {
      console.log(`[INFO] ${message}`, data)
    }
  },
  
  error: (message: string, error?: Error) => {
    console.error(`[ERROR] ${message}`, error)
    
    // 在生产环境发送到错误监控服务
    if (process.env.NODE_ENV === 'production') {
      // 发送到 Sentry 等服务
    }
  }
}
```

### 性能监控

```vue
<script setup lang="ts">
// 监控页面性能
onMounted(() => {
  if (process.client && 'performance' in window) {
    const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming
    
    console.log('页面加载时间:', navigation.loadEventEnd - navigation.fetchStart)
    console.log('DOM 解析时间:', navigation.domContentLoadedEventEnd - navigation.domContentLoadedEventStart)
  }
})
</script>
```

## 🤝 贡献指南

### 开发流程

1. Fork 项目
2. 创建功能分支：`git checkout -b feature/amazing-feature`
3. 提交更改：`git commit -m 'feat: add amazing feature'`
4. 推送分支：`git push origin feature/amazing-feature`
5. 创建 Pull Request

### 代码规范

- 使用 TypeScript
- 遵循 ESLint 规则
- 使用 Prettier 格式化代码
- 编写测试
- 更新文档

### 提交信息规范

使用 [Conventional Commits](https://www.conventionalcommits.org/) 规范：

```
feat: 添加用户认证功能
fix: 修复登录页面样式问题
docs: 更新 API 文档
test: 添加用户服务测试
```

## 📚 进阶主题

### 微前端架构

```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  // 配置模块联邦
  vite: {
    plugins: [
      // 微前端插件配置
    ]
  }
})
```

### 国际化

```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  modules: [
    '@nuxtjs/i18n'
  ],
  
  i18n: {
    locales: [
      { code: 'en', name: 'English' },
      { code: 'zh', name: '中文' }
    ],
    defaultLocale: 'zh'
  }
})
```

### PWA 支持

```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  modules: [
    '@vite-pwa/nuxt'
  ],
  
  pwa: {
    registerType: 'autoUpdate',
    workbox: {
      navigateFallback: '/'
    },
    client: {
      installPrompt: true
    }
  }
})
```

## 🆘 常见问题

### Q: 如何添加新的 UI 组件库？

A: 安装组件库并在 `nuxt.config.ts` 中配置：

```bash
pnpm add @headlessui/vue
```

```typescript
// nuxt.config.ts
export default defineNuxtConfig({
  modules: [
    '@headlessui/vue'
  ]
})
```

### Q: 如何配置代理？

A: 在 `nuxt.config.ts` 中配置 Nitro 代理：

```typescript
export default defineNuxtConfig({
  nitro: {
    devProxy: {
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true
      }
    }
  }
})
```

### Q: 如何处理大文件上传？

A: 配置 Nitro 的请求大小限制：

```typescript
export default defineNuxtConfig({
  nitro: {
    experimental: {
      wasm: true
    },
    storage: {
      fs: {
        driver: 'fs',
        base: './uploads'
      }
    }
  }
})
```

## 📞 获取帮助

- 📖 [官方文档](https://nuxt.com)
- 💬 [GitHub Discussions](https://github.com/your-username/nuxt4-template/discussions)
- 🐛 [Issue 报告](https://github.com/your-username/nuxt4-template/issues)
- 📧 Email: support@example.com

## 📄 许可证

本项目基于 [MIT License](../LICENSE) 开源。

---

🎉 **恭喜！** 你已经掌握了 Nuxt 4 Template 的基本使用方法。开始构建你的下一个伟大应用吧！