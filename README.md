# Nuxt 4 Template - 现代化全栈应用模板

一个基于 Nuxt 4 的现代化全栈应用模板，集成了最佳实践和企业级功能，适用于快速构建高质量的 Web 应用。

## ✨ 特性

### 🚀 核心技术栈
- **Nuxt 4**: 最新的 Vue.js 全栈框架
- **TypeScript**: 完整的类型安全支持
- **Naive UI**: 现代化的 Vue 3 组件库
- **Tailwind CSS**: 原子化 CSS 框架
- **ESLint**: 代码质量保证

### 🏗️ 架构特性
- **🐳 容器化**: 多阶段 Docker 构建，生产就绪
- **☸️ Kubernetes**: 完整的 K8s 部署配置
- **🔄 CI/CD**: GitHub Actions 自动化流水线
- **📊 监控**: 健康检查、指标收集和性能监控
- **🔧 环境管理**: 多环境配置和部署支持
- **🛡️ 安全**: 安全最佳实践和漏洞扫描
- **📈 可扩展**: 水平自动扩缩容和负载均衡

### 🎯 开发体验
- **🔥 热重载**: 快速开发反馈
- **📝 类型安全**: 完整的 TypeScript 支持
- **🧪 测试**: 单元测试和集成测试配置
- **📦 组件化**: 可复用的组件库
- **🎨 UI/UX**: 现代化的界面设计

## 📋 前置要求

- **Node.js**: 20.x 或更高版本
- **包管理器**: pnpm (推荐) / npm / yarn
- **Docker**: 用于容器化部署 (可选)
- **Kubernetes**: 用于生产环境部署 (可选)

## 🚀 快速开始

### 1. 克隆模板

```bash
# 使用 GitHub CLI
gh repo create my-nuxt-app --template your-username/nuxt4-template

# 或者直接克隆
git clone https://github.com/your-username/nuxt4-template.git my-nuxt-app
cd my-nuxt-app
```

### 2. 安装依赖

```bash
# 使用 pnpm (推荐)
pnpm install

# 或使用 npm
npm install

# 或使用 yarn
yarn install
```

### 3. 环境配置

```bash
# 复制环境变量模板
cp .env.example .env

# 编辑 .env 文件，配置你的环境变量
# 详细配置说明请参考下方的环境变量部分
```

### 4. 启动开发服务器

```bash
pnpm dev
```

🎉 应用将在 http://localhost:3000 启动

## 📁 项目结构

```
nuxt4-template/
├── app/                    # 应用源码
│   ├── assets/            # 静态资源
│   ├── components/        # Vue 组件
│   ├── layouts/           # 布局组件
│   ├── pages/             # 页面组件
│   ├── plugins/           # 插件
│   ├── types/             # TypeScript 类型定义
│   ├── utils/             # 工具函数
│   ├── app.vue           # 根组件
│   └── error.vue         # 错误页面
├── server/                # 服务端代码
│   └── api/              # API 路由
├── public/               # 公共静态文件
├── k8s/                  # Kubernetes 配置
├── .github/              # GitHub Actions
├── docs/                 # 项目文档
├── tests/                # 测试文件
├── docker-compose.yml    # Docker Compose 配置
├── Dockerfile           # Docker 镜像构建
├── nuxt.config.ts       # Nuxt 配置
└── package.json         # 项目依赖
```

## 🐳 Docker 部署

### 构建镜像

```bash
pnpm run docker:build
```

### 运行容器

```bash
pnpm run docker:run
```

### 使用 Docker Compose

开发环境：
```bash
pnpm run docker:dev
```

生产环境：
```bash
pnpm run docker:prod
```

## ☸️ Kubernetes 部署

### 应用部署配置

```bash
# 应用所有 Kubernetes 配置
pnpm run k8s:apply

# 删除所有 Kubernetes 资源
pnpm run k8s:delete
```

### 手动部署步骤

1. 创建命名空间：
```bash
kubectl apply -f k8s/namespace.yaml
```

2. 应用配置和密钥：
```bash
kubectl apply -f k8s/configmap.yaml
kubectl apply -f k8s/secret.yaml
```

3. 部署应用：
```bash
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml
kubectl apply -f k8s/ingress.yaml
kubectl apply -f k8s/hpa.yaml
```

## 📊 监控和健康检查

### 健康检查端点

- **健康检查**: `GET /api/health`
- **就绪检查**: `GET /api/ready`
- **监控指标**: `GET /api/metrics`

### 本地健康检查

```bash
pnpm run health:check
```

## 🔄 CI/CD 流水线

GitHub Actions 流水线包含以下阶段：

1. **代码质量检查**: ESLint、类型检查、测试
2. **构建**: 应用构建和产物上传
3. **Docker 构建**: 多架构镜像构建和推送
4. **安全扫描**: Trivy 漏洞扫描
5. **部署**: 自动部署到开发/生产环境
6. **通知**: Slack 通知部署状态

## 🔧 可用脚本

```bash
# 开发
pnpm dev                 # 启动开发服务器
pnpm build              # 构建生产版本
pnpm preview            # 预览生产构建

# 代码质量
pnpm lint               # 运行 ESLint
pnpm lint:fix           # 修复 ESLint 问题
pnpm typecheck          # TypeScript 类型检查
pnpm test               # 运行测试
pnpm test:coverage      # 运行测试并生成覆盖率报告

# Docker
pnpm docker:build       # 构建 Docker 镜像
pnpm docker:run         # 运行 Docker 容器
pnpm docker:dev         # 启动开发环境 Docker Compose
pnpm docker:prod        # 启动生产环境 Docker Compose

# Kubernetes
pnpm k8s:apply          # 应用 K8s 配置
pnpm k8s:delete         # 删除 K8s 资源

# 监控
pnpm health:check       # 健康检查
```

## 🌍 环境配置

### 环境变量

查看 `.env.example` 文件了解所有可配置的环境变量。

### 多环境支持

- **开发环境**: `.env.development`
- **测试环境**: `.env.test`
- **生产环境**: `.env.production`

## 📁 项目结构

```
.
├── .github/workflows/   # GitHub Actions CI/CD
├── assets/             # 静态资源
├── app/               # 应用页面和组件
├── k8s/               # Kubernetes 配置
├── server/            # 服务端 API
│   └── api/           # API 端点
├── docker-compose.yml # Docker Compose 配置
├── Dockerfile         # Docker 镜像构建
├── nuxt.config.ts     # Nuxt 配置
└── package.json       # 项目依赖和脚本
```

## 🛡️ 安全最佳实践

- 非 root 用户运行容器
- 只读根文件系统
- 安全上下文配置
- 定期安全扫描
- 密钥管理
- 网络策略

## 📈 性能优化

- 多阶段 Docker 构建
- 镜像层缓存
- 水平自动扩缩容
- 资源限制和请求
- 健康检查和就绪探针

## 🤝 贡献

1. Fork 项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 📞 支持

如果你有任何问题或需要帮助，请：

- 创建 [Issue](https://github.com/your-username/speakeasy/issues)
- 查看 [文档](https://docs.example.com)
- 联系维护者

---

**SpeakEasy** - 现代化云原生应用的最佳实践示例 🚀
