// API 工具函数

import type { ApiResponse, QueryParams } from '~/types'

/**
 * HTTP 状态码
 */
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  METHOD_NOT_ALLOWED: 405,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
  BAD_GATEWAY: 502,
  SERVICE_UNAVAILABLE: 503,
  GATEWAY_TIMEOUT: 504
} as const

/**
 * API 错误类
 */
export class ApiError extends Error {
  public readonly status: number
  public readonly code: string
  public readonly details?: any

  constructor(message: string, status: number, code?: string, details?: any) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.code = code || 'API_ERROR'
    this.details = details
  }

  static fromResponse(response: Response, data?: any): ApiError {
    const message = data?.message || `HTTP ${response.status}: ${response.statusText}`
    const code = data?.code || 'HTTP_ERROR'
    return new ApiError(message, response.status, code, data)
  }
}

/**
 * 请求配置接口
 */
export interface RequestConfig extends RequestInit {
  baseURL?: string
  timeout?: number
  params?: Record<string, any>
  data?: any
  responseType?: 'json' | 'text' | 'blob' | 'arrayBuffer'
  onUploadProgress?: (progress: ProgressEvent) => void
  onDownloadProgress?: (progress: ProgressEvent) => void
}

/**
 * 响应拦截器类型
 */
export type ResponseInterceptor = (response: Response) => Response | Promise<Response>
export type RequestInterceptor = (config: RequestConfig) => RequestConfig | Promise<RequestConfig>
export type ErrorInterceptor = (error: Error) => Error | Promise<Error>

/**
 * HTTP 客户端类
 */
export class HttpClient {
  private baseURL: string
  private defaultTimeout: number
  private requestInterceptors: RequestInterceptor[] = []
  private responseInterceptors: ResponseInterceptor[] = []
  private errorInterceptors: ErrorInterceptor[] = []

  constructor(baseURL = '', timeout = 30000) {
    this.baseURL = baseURL
    this.defaultTimeout = timeout
  }

  /**
   * 添加请求拦截器
   */
  addRequestInterceptor(interceptor: RequestInterceptor): void {
    this.requestInterceptors.push(interceptor)
  }

  /**
   * 添加响应拦截器
   */
  addResponseInterceptor(interceptor: ResponseInterceptor): void {
    this.responseInterceptors.push(interceptor)
  }

  /**
   * 添加错误拦截器
   */
  addErrorInterceptor(interceptor: ErrorInterceptor): void {
    this.errorInterceptors.push(interceptor)
  }

  /**
   * 构建完整 URL
   */
  private buildURL(url: string, params?: Record<string, any>): string {
    const fullURL = url.startsWith('http') ? url : `${this.baseURL}${url}`
    
    if (params && Object.keys(params).length > 0) {
      const searchParams = new URLSearchParams()
      Object.entries(params).forEach(([key, value]) => {
        if (value !== null && value !== undefined) {
          if (Array.isArray(value)) {
            value.forEach(v => searchParams.append(key, String(v)))
          } else {
            searchParams.append(key, String(value))
          }
        }
      })
      const separator = fullURL.includes('?') ? '&' : '?'
      return `${fullURL}${separator}${searchParams.toString()}`
    }
    
    return fullURL
  }

  /**
   * 处理请求体
   */
  private processRequestBody(data: any, headers: Headers): BodyInit | null {
    if (!data) return null

    if (data instanceof FormData) {
      return data
    }

    if (data instanceof URLSearchParams) {
      headers.set('Content-Type', 'application/x-www-form-urlencoded')
      return data
    }

    if (typeof data === 'object') {
      headers.set('Content-Type', 'application/json')
      return JSON.stringify(data)
    }

    return String(data)
  }

  /**
   * 处理响应
   */
  private async processResponse<T>(response: Response, responseType: string = 'json'): Promise<T> {
    if (!response.ok) {
      let errorData: any
      try {
        errorData = await response.json()
      } catch {
        errorData = { message: response.statusText }
      }
      throw ApiError.fromResponse(response, errorData)
    }

    switch (responseType) {
      case 'json':
        return await response.json()
      case 'text':
        return await response.text() as unknown as T
      case 'blob':
        return await response.blob() as unknown as T
      case 'arrayBuffer':
        return await response.arrayBuffer() as unknown as T
      default:
        return await response.json()
    }
  }

