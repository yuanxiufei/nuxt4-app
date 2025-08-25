// 工具函数库

/**
 * 字符串工具函数
 */
export const stringUtils = {
  /**
   * 首字母大写
   */
  capitalize: (str: string): string => {
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase()
  },

  /**
   * 驼峰命名转换
   */
  camelCase: (str: string): string => {
    return str.replace(/[-_\s]+(.)?/g, (_, char) => char ? char.toUpperCase() : '')
  },

  /**
   * 短横线命名转换
   */
  kebabCase: (str: string): string => {
    return str.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase()
  },

  /**
   * 下划线命名转换
   */
  snakeCase: (str: string): string => {
    return str.replace(/([a-z])([A-Z])/g, '$1_$2').toLowerCase()
  },

  /**
   * 截断字符串
   */
  truncate: (str: string, length: number, suffix = '...'): string => {
    if (str.length <= length) return str
    return str.slice(0, length) + suffix
  },

  /**
   * 移除 HTML 标签
   */
  stripHtml: (str: string): string => {
    return str.replace(/<[^>]*>/g, '')
  },

  /**
   * 生成随机字符串
   */
  random: (length = 8): string => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
    let result = ''
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return result
  },

  /**
   * 生成 UUID
   */
  uuid: (): string => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = Math.random() * 16 | 0
      const v = c === 'x' ? r : (r & 0x3 | 0x8)
      return v.toString(16)
    })
  },

  /**
   * 检查是否为空字符串
   */
  isEmpty: (str: string | null | undefined): boolean => {
    return !str || str.trim().length === 0
  },

  /**
   * 检查是否为有效邮箱
   */
  isEmail: (str: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(str)
  },

  /**
   * 检查是否为有效 URL
   */
  isUrl: (str: string): boolean => {
    try {
      new URL(str)
      return true
    } catch {
      return false
    }
  }
}

/**
 * 数组工具函数
 */
export const arrayUtils = {
  /**
   * 数组去重
   */
  unique: <T>(arr: T[]): T[] => {
    return [...new Set(arr)]
  },

  /**
   * 根据属性去重
   */
  uniqueBy: <T>(arr: T[], key: keyof T): T[] => {
    const seen = new Set()
    return arr.filter(item => {
      const value = item[key]
      if (seen.has(value)) {
        return false
      }
      seen.add(value)
      return true
    })
  },

  /**
   * 数组分组
   */
  groupBy: <T>(arr: T[], key: keyof T): Record<string, T[]> => {
    return arr.reduce((groups, item) => {
      const group = String(item[key])
      groups[group] = groups[group] || []
      groups[group].push(item)
      return groups
    }, {} as Record<string, T[]>)
  },

  /**
   * 数组分块
   */
  chunk: <T>(arr: T[], size: number): T[][] => {
    const chunks: T[][] = []
    for (let i = 0; i < arr.length; i += size) {
      chunks.push(arr.slice(i, i + size))
    }
    return chunks
  },

  /**
   * 数组打乱
   */
  shuffle: <T>(arr: T[]): T[] => {
    const shuffled = [...arr]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    return shuffled
  },

  /**
   * 数组求和
   */
  sum: (arr: number[]): number => {
    return arr.reduce((sum, num) => sum + num, 0)
  },

  /**
   * 数组平均值
   */
  average: (arr: number[]): number => {
    return arr.length > 0 ? arrayUtils.sum(arr) / arr.length : 0
  },

  /**
   * 数组最大值
   */
  max: (arr: number[]): number => {
    return Math.max(...arr)
  },

  /**
   * 数组最小值
   */
  min: (arr: number[]): number => {
    return Math.min(...arr)
  },

  /**
   * 数组排序
   */
  sortBy: <T>(arr: T[], key: keyof T, order: 'asc' | 'desc' = 'asc'): T[] => {
    return [...arr].sort((a, b) => {
      const aVal = a[key]
      const bVal = b[key]
      if (aVal < bVal) return order === 'asc' ? -1 : 1
      if (aVal > bVal) return order === 'asc' ? 1 : -1
      return 0
    })
  }
}

