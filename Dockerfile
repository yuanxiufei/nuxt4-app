# ===========================================
# 多阶段构建 Dockerfile
# 支持开发和生产环境
# ===========================================

# 基础镜像
FROM node:20-alpine AS base

# 安装系统依赖
RUN apk add --no-cache \
    dumb-init \
    curl \
    git \
    && rm -rf /var/cache/apk/*

# 安装 pnpm
RUN npm install -g pnpm@latest

# 创建应用目录
WORKDIR /app

# 创建非 root 用户
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nuxtjs

# ===========================================
# 依赖安装阶段
# ===========================================
FROM base AS deps

# 复制 package 文件
COPY package.json pnpm-lock.yaml ./

# 安装生产依赖
RUN pnpm install --frozen-lockfile --prod

# 安装所有依赖（包括开发依赖）
RUN pnpm install --frozen-lockfile

# ===========================================
# 开发环境
# ===========================================
FROM base AS development

# 复制依赖
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/package.json ./package.json
COPY --from=deps /app/pnpm-lock.yaml ./pnpm-lock.yaml

# 复制源代码
COPY . .

# 设置权限
RUN chown -R nuxtjs:nodejs /app

# 切换到非 root 用户
USER nuxtjs

# 暴露端口
EXPOSE 3000 24678

# 设置环境变量
ENV NODE_ENV=development
ENV NITRO_PORT=3000
ENV NITRO_HOST=0.0.0.0
ENV HMR_PORT=24678

# 健康检查
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
    CMD curl -f http://localhost:3000/api/health || exit 1

# 启动命令
CMD ["dumb-init", "pnpm", "dev"]

# ===========================================
# 构建阶段
# ===========================================
FROM base AS builder

# 复制依赖
COPY --from=deps /app/node_modules ./node_modules
COPY --from=deps /app/package.json ./package.json
COPY --from=deps /app/pnpm-lock.yaml ./pnpm-lock.yaml

# 复制源代码
COPY . .

# 构建应用
RUN pnpm run build

# 清理开发依赖，只保留生产依赖
RUN pnpm prune --prod

# ===========================================
# 生产环境
# ===========================================
FROM base AS production

# 安装生产环境需要的工具
RUN apk add --no-cache \
    tini \
    && rm -rf /var/cache/apk/*

# 创建必要的目录
RUN mkdir -p /app/logs /app/storage && \
    chown -R nuxtjs:nodejs /app

# 复制构建产物和依赖
COPY --from=builder --chown=nuxtjs:nodejs /app/.output /app/.output
COPY --from=builder --chown=nuxtjs:nodejs /app/node_modules /app/node_modules
COPY --from=builder --chown=nuxtjs:nodejs /app/package.json /app/package.json

# 切换到非 root 用户
USER nuxtjs

# 暴露端口
EXPOSE 3000

# 设置环境变量
ENV NODE_ENV=production
ENV NITRO_PORT=3000
ENV NITRO_HOST=0.0.0.0

# 健康检查
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
    CMD curl -f http://localhost:3000/api/health || exit 1

# 启动命令
CMD ["dumb-init", "node", ".output/server/index.mjs"]

# ===========================================
# 测试环境 (可选)
# ===========================================
FROM development AS testing

# 复制测试配置
COPY vitest.config.ts ./
COPY tests/ ./tests/

# 运行测试
RUN pnpm test

# ===========================================
# 镜像元数据
# ===========================================
LABEL maintainer="your-email@example.com"
LABEL version="1.0.0"
LABEL description="Nuxt 4 Template - Modern Full-Stack Application"
LABEL org.opencontainers.image.title="Nuxt4 Template"
LABEL org.opencontainers.image.description="A modern full-stack application template based on Nuxt 4"
LABEL org.opencontainers.image.version="1.0.0"
LABEL org.opencontainers.image.authors="your-email@example.com"
LABEL org.opencontainers.image.url="https://github.com/your-username/nuxt4-template"
LABEL org.opencontainers.image.source="https://github.com/your-username/nuxt4-template"
LABEL org.opencontainers.image.licenses="MIT"

# 健康检查
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node /app/.output/server/index.mjs --health-check || exit 1

# 启动应用
CMD ["dumb-init", "node", "/app/.output/server/index.mjs"]