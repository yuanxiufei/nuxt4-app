// 测试环境设置文件

import { vi } from 'vitest'
import { config } from '@vue/test-utils'
import { createI18n } from 'vue-i18n'

// 全局测试配置
config.global.plugins = [
  // 国际化插件
  createI18n({
    legacy: false,
    locale: 'zh-CN',
    fallbackLocale: 'en-US',
    messages: {
      'zh-CN': {
        hello: '你好',
        welcome: '欢迎'
      },
      'en-US': {
        hello: 'Hello',
        welcome: 'Welcome'
      }
    }
  })
]

// 全局 mocks
config.global.mocks = {
  $t: (key: string) => key,
  $route: {
    path: '/',
    params: {},
    query: {},
    meta: {}
  },
  $router: {
    push: vi.fn(),
    replace: vi.fn(),
    go: vi.fn(),
    back: vi.fn(),
    forward: vi.fn()
  }
}

// 全局 stubs
config.global.stubs = {
  NuxtLink: {
    template: '<a><slot /></a>'
  },
  NuxtPage: {
    template: '<div><slot /></div>'
  },
  ClientOnly: {
    template: '<div><slot /></div>'
  },
  Icon: {
    template: '<span class="icon"></span>'
  }
}

// Mock Nuxt 组合式函数
vi.mock('#app', () => ({
  useHead: vi.fn(),
  useSeoMeta: vi.fn(),
  useRuntimeConfig: vi.fn(() => ({
    public: {
      appName: 'Test App',
      appVersion: '1.0.0',
      apiBaseUrl: '/api'
    }
  })),
  useRoute: vi.fn(() => ({
    path: '/',
    params: {},
    query: {},
    meta: {}
  })),
  useRouter: vi.fn(() => ({
    push: vi.fn(),
    replace: vi.fn(),
    go: vi.fn(),
    back: vi.fn(),
    forward: vi.fn()
  })),
  navigateTo: vi.fn(),
  defineNuxtPlugin: vi.fn(),
  definePageMeta: vi.fn()
}))

// Mock Vue Router
vi.mock('vue-router', () => ({
  useRoute: vi.fn(() => ({
    path: '/',
    params: {},
    query: {},
    meta: {}
  })),
  useRouter: vi.fn(() => ({
    push: vi.fn(),
    replace: vi.fn(),
    go: vi.fn(),
    back: vi.fn(),
    forward: vi.fn()
  }))
}))

// Mock localStorage
Object.defineProperty(window, 'localStorage', {
  value: {
    getItem: vi.fn(),
    setItem: vi.fn(),
    removeItem: vi.fn(),
    clear: vi.fn()
  },
  writable: true
})

// Mock sessionStorage
Object.defineProperty(window, 'sessionStorage', {
  value: {
    getItem: vi.fn(),
    setItem: vi.fn(),
    removeItem: vi.fn(),
    clear: vi.fn()
  },
  writable: true
})

// Mock fetch
global.fetch = vi.fn()

// Mock IntersectionObserver
global.IntersectionObserver = vi.fn(() => ({
  observe: vi.fn(),
  disconnect: vi.fn(),
  unobserve: vi.fn()
}))

// Mock ResizeObserver
global.ResizeObserver = vi.fn(() => ({
  observe: vi.fn(),
  disconnect: vi.fn(),
  unobserve: vi.fn()
}))

// Mock matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  value: vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn()
  }))
})

// Mock console methods for cleaner test output
const originalConsoleError = console.error
const originalConsoleWarn = console.warn

beforeEach(() => {
  // 重置所有 mocks
  vi.clearAllMocks()
  
  // 重置 localStorage 和 sessionStorage
  vi.mocked(localStorage.getItem).mockReturnValue(null)
  vi.mocked(sessionStorage.getItem).mockReturnValue(null)
  
  // 重置 fetch
  vi.mocked(fetch).mockResolvedValue({
    ok: true,
    status: 200,
    json: vi.fn().mockResolvedValue({}),
    text: vi.fn().mockResolvedValue(''),
    blob: vi.fn().mockResolvedValue(new Blob()),
    arrayBuffer: vi.fn().mockResolvedValue(new ArrayBuffer(0))
  } as any)
})

beforeAll(() => {
  // 抑制特定的控制台输出
  console.error = (...args: any[]) => {
    if (
      typeof args[0] === 'string' &&
      (args[0].includes('[Vue warn]') ||
       args[0].includes('Download the Vue Devtools'))
    ) {
      return
    }
    originalConsoleError(...args)
  }
  
  console.warn = (...args: any[]) => {
    if (
      typeof args[0] === 'string' &&
      args[0].includes('[Vue warn]')
    ) {
      return
    }
    originalConsoleWarn(...args)
  }
})

afterAll(() => {
  // 恢复原始的 console 方法
  console.error = originalConsoleError
  console.warn = originalConsoleWarn
})

// 导出测试工具函数
export const createMockUser = () => ({
  id: '1',
  username: 'testuser',
  email: 'test@example.com',
  firstName: 'Test',
  lastName: 'User',
  role: 'user' as const,
  status: 'active' as const,
  emailVerified: true,
  createdAt: '2024-01-01T00:00:00Z',
  updatedAt: '2024-01-01T00:00:00Z'
})

export const createMockApiResponse = <T>(data: T, success = true) => ({
  success,
  data,
  message: success ? 'Success' : 'Error',
  timestamp: new Date().toISOString()
})

export const mockApiCall = <T>(data: T, delay = 0) => {
  return new Promise<T>((resolve) => {
    setTimeout(() => resolve(data), delay)
  })
}

export const mockApiError = (message = 'API Error', status = 500) => {
  const error = new Error(message) as any
  error.status = status
  return Promise.reject(error)
}

// 测试数据工厂
export const testDataFactory = {
  user: createMockUser,
  apiResponse: createMockApiResponse,
  course: () => ({
    id: '1',
    title: 'Test Course',
    description: 'A test course',
    level: 'beginner' as const,
    type: 'speaking' as const,
    status: 'published' as const,
    duration: 60,
    lessonsCount: 10,
    studentsCount: 100,
    rating: 4.5,
    reviewsCount: 50,
    price: 99.99,
    isFree: false,
    isPopular: true,
    isFeatured: false,
    tags: ['test', 'course'],
    instructor: {
      id: '1',
      name: 'Test Instructor',
      avatar: '/avatar.jpg',
      bio: 'Test instructor bio',
      title: 'Senior Instructor',
      experience: 5,
      rating: 4.8,
      studentsCount: 1000,
      coursesCount: 10,
      specialties: ['speaking', 'grammar']
    },
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  })
}