/**
 * 对象工具函数
 */
export const objectUtils = {
  /**
   * 深拷贝
   */
  deepClone: <T>(obj: T): T => {
    if (obj === null || typeof obj !== 'object') return obj
    if (obj instanceof Date) return new Date(obj.getTime()) as unknown as T
    if (obj instanceof Array) return obj.map(item => objectUtils.deepClone(item)) as unknown as T
    if (typeof obj === 'object') {
      const cloned = {} as T
      for (const key in obj) {
        if (obj.hasOwnProperty(key)) {
          cloned[key] = objectUtils.deepClone(obj[key])
        }
      }
      return cloned
    }
    return obj
  },

  /**
   * 深度合并对象
   */
  deepMerge: <T extends Record<string, any>>(target: T, ...sources: Partial<T>[]): T => {
    if (!sources.length) return target
    const source = sources.shift()
    
    if (objectUtils.isObject(target) && objectUtils.isObject(source)) {
      for (const key in source) {
        if (objectUtils.isObject(source[key])) {
          if (!target[key]) Object.assign(target, { [key]: {} })
          objectUtils.deepMerge(target[key], source[key])
        } else {
          Object.assign(target, { [key]: source[key] })
        }
      }
    }
    
    return objectUtils.deepMerge(target, ...sources)
  },

  /**
   * 检查是否为对象
   */
  isObject: (item: any): boolean => {
    return item && typeof item === 'object' && !Array.isArray(item)
  },

  /**
   * 获取嵌套属性值
   */
  get: (obj: any, path: string, defaultValue?: any): any => {
    const keys = path.split('.')
    let result = obj
    
    for (const key of keys) {
      if (result === null || result === undefined) {
        return defaultValue
      }
      result = result[key]
    }
    
    return result !== undefined ? result : defaultValue
  },

  /**
   * 设置嵌套属性值
   */
  set: (obj: any, path: string, value: any): void => {
    const keys = path.split('.')
    let current = obj
    
    for (let i = 0; i < keys.length - 1; i++) {
      const key = keys[i]
      if (!(key in current) || !objectUtils.isObject(current[key])) {
        current[key] = {}
      }
      current = current[key]
    }
    
    current[keys[keys.length - 1]] = value
  },

  /**
   * 删除对象属性
   */
  omit: <T extends Record<string, any>, K extends keyof T>(obj: T, keys: K[]): Omit<T, K> => {
    const result = { ...obj }
    keys.forEach(key => delete result[key])
    return result
  },

  /**
   * 选择对象属性
   */
  pick: <T extends Record<string, any>, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> => {
    const result = {} as Pick<T, K>
    keys.forEach(key => {
      if (key in obj) {
        result[key] = obj[key]
      }
    })
    return result
  },

  /**
   * 检查对象是否为空
   */
  isEmpty: (obj: any): boolean => {
    if (obj === null || obj === undefined) return true
    if (Array.isArray(obj)) return obj.length === 0
    if (typeof obj === 'object') return Object.keys(obj).length === 0
    return false
  }
}

/**
 * 数字工具函数
 */
export const numberUtils = {
  /**
   * 格式化数字
   */
  format: (num: number, decimals = 2): string => {
    return num.toLocaleString('zh-CN', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    })
  },

  /**
   * 格式化货币
   */
  currency: (num: number, currency = 'CNY'): string => {
    return new Intl.NumberFormat('zh-CN', {
      style: 'currency',
      currency
    }).format(num)
  },

  /**
   * 格式化百分比
   */
  percentage: (num: number, decimals = 1): string => {
    return (num * 100).toFixed(decimals) + '%'
  },

  /**
   * 随机数
   */
  random: (min: number, max: number): number => {
    return Math.floor(Math.random() * (max - min + 1)) + min
  },

  /**
   * 限制数字范围
   */
  clamp: (num: number, min: number, max: number): number => {
    return Math.min(Math.max(num, min), max)
  },

  /**
   * 四舍五入到指定小数位
   */
  round: (num: number, decimals = 0): number => {
    const factor = Math.pow(10, decimals)
    return Math.round(num * factor) / factor
  },

  /**
   * 检查是否为数字
   */
  isNumber: (value: any): boolean => {
    return typeof value === 'number' && !isNaN(value) && isFinite(value)
  },

  /**
   * 文件大小格式化
   */
  fileSize: (bytes: number): string => {
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB']
    if (bytes === 0) return '0 B'
    const i = Math.floor(Math.log(bytes) / Math.log(1024))
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i]
  }
}