  /**
   * 执行请求
   */
  async request<T = any>(url: string, config: RequestConfig = {}): Promise<T> {
    try {
      // 应用请求拦截器
      let finalConfig = { ...config }
      for (const interceptor of this.requestInterceptors) {
        finalConfig = await interceptor(finalConfig)
      }

      const {
        params,
        data,
        timeout = this.defaultTimeout,
        responseType = 'json',
        ...fetchConfig
      } = finalConfig

      // 构建 URL
      const fullURL = this.buildURL(url, params)

      // 设置默认 headers
      const headers = new Headers(fetchConfig.headers)
      if (!headers.has('Accept')) {
        headers.set('Accept', 'application/json')
      }

      // 处理请求体
      const body = this.processRequestBody(data, headers)

      // 创建 AbortController 用于超时控制
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), timeout)

      // 执行请求
      let response = await fetch(fullURL, {
        ...fetchConfig,
        headers,
        body,
        signal: controller.signal
      })

      clearTimeout(timeoutId)

      // 应用响应拦截器
      for (const interceptor of this.responseInterceptors) {
        response = await interceptor(response)
      }

      // 处理响应
      return await this.processResponse<T>(response, responseType)
    } catch (error) {
      // 应用错误拦截器
      let finalError = error as Error
      for (const interceptor of this.errorInterceptors) {
        finalError = await interceptor(finalError)
      }
      throw finalError
    }
  }

  /**
   * GET 请求
   */
  get<T = any>(url: string, config?: Omit<RequestConfig, 'method'>): Promise<T> {
    return this.request<T>(url, { ...config, method: 'GET' })
  }

  /**
   * POST 请求
   */
  post<T = any>(url: string, data?: any, config?: Omit<RequestConfig, 'method' | 'data'>): Promise<T> {
    return this.request<T>(url, { ...config, method: 'POST', data })
  }

  /**
   * PUT 请求
   */
  put<T = any>(url: string, data?: any, config?: Omit<RequestConfig, 'method' | 'data'>): Promise<T> {
    return this.request<T>(url, { ...config, method: 'PUT', data })
  }

  /**
   * PATCH 请求
   */
  patch<T = any>(url: string, data?: any, config?: Omit<RequestConfig, 'method' | 'data'>): Promise<T> {
    return this.request<T>(url, { ...config, method: 'PATCH', data })
  }

  /**
   * DELETE 请求
   */
  delete<T = any>(url: string, config?: Omit<RequestConfig, 'method'>): Promise<T> {
    return this.request<T>(url, { ...config, method: 'DELETE' })
  }

  /**
   * HEAD 请求
   */
  head<T = any>(url: string, config?: Omit<RequestConfig, 'method'>): Promise<T> {
    return this.request<T>(url, { ...config, method: 'HEAD' })
  }

  /**
   * OPTIONS 请求
   */
  options<T = any>(url: string, config?: Omit<RequestConfig, 'method'>): Promise<T> {
    return this.request<T>(url, { ...config, method: 'OPTIONS' })
  }
}

/**
 * 创建 HTTP 客户端实例
 */
export function createHttpClient(baseURL?: string, timeout?: number): HttpClient {
  const client = new HttpClient(baseURL, timeout)
  
  // 添加默认请求拦截器
  client.addRequestInterceptor(async (config) => {
    // 添加认证 token
    if (process.client) {
      const token = localStorage.getItem('auth_token')
      if (token && config.headers) {
        const headers = new Headers(config.headers)
        headers.set('Authorization', `Bearer ${token}`)
        config.headers = headers
      }
    }
    return config
  })

  // 添加默认响应拦截器
  client.addResponseInterceptor(async (response) => {
    // 处理 401 未授权
    if (response.status === HTTP_STATUS.UNAUTHORIZED) {
      if (process.client) {
        localStorage.removeItem('auth_token')
        // 可以在这里触发登录页面跳转
        window.location.href = '/login'
      }
    }
    return response
  })

  // 添加默认错误拦截器
  client.addErrorInterceptor(async (error) => {
    // 处理网络错误
    if (error.name === 'AbortError') {
      throw new ApiError('请求超时', 0, 'TIMEOUT')
    }
    
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      throw new ApiError('网络连接失败', 0, 'NETWORK_ERROR')
    }
    
    return error
  })

  return client
}

/**
 * 默认 API 客户端
 */
export const api = createHttpClient('/api')

/**
 * API 响应包装器
 */
