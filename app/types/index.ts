// 通用类型定义

// 基础类型
export type ID = string | number

// API 响应类型
export interface ApiResponse<T = any> {
  success: boolean
  data?: T
  message?: string
  error?: string
  code?: number
  timestamp?: string
}

// 分页类型
export interface PaginationParams {
  page: number
  pageSize: number
  total?: number
}

export interface PaginatedResponse<T> extends ApiResponse<T[]> {
  pagination: {
    page: number
    pageSize: number
    total: number
    totalPages: number
    hasNext: boolean
    hasPrev: boolean
  }
}

// 排序类型
export type SortOrder = 'asc' | 'desc'

export interface SortParams {
  field: string
  order: SortOrder
}

// 过滤类型
export interface FilterParams {
  [key: string]: any
}

// 查询参数类型
export interface QueryParams extends Partial<PaginationParams>, Partial<SortParams> {
  search?: string
  filters?: FilterParams
}

// 用户相关类型
export interface User {
  id: ID
  username: string
  email: string
  firstName?: string
  lastName?: string
  avatar?: string
  role: UserRole
  status: UserStatus
  emailVerified: boolean
  lastLoginAt?: string
  createdAt: string
  updatedAt: string
}

export type UserRole = 'admin' | 'user' | 'moderator' | 'guest'
export type UserStatus = 'active' | 'inactive' | 'suspended' | 'pending'

export interface UserProfile extends Omit<User, 'role' | 'status'> {
  bio?: string
  website?: string
  location?: string
  birthday?: string
  phone?: string
  preferences: UserPreferences
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'auto'
  language: string
  timezone: string
  notifications: NotificationSettings
}

export interface NotificationSettings {
  email: boolean
  push: boolean
  sms: boolean
  marketing: boolean
}

// 认证相关类型
export interface LoginCredentials {
  email: string
  password: string
  rememberMe?: boolean
}

export interface RegisterData {
  username: string
  email: string
  password: string
  confirmPassword: string
  firstName?: string
  lastName?: string
  agreeToTerms: boolean
}

export interface AuthTokens {
  accessToken: string
  refreshToken: string
  expiresIn: number
  tokenType: string
}

export interface AuthUser extends User {
  permissions: string[]
  tokens: AuthTokens
}

// 文件上传类型
export interface FileUpload {
  id: ID
  filename: string
  originalName: string
  mimeType: string
  size: number
  url: string
  thumbnailUrl?: string
  uploadedBy: ID
  uploadedAt: string
}

export interface UploadProgress {
  loaded: number
  total: number
  percentage: number
}

// 表单相关类型
export interface FormField {
  name: string
  label: string
  type: FormFieldType
  required?: boolean
  placeholder?: string
  defaultValue?: any
  options?: FormFieldOption[]
  validation?: FormFieldValidation
}

export type FormFieldType = 
  | 'text' 
  | 'email' 
  | 'password' 
  | 'number' 
  | 'tel' 
  | 'url' 
  | 'textarea' 
  | 'select' 
  | 'checkbox' 
  | 'radio' 
  | 'date' 
  | 'datetime' 
  | 'file'

export interface FormFieldOption {
  label: string
  value: any
  disabled?: boolean
}

export interface FormFieldValidation {
  min?: number
  max?: number
  minLength?: number
  maxLength?: number
  pattern?: string
  custom?: (value: any) => boolean | string
}

export interface FormErrors {
  [fieldName: string]: string[]
}

// 通知类型
export interface Notification {
  id: ID
  title: string
  message: string
  type: NotificationType
  read: boolean
  createdAt: string
  expiresAt?: string
  actions?: NotificationAction[]
}

export type NotificationType = 'info' | 'success' | 'warning' | 'error'

export interface NotificationAction {
  label: string
  action: string
  style?: 'primary' | 'secondary' | 'danger'
}

// 菜单类型
export interface MenuItem {
  id: ID
  label: string
  icon?: string
  path?: string
  children?: MenuItem[]
  permissions?: string[]
  external?: boolean
  badge?: string | number
  disabled?: boolean
}

// 主题类型
export interface ThemeConfig {
  primary: string
  secondary: string
  accent: string
  background: string
  surface: string
  text: string
  border: string
}