/**
 * 日期工具函数
 */
export const dateUtils = {
  /**
   * 格式化日期
   */
  format: (date: Date | string | number, format = 'YYYY-MM-DD HH:mm:ss'): string => {
    const d = new Date(date)
    const year = d.getFullYear()
    const month = String(d.getMonth() + 1).padStart(2, '0')
    const day = String(d.getDate()).padStart(2, '0')
    const hours = String(d.getHours()).padStart(2, '0')
    const minutes = String(d.getMinutes()).padStart(2, '0')
    const seconds = String(d.getSeconds()).padStart(2, '0')
    
    return format
      .replace('YYYY', String(year))
      .replace('MM', month)
      .replace('DD', day)
      .replace('HH', hours)
      .replace('mm', minutes)
      .replace('ss', seconds)
  },

  /**
   * 相对时间
   */
  relative: (date: Date | string | number): string => {
    const now = new Date()
    const target = new Date(date)
    const diff = now.getTime() - target.getTime()
    const seconds = Math.floor(diff / 1000)
    const minutes = Math.floor(seconds / 60)
    const hours = Math.floor(minutes / 60)
    const days = Math.floor(hours / 24)
    const months = Math.floor(days / 30)
    const years = Math.floor(days / 365)
    
    if (years > 0) return `${years}年前`
    if (months > 0) return `${months}个月前`
    if (days > 0) return `${days}天前`
    if (hours > 0) return `${hours}小时前`
    if (minutes > 0) return `${minutes}分钟前`
    return '刚刚'
  },

  /**
   * 添加时间
   */
  add: (date: Date | string | number, amount: number, unit: 'days' | 'hours' | 'minutes' | 'seconds'): Date => {
    const d = new Date(date)
    switch (unit) {
      case 'days':
        d.setDate(d.getDate() + amount)
        break
      case 'hours':
        d.setHours(d.getHours() + amount)
        break
      case 'minutes':
        d.setMinutes(d.getMinutes() + amount)
        break
      case 'seconds':
        d.setSeconds(d.getSeconds() + amount)
        break
    }
    return d
  },

  /**
   * 检查是否为今天
   */
  isToday: (date: Date | string | number): boolean => {
    const today = new Date()
    const target = new Date(date)
    return today.toDateString() === target.toDateString()
  },

  /**
   * 检查是否为有效日期
   */
  isValid: (date: any): boolean => {
    return date instanceof Date && !isNaN(date.getTime())
  },

  /**
   * 获取日期范围
   */
  range: (start: Date | string | number, end: Date | string | number): Date[] => {
    const startDate = new Date(start)
    const endDate = new Date(end)
    const dates: Date[] = []
    
    const current = new Date(startDate)
    while (current <= endDate) {
      dates.push(new Date(current))
      current.setDate(current.getDate() + 1)
    }
    
    return dates
  }
}

/**
 * 防抖函数
 */
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout | null = null
  
  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
}

/**
 * 节流函数
 */
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let lastTime = 0
  
  return (...args: Parameters<T>) => {
    const now = Date.now()
    if (now - lastTime >= wait) {
      lastTime = now
      func(...args)
    }
  }
}

/**
 * 延迟函数
 */
export const delay = (ms: number): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms))
}

/**
 * 重试函数
 */
export const retry = async <T>(
  fn: () => Promise<T>,
  attempts: number = 3,
  delayMs: number = 1000
): Promise<T> => {
  try {
    return await fn()
  } catch (error) {
    if (attempts <= 1) throw error
    await delay(delayMs)
    return retry(fn, attempts - 1, delayMs)
  }
}

/**
 * 本地存储工具
 */
