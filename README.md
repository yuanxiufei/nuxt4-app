# SpeakEasy - Cloud Native Nuxt3 Application

一个基于 Nuxt3 的现代化云原生应用，具备完整的容器化、监控、CI/CD 和 Kubernetes 部署能力。

## 🚀 特性

- **🐳 容器化**: 多阶段 Docker 构建，优化镜像大小
- **☸️ Kubernetes 就绪**: 完整的 K8s 部署配置
- **🔄 CI/CD**: GitHub Actions 自动化流水线
- **📊 监控**: 健康检查、就绪检查和指标端点
- **🔧 环境管理**: 多环境配置支持
- **🛡️ 安全**: 非 root 用户运行，安全扫描
- **📈 可扩展**: 水平自动扩缩容配置

## 📋 前置要求

- Node.js 20+
- pnpm
- Docker
- Kubernetes (可选)

## 🛠️ 本地开发

### 安装依赖

```bash
pnpm install
```

### 环境配置

```bash
cp .env.example .env
# 编辑 .env 文件配置你的环境变量
```

### 启动开发服务器

```bash
pnpm dev
```

应用将在 http://localhost:3000 启动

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
