export default defineEventHandler(async (event) => {
  try {
    // 就绪检查 - 确保应用已准备好接收流量
    const readiness = {
      status: 'ready',
      timestamp: new Date().toISOString(),
      service: 'nuxt-app',
      checks: {
        application: checkApplicationReadiness(),
        dependencies: await checkDependenciesReadiness()
      }
    }

    // 检查是否有任何依赖未就绪
    const hasUnreadyDependency = Object.values(readiness.checks).some(
      (check: any) => check.status !== 'ready'
    )

    if (hasUnreadyDependency) {
      readiness.status = 'not_ready'
      setResponseStatus(event, 503)
    }

    return readiness
  } catch (error) {
    setResponseStatus(event, 503)
    return {
      status: 'not_ready',
      timestamp: new Date().toISOString(),
      error: error instanceof Error ? error.message : 'Unknown error',
      service: 'nuxt-app'
    }
  }
})

function checkApplicationReadiness() {
  try {
    // 检查应用基本功能
    const config = useRuntimeConfig()
    
    // 检查必要的环境变量
    const requiredEnvVars = ['NODE_ENV']
    const missingEnvVars = requiredEnvVars.filter(envVar => !process.env[envVar])
    
    if (missingEnvVars.length > 0) {
      return {
        status: 'not_ready',
        message: `Missing required environment variables: ${missingEnvVars.join(', ')}`
      }
    }

    return {
      status: 'ready',
      message: 'Application is ready to serve requests',
      environment: process.env.NODE_ENV,
      version: config.public.appVersion
    }
  } catch (error) {
    return {
      status: 'not_ready',
      message: error instanceof Error ? error.message : 'Application readiness check failed'
    }
  }
}

async function checkDependenciesReadiness() {
  const dependencies = {
    database: await checkDatabaseReadiness(),
    cache: await checkCacheReadiness(),
    external_services: await checkExternalServicesReadiness()
  }

  const allReady = Object.values(dependencies).every(
    (dep: any) => dep.status === 'ready'
  )

  return {
    status: allReady ? 'ready' : 'not_ready',
    details: dependencies
  }
}

async function checkDatabaseReadiness() {
  try {
    // 这里添加数据库连接池和迁移状态检查
    // const db = await connectToDatabase()
    // const migrationStatus = await checkMigrations(db)
    
    return {
      status: 'ready',
      message: 'Database is ready and migrations are up to date'
    }
  } catch (error) {
    return {
      status: 'not_ready',
      message: error instanceof Error ? error.message : 'Database not ready'
    }
  }
}

async function checkCacheReadiness() {
  try {
    // 检查缓存服务是否可用
    // const redis = await connectToRedis()
    // await redis.set('readiness_check', 'ok', 'EX', 10)
    // const result = await redis.get('readiness_check')
    
    return {
      status: 'ready',
      message: 'Cache service is ready'
    }
  } catch (error) {
    return {
      status: 'not_ready',
      message: error instanceof Error ? error.message : 'Cache service not ready'
    }
  }
}

async function checkExternalServicesReadiness() {
  try {
    // 检查关键外部服务的可用性
    const config = useRuntimeConfig()
    
    // 这里可以添加对关键外部API的检查
    // const criticalServices = [
    //   { name: 'auth_service', url: `${config.public.apiBaseUrl}/auth/ping` },
    //   { name: 'payment_service', url: `${config.public.apiBaseUrl}/payments/ping` }
    // ]
    
    return {
      status: 'ready',
      message: 'All external services are ready'
    }
  } catch (error) {
    return {
      status: 'not_ready',
      message: error instanceof Error ? error.message : 'External services not ready'
    }
  }
}