export interface AppTheme {
  name: string
  displayName: string
  colors: {
    light: ThemeConfig
    dark: ThemeConfig
  }
}

// 应用配置类型
export interface AppConfig {
  name: string
  version: string
  description: string
  author: string
  homepage: string
  repository: string
  license: string
  features: FeatureFlags
  api: ApiConfig
  auth: AuthConfig
  upload: UploadConfig
  cache: CacheConfig
}

export interface FeatureFlags {
  registration: boolean
  emailVerification: boolean
  socialLogin: boolean
  twoFactorAuth: boolean
  apiRateLimit: boolean
  maintenanceMode: boolean
}

export interface ApiConfig {
  baseUrl: string
  timeout: number
  retryAttempts: number
  version: string
}

export interface AuthConfig {
  jwtExpiration: number
  refreshExpiration: number
  passwordMinLength: number
  maxLoginAttempts: number
  lockoutDuration: number
}

export interface UploadConfig {
  maxFileSize: number
  allowedTypes: string[]
  maxFiles: number
  storageDriver: 'local' | 's3' | 'oss'
}

export interface CacheConfig {
  driver: 'memory' | 'redis' | 'file'
  ttl: number
  prefix: string
}

// 错误类型
export interface AppError {
  code: string
  message: string
  details?: any
  timestamp: string
  path?: string
  method?: string
  userId?: ID
}

export interface ValidationError {
  field: string
  message: string
  value?: any
}

// 日志类型
export interface LogEntry {
  level: LogLevel
  message: string
  timestamp: string
  context?: any
  userId?: ID
  ip?: string
  userAgent?: string
}

export type LogLevel = 'debug' | 'info' | 'warn' | 'error' | 'fatal'

// 统计类型
export interface Statistics {
  users: {
    total: number
    active: number
    new: number
  }
  content: {
    total: number
    published: number
    draft: number
  }
  traffic: {
    pageViews: number
    uniqueVisitors: number
    bounceRate: number
  }
}

// 搜索类型
export interface SearchParams {
  query: string
  filters?: FilterParams
  sort?: SortParams
  pagination?: PaginationParams
}

export interface SearchResult<T> {
  items: T[]
  total: number
  took: number
  suggestions?: string[]
  facets?: SearchFacet[]
}

export interface SearchFacet {
  field: string
  values: Array<{
    value: string
    count: number
  }>
}

// 工具类型
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>
export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P]
}

// 事件类型
export interface AppEvent<T = any> {
  type: string
  payload: T
  timestamp: string
  source?: string
}

export type EventHandler<T = any> = (event: AppEvent<T>) => void | Promise<void>

// 状态管理类型
export interface StoreState {
  loading: boolean
  error: string | null
  data: any
}

export interface AsyncState<T> extends StoreState {
  data: T | null
}

// 路由类型
export interface RouteMetadata {
  title?: string
  description?: string
  keywords?: string[]
  requiresAuth?: boolean
  permissions?: string[]
  layout?: string
  keepAlive?: boolean
}

// 组件 Props 类型
export interface BaseComponentProps {
  class?: string
  style?: string | object
  id?: string
}

export interface LoadingProps extends BaseComponentProps {
  loading?: boolean
  size?: 'small' | 'medium' | 'large'
  text?: string
}

export interface ButtonProps extends BaseComponentProps {
  type?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger'
  size?: 'small' | 'medium' | 'large'
  disabled?: boolean
  loading?: boolean
  block?: boolean
  ghost?: boolean
  round?: boolean
  icon?: string
}

// 环境类型
export type Environment = 'development' | 'testing' | 'staging' | 'production'

export interface EnvironmentConfig {
  name: Environment
  debug: boolean
  api: {
    baseUrl: string
    timeout: number
  }
  features: FeatureFlags
}

// 导出所有类型
export * from './course'

// 类型守卫
export const isApiResponse = (obj: any): obj is ApiResponse => {
  return obj && typeof obj === 'object' && 'success' in obj
}

export const isUser = (obj: any): obj is User => {
  return obj && typeof obj === 'object' && 'id' in obj && 'email' in obj
}

export const isError = (obj: any): obj is AppError => {
  return obj && typeof obj === 'object' && 'code' in obj && 'message' in obj
}