export const storage = {
  /**
   * 设置本地存储
   */
  set: (key: string, value: any): void => {
    if (process.client) {
      try {
        localStorage.setItem(key, JSON.stringify(value))
      } catch (error) {
        console.error('Failed to set localStorage:', error)
      }
    }
  },

  /**
   * 获取本地存储
   */
  get: <T = any>(key: string, defaultValue?: T): T | null => {
    if (process.client) {
      try {
        const item = localStorage.getItem(key)
        return item ? JSON.parse(item) : defaultValue || null
      } catch (error) {
        console.error('Failed to get localStorage:', error)
        return defaultValue || null
      }
    }
    return defaultValue || null
  },

  /**
   * 删除本地存储
   */
  remove: (key: string): void => {
    if (process.client) {
      try {
        localStorage.removeItem(key)
      } catch (error) {
        console.error('Failed to remove localStorage:', error)
      }
    }
  },

  /**
   * 清空本地存储
   */
  clear: (): void => {
    if (process.client) {
      try {
        localStorage.clear()
      } catch (error) {
        console.error('Failed to clear localStorage:', error)
      }
    }
  }
}

/**
 * URL 工具函数
 */
export const urlUtils = {
  /**
   * 构建查询字符串
   */
  buildQuery: (params: Record<string, any>): string => {
    const query = new URLSearchParams()
    
    Object.entries(params).forEach(([key, value]) => {
      if (value !== null && value !== undefined && value !== '') {
        if (Array.isArray(value)) {
          value.forEach(v => query.append(key, String(v)))
        } else {
          query.append(key, String(value))
        }
      }
    })
    
    return query.toString()
  },

  /**
   * 解析查询字符串
   */
  parseQuery: (search: string): Record<string, string | string[]> => {
    const params = new URLSearchParams(search)
    const result: Record<string, string | string[]> = {}
    
    for (const [key, value] of params.entries()) {
      if (result[key]) {
        if (Array.isArray(result[key])) {
          (result[key] as string[]).push(value)
        } else {
          result[key] = [result[key] as string, value]
        }
      } else {
        result[key] = value
      }
    }
    
    return result
  },

  /**
   * 获取文件扩展名
   */
  getExtension: (url: string): string => {
    const pathname = new URL(url).pathname
    return pathname.split('.').pop() || ''
  },

  /**
   * 检查是否为外部链接
   */
  isExternal: (url: string): boolean => {
    try {
      const urlObj = new URL(url)
      return urlObj.origin !== window.location.origin
    } catch {
      return false
    }
  }
}

/**
 * 验证工具函数
 */
export const validation = {
  /**
   * 验证邮箱
   */
  email: (email: string): boolean => {
    return stringUtils.isEmail(email)
  },

  /**
   * 验证手机号
   */
  phone: (phone: string): boolean => {
    const phoneRegex = /^1[3-9]\d{9}$/
    return phoneRegex.test(phone)
  },

  /**
   * 验证身份证号
   */
  idCard: (idCard: string): boolean => {
    const idCardRegex = /^[1-9]\d{5}(18|19|20)\d{2}((0[1-9])|(1[0-2]))(([0-2][1-9])|10|20|30|31)\d{3}[0-9Xx]$/
    return idCardRegex.test(idCard)
  },

  /**
   * 验证密码强度
   */
  password: (password: string): { valid: boolean; strength: 'weak' | 'medium' | 'strong' } => {
    if (password.length < 6) {
      return { valid: false, strength: 'weak' }
    }
    
    let score = 0
    if (/[a-z]/.test(password)) score++
    if (/[A-Z]/.test(password)) score++
    if (/\d/.test(password)) score++
    if (/[^\w\s]/.test(password)) score++
    if (password.length >= 8) score++
    
    if (score < 3) return { valid: true, strength: 'weak' }
    if (score < 4) return { valid: true, strength: 'medium' }
    return { valid: true, strength: 'strong' }
  },

  /**
   * 验证 URL
   */
  url: (url: string): boolean => {
    return stringUtils.isUrl(url)
  }
}

// 导出所有工具函数
export {
  stringUtils as string,
  arrayUtils as array,
  objectUtils as object,
  numberUtils as number,
  dateUtils as date
}