// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: process.env.NODE_ENV === 'development' },

  modules: [
    '@nuxt/eslint',
    '@nuxt/scripts',
    '@nuxt/ui',
    '@nuxt/image'
  ],

  // 运行时配置
  runtimeConfig: {
    // 私有配置（仅在服务端可用）
    jwtSecret: process.env.JWT_SECRET,
    databaseUrl: process.env.DATABASE_URL,
    redisUrl: process.env.REDIS_URL,
    apiSecret: process.env.API_SECRET,
    mailPassword: process.env.MAIL_PASSWORD,
    awsAccessKeyId: process.env.AWS_ACCESS_KEY_ID,
    awsSecretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    sentryDsn: process.env.SENTRY_DSN,
    
    // 公共配置（客户端和服务端都可用）
    public: {
      appName: process.env.APP_NAME || 'SpeakEasy',
      appVersion: process.env.APP_VERSION || '1.0.0',
      appEnv: process.env.APP_ENV || 'development',
      appUrl: process.env.APP_URL || 'http://localhost:3000',
      apiBaseUrl: process.env.API_BASE_URL || '/api',
      corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:3000',
      featureRegistration: process.env.FEATURE_REGISTRATION === 'true',
      featureEmailVerification: process.env.FEATURE_EMAIL_VERIFICATION === 'true',
      featureSocialLogin: process.env.FEATURE_SOCIAL_LOGIN === 'true'
    }
  },

  // 环境变量配置
  nitro: {
    experimental: {
      wasm: true
    },
    storage: {
      redis: {
        driver: 'redis',
        url: process.env.REDIS_URL
      }
    }
  },

  // CSS配置
  css: [
    '~/assets/css/main.css',
    'naive-ui/es/style/index.css'
  ],

  // 应用配置
  app: {
    head: {
      title: process.env.APP_NAME || 'SpeakEasy',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'SpeakEasy - Cloud Native Application' }
      ]
    }
  },

  // 构建配置
  build: {
    transpile: ['@nuxt/ui', 'naive-ui', 'vueuc', '@css-render/vue3-ssr']
  },

  // 开发服务器配置
  devServer: {
    port: parseInt(process.env.NITRO_PORT || '3000'),
    host: process.env.NITRO_HOST || 'localhost'
  }
})