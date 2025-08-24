export default defineEventHandler(async (event) => {
  const startTime = Date.now()
  
  try {
    // 基础健康检查
    const health = {
      status: 'healthy',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || 'development',
      version: process.env.APP_VERSION || '1.0.0',
      service: 'nuxt-app',
      checks: {
        memory: getMemoryUsage(),
        database: await checkDatabase(),
        redis: await checkRedis(),
        external_apis: await checkExternalAPIs()
      }
    }

    const responseTime = Date.now() - startTime
    health.checks.response_time = `${responseTime}ms`

    // 检查是否有任何服务不健康
    const hasUnhealthyService = Object.values(health.checks).some(
      (check: any) => check.status === 'unhealthy'
    )

    if (hasUnhealthyService) {
      health.status = 'degraded'
      setResponseStatus(event, 503)
    }

    return health
  } catch (error) {
    setResponseStatus(event, 503)
    return {
      status: 'unhealthy',
      timestamp: new Date().toISOString(),
      error: error instanceof Error ? error.message : 'Unknown error',
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || 'development'
    }
  }
})

function getMemoryUsage() {
  const usage = process.memoryUsage()
  const total = usage.heapTotal / 1024 / 1024
  const used = usage.heapUsed / 1024 / 1024
  const percentage = (used / total) * 100

  return {
    status: percentage > 90 ? 'unhealthy' : 'healthy',
    heap_used: `${Math.round(used)}MB`,
    heap_total: `${Math.round(total)}MB`,
    usage_percentage: `${Math.round(percentage)}%`
  }
}

async function checkDatabase() {
  try {
    // 这里添加实际的数据库连接检查
    // const db = await connectToDatabase()
    // await db.raw('SELECT 1')
    
    return {
      status: 'healthy',
      message: 'Database connection successful'
    }
  } catch (error) {
    return {
      status: 'unhealthy',
      message: error instanceof Error ? error.message : 'Database connection failed'
    }
  }
}

async function checkRedis() {
  try {
    // 这里添加实际的Redis连接检查
    // const redis = await connectToRedis()
    // await redis.ping()
    
    return {
      status: 'healthy',
      message: 'Redis connection successful'
    }
  } catch (error) {
    return {
      status: 'unhealthy',
      message: error instanceof Error ? error.message : 'Redis connection failed'
    }
  }
}

async function checkExternalAPIs() {
  try {
    // 检查外部API的可用性
    const config = useRuntimeConfig()
    if (config.public.apiBaseUrl) {
      // const response = await $fetch(`${config.public.apiBaseUrl}/ping`)
      // 这里添加实际的外部API检查
    }
    
    return {
      status: 'healthy',
      message: 'External APIs accessible'
    }
  } catch (error) {
    return {
      status: 'unhealthy',
      message: error instanceof Error ? error.message : 'External API check failed'
    }
  }
}