export function createApiResponse<T>(data: T, message?: string): ApiResponse<T> {
  return {
    success: true,
    data,
    message,
    timestamp: new Date().toISOString()
  }
}

export function createApiError(message: string, code?: string, details?: any): ApiResponse {
  return {
    success: false,
    error: message,
    code,
    details,
    timestamp: new Date().toISOString()
  }
}

/**
 * 查询参数构建器
 */
export function buildQueryParams(params: QueryParams): Record<string, any> {
  const query: Record<string, any> = {}
  
  if (params.page !== undefined) query.page = params.page
  if (params.pageSize !== undefined) query.pageSize = params.pageSize
  if (params.search) query.search = params.search
  if (params.field && params.order) {
    query.sortBy = params.field
    query.sortOrder = params.order
  }
  if (params.filters) {
    Object.assign(query, params.filters)
  }
  
  return query
}

/**
 * 文件上传工具
 */
export async function uploadFile(
  file: File,
  url: string = '/api/upload',
  onProgress?: (progress: number) => void
): Promise<any> {
  return new Promise((resolve, reject) => {
    const formData = new FormData()
    formData.append('file', file)
    
    const xhr = new XMLHttpRequest()
    
    xhr.upload.addEventListener('progress', (event) => {
      if (event.lengthComputable && onProgress) {
        const progress = Math.round((event.loaded / event.total) * 100)
        onProgress(progress)
      }
    })
    
    xhr.addEventListener('load', () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        try {
          const response = JSON.parse(xhr.responseText)
          resolve(response)
        } catch {
          resolve(xhr.responseText)
        }
      } else {
        reject(new ApiError(`Upload failed: ${xhr.statusText}`, xhr.status))
      }
    })
    
    xhr.addEventListener('error', () => {
      reject(new ApiError('Upload failed: Network error', 0, 'NETWORK_ERROR'))
    })
    
    xhr.addEventListener('timeout', () => {
      reject(new ApiError('Upload failed: Timeout', 0, 'TIMEOUT'))
    })
    
    xhr.open('POST', url)
    
    // 添加认证 token
    if (process.client) {
      const token = localStorage.getItem('auth_token')
      if (token) {
        xhr.setRequestHeader('Authorization', `Bearer ${token}`)
      }
    }
    
    xhr.send(formData)
  })
}

/**
 * 批量上传文件
 */
export async function uploadFiles(
  files: File[],
  url: string = '/api/upload/batch',
  onProgress?: (progress: number) => void
): Promise<any[]> {
  const results: any[] = []
  let completed = 0
  
  for (const file of files) {
    try {
      const result = await uploadFile(file, url, (fileProgress) => {
        const totalProgress = Math.round(((completed + fileProgress / 100) / files.length) * 100)
        onProgress?.(totalProgress)
      })
      results.push(result)
      completed++
      onProgress?.(Math.round((completed / files.length) * 100))
    } catch (error) {
      results.push({ error: error.message })
      completed++
    }
  }
  
  return results
}

/**
 * 下载文件
 */
export async function downloadFile(
  url: string,
  filename?: string,
  onProgress?: (progress: number) => void
): Promise<void> {
  const response = await fetch(url)
  
  if (!response.ok) {
    throw new ApiError(`Download failed: ${response.statusText}`, response.status)
  }
  
  const contentLength = response.headers.get('Content-Length')
  const total = contentLength ? parseInt(contentLength, 10) : 0
  
  const reader = response.body?.getReader()
  if (!reader) {
    throw new ApiError('Failed to read response body', 0)
  }
  
  const chunks: Uint8Array[] = []
  let loaded = 0
  
  while (true) {
    const { done, value } = await reader.read()
    
    if (done) break
    
    chunks.push(value)
    loaded += value.length
    
    if (total > 0 && onProgress) {
      const progress = Math.round((loaded / total) * 100)
      onProgress(progress)
    }
  }
  
  const blob = new Blob(chunks)
  const downloadUrl = URL.createObjectURL(blob)
  
  const link = document.createElement('a')
  link.href = downloadUrl
  link.download = filename || 'download'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  
  URL.revokeObjectURL(downloadUrl)
}

/**
 * 导出 API 工具
 */
export default {
  HttpClient,
  ApiError,
  HTTP_STATUS,
  api,
  createHttpClient,
  createApiResponse,
  createApiError,
  buildQueryParams,
  uploadFile,
  uploadFiles,
  downloadFile
}