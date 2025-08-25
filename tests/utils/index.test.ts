import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import {
  stringUtils,
  arrayUtils,
  objectUtils,
  numberUtils,
  dateUtils,
  debounce,
  throttle,
  delay,
  retry,
  storage,
  urlUtils,
  validation
} from '~/utils'

describe('工具函数测试', () => {
  describe('stringUtils', () => {
    describe('capitalize', () => {
      it('应该将首字母大写', () => {
        expect(stringUtils.capitalize('hello')).toBe('Hello')
        expect(stringUtils.capitalize('WORLD')).toBe('World')
        expect(stringUtils.capitalize('hELLO')).toBe('Hello')
      })

      it('应该处理空字符串', () => {
        expect(stringUtils.capitalize('')).toBe('')
      })
    })

    describe('camelCase', () => {
      it('应该转换为驼峰命名', () => {
        expect(stringUtils.camelCase('hello-world')).toBe('helloWorld')
        expect(stringUtils.camelCase('hello_world')).toBe('helloWorld')
        expect(stringUtils.camelCase('hello world')).toBe('helloWorld')
      })
    })

    describe('kebabCase', () => {
      it('应该转换为短横线命名', () => {
        expect(stringUtils.kebabCase('helloWorld')).toBe('hello-world')
        expect(stringUtils.kebabCase('HelloWorld')).toBe('hello-world')
      })
    })

    describe('snakeCase', () => {
      it('应该转换为下划线命名', () => {
        expect(stringUtils.snakeCase('helloWorld')).toBe('hello_world')
        expect(stringUtils.snakeCase('HelloWorld')).toBe('hello_world')
      })
    })

    describe('truncate', () => {
      it('应该截断长字符串', () => {
        expect(stringUtils.truncate('Hello World', 5)).toBe('Hello...')
        expect(stringUtils.truncate('Hello', 10)).toBe('Hello')
      })

      it('应该支持自定义后缀', () => {
        expect(stringUtils.truncate('Hello World', 5, '***')).toBe('Hello***')
      })
    })

    describe('stripHtml', () => {
      it('应该移除 HTML 标签', () => {
        expect(stringUtils.stripHtml('<p>Hello <strong>World</strong></p>')).toBe('Hello World')
        expect(stringUtils.stripHtml('<div><span>Test</span></div>')).toBe('Test')
      })
    })

    describe('random', () => {
      it('应该生成指定长度的随机字符串', () => {
        const result = stringUtils.random(10)
        expect(result).toHaveLength(10)
        expect(typeof result).toBe('string')
      })

      it('应该生成不同的随机字符串', () => {
        const result1 = stringUtils.random()
        const result2 = stringUtils.random()
        expect(result1).not.toBe(result2)
      })
    })

    describe('uuid', () => {
      it('应该生成有效的 UUID', () => {
        const uuid = stringUtils.uuid()
        expect(uuid).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i)
      })
    })

    describe('isEmpty', () => {
      it('应该正确判断空字符串', () => {
        expect(stringUtils.isEmpty('')).toBe(true)
        expect(stringUtils.isEmpty('   ')).toBe(true)
        expect(stringUtils.isEmpty(null)).toBe(true)
        expect(stringUtils.isEmpty(undefined)).toBe(true)
        expect(stringUtils.isEmpty('hello')).toBe(false)
      })
    })

    describe('isEmail', () => {
      it('应该正确验证邮箱格式', () => {
        expect(stringUtils.isEmail('test@example.com')).toBe(true)
        expect(stringUtils.isEmail('user.name@domain.co.uk')).toBe(true)
        expect(stringUtils.isEmail('invalid-email')).toBe(false)
        expect(stringUtils.isEmail('test@')).toBe(false)
      })
    })

    describe('isUrl', () => {
      it('应该正确验证 URL 格式', () => {
        expect(stringUtils.isUrl('https://example.com')).toBe(true)
        expect(stringUtils.isUrl('http://localhost:3000')).toBe(true)
        expect(stringUtils.isUrl('invalid-url')).toBe(false)
      })
    })
  })

  describe('arrayUtils', () => {
    describe('unique', () => {
      it('应该移除重复元素', () => {
        expect(arrayUtils.unique([1, 2, 2, 3, 3, 4])).toEqual([1, 2, 3, 4])
        expect(arrayUtils.unique(['a', 'b', 'b', 'c'])).toEqual(['a', 'b', 'c'])
      })
    })

    describe('uniqueBy', () => {
      it('应该根据属性去重', () => {
        const items = [
          { id: 1, name: 'Alice' },
          { id: 2, name: 'Bob' },
          { id: 1, name: 'Alice' }
        ]
        const result = arrayUtils.uniqueBy(items, 'id')
        expect(result).toHaveLength(2)
        expect(result[0].id).toBe(1)
        expect(result[1].id).toBe(2)
      })
    })

    describe('groupBy', () => {
      it('应该正确分组', () => {
        const items = [
          { category: 'A', value: 1 },
          { category: 'B', value: 2 },
          { category: 'A', value: 3 }
        ]
        const result = arrayUtils.groupBy(items, 'category')
        expect(result.A).toHaveLength(2)
        expect(result.B).toHaveLength(1)
      })
    })

    describe('chunk', () => {
      it('应该正确分块', () => {
        const result = arrayUtils.chunk([1, 2, 3, 4, 5], 2)
        expect(result).toEqual([[1, 2], [3, 4], [5]])
      })
    })

    describe('shuffle', () => {
      it('应该打乱数组', () => {
        const original = [1, 2, 3, 4, 5]
        const shuffled = arrayUtils.shuffle(original)
        expect(shuffled).toHaveLength(original.length)
        expect(shuffled).toEqual(expect.arrayContaining(original))
      })
    })

    describe('数学运算', () => {
      const numbers = [1, 2, 3, 4, 5]

      it('sum 应该计算总和', () => {
        expect(arrayUtils.sum(numbers)).toBe(15)
      })

      it('average 应该计算平均值', () => {
        expect(arrayUtils.average(numbers)).toBe(3)
      })

      it('max 应该找到最大值', () => {
        expect(arrayUtils.max(numbers)).toBe(5)
      })

      it('min 应该找到最小值', () => {
        expect(arrayUtils.min(numbers)).toBe(1)
      })
    })

    describe('sortBy', () => {
      it('应该正确排序', () => {
        const items = [
          { name: 'Charlie', age: 30 },
          { name: 'Alice', age: 25 },
          { name: 'Bob', age: 35 }
        ]
        
        const sortedByAge = arrayUtils.sortBy(items, 'age')
        expect(sortedByAge[0].age).toBe(25)
        expect(sortedByAge[2].age).toBe(35)
        
        const sortedByAgeDesc = arrayUtils.sortBy(items, 'age', 'desc')
        expect(sortedByAgeDesc[0].age).toBe(35)
        expect(sortedByAgeDesc[2].age).toBe(25)
      })
    })
  })

  describe('objectUtils', () => {
    describe('deepClone', () => {
      it('应该深拷贝对象', () => {
        const original = { a: 1, b: { c: 2 } }
        const cloned = objectUtils.deepClone(original)
        
        expect(cloned).toEqual(original)
        expect(cloned).not.toBe(original)
        expect(cloned.b).not.toBe(original.b)
      })

      it('应该处理数组', () => {
        const original = [1, { a: 2 }, [3, 4]]
        const cloned = objectUtils.deepClone(original)
        
        expect(cloned).toEqual(original)
        expect(cloned).not.toBe(original)
      })

      it('应该处理日期', () => {
        const date = new Date()
        const cloned = objectUtils.deepClone(date)
        
        expect(cloned).toEqual(date)
        expect(cloned).not.toBe(date)
      })
    })

    describe('deepMerge', () => {
      it('应该深度合并对象', () => {
        const target = { a: 1, b: { c: 2 } }
        const source = { b: { d: 3 }, e: 4 }
        const result = objectUtils.deepMerge(target, source)
        
        expect(result.a).toBe(1)
        expect(result.b.c).toBe(2)
        expect(result.b.d).toBe(3)
        expect(result.e).toBe(4)
      })
    })

    describe('get', () => {
      it('应该获取嵌套属性值', () => {
        const obj = { a: { b: { c: 'value' } } }
        
        expect(objectUtils.get(obj, 'a.b.c')).toBe('value')
        expect(objectUtils.get(obj, 'a.b.d', 'default')).toBe('default')
      })
    })

    describe('set', () => {
      it('应该设置嵌套属性值', () => {
        const obj = {}
        objectUtils.set(obj, 'a.b.c', 'value')
        
        expect(obj).toEqual({ a: { b: { c: 'value' } } })
      })
    })

    describe('omit', () => {
      it('应该排除指定属性', () => {
        const obj = { a: 1, b: 2, c: 3 }
        const result = objectUtils.omit(obj, ['b', 'c'])
        
        expect(result).toEqual({ a: 1 })
      })
    })

    describe('pick', () => {
      it('应该选择指定属性', () => {
        const obj = { a: 1, b: 2, c: 3 }
        const result = objectUtils.pick(obj, ['a', 'c'])
        
        expect(result).toEqual({ a: 1, c: 3 })
      })
    })

    describe('isEmpty', () => {
      it('应该正确判断空对象', () => {
        expect(objectUtils.isEmpty({})).toBe(true)
        expect(objectUtils.isEmpty([])).toBe(true)
        expect(objectUtils.isEmpty(null)).toBe(true)
        expect(objectUtils.isEmpty(undefined)).toBe(true)
        expect(objectUtils.isEmpty({ a: 1 })).toBe(false)
        expect(objectUtils.isEmpty([1])).toBe(false)
      })
    })
  })

  describe('numberUtils', () => {
    describe('format', () => {
      it('应该格式化数字', () => {
        expect(numberUtils.format(1234.567, 2)).toBe('1,234.57')
        expect(numberUtils.format(1000, 0)).toBe('1,000')
      })
    })

    describe('currency', () => {
      it('应该格式化货币', () => {
        const result = numberUtils.currency(1234.56)
        expect(result).toContain('1,234.56')
      })
    })

    describe('percentage', () => {
      it('应该格式化百分比', () => {
        expect(numberUtils.percentage(0.1234, 2)).toBe('12.34%')
        expect(numberUtils.percentage(0.5)).toBe('50.0%')
      })
    })

    describe('random', () => {
      it('应该生成指定范围的随机数', () => {
        const result = numberUtils.random(1, 10)
        expect(result).toBeGreaterThanOrEqual(1)
        expect(result).toBeLessThanOrEqual(10)
      })
    })

    describe('clamp', () => {
      it('应该限制数字范围', () => {
        expect(numberUtils.clamp(5, 1, 10)).toBe(5)
        expect(numberUtils.clamp(-5, 1, 10)).toBe(1)
        expect(numberUtils.clamp(15, 1, 10)).toBe(10)
      })
    })

    describe('round', () => {
      it('应该四舍五入到指定小数位', () => {
        expect(numberUtils.round(1.2345, 2)).toBe(1.23)
        expect(numberUtils.round(1.2356, 2)).toBe(1.24)
      })
    })

    describe('isNumber', () => {
      it('应该正确判断数字', () => {
        expect(numberUtils.isNumber(123)).toBe(true)
        expect(numberUtils.isNumber(123.45)).toBe(true)
        expect(numberUtils.isNumber('123')).toBe(false)
        expect(numberUtils.isNumber(NaN)).toBe(false)
        expect(numberUtils.isNumber(Infinity)).toBe(false)
      })
    })

    describe('fileSize', () => {
      it('应该格式化文件大小', () => {
        expect(numberUtils.fileSize(0)).toBe('0 B')
        expect(numberUtils.fileSize(1024)).toBe('1 KB')
        expect(numberUtils.fileSize(1024 * 1024)).toBe('1 MB')
      })
    })
  })

  describe('dateUtils', () => {
    const testDate = new Date('2024-01-15T10:30:00Z')

    describe('format', () => {
      it('应该格式化日期', () => {
        const result = dateUtils.format(testDate, 'YYYY-MM-DD')
        expect(result).toBe('2024-01-15')
      })

      it('应该格式化时间', () => {
        const result = dateUtils.format(testDate, 'HH:mm:ss')
        expect(result).toBe('10:30:00')
      })
    })

    describe('relative', () => {
      it('应该返回相对时间', () => {
        const now = new Date()
        const oneHourAgo = new Date(now.getTime() - 60 * 60 * 1000)
        
        const result = dateUtils.relative(oneHourAgo)
        expect(result).toBe('1小时前')
      })
    })

    describe('add', () => {
      it('应该正确添加时间', () => {
        const result = dateUtils.add(testDate, 1, 'days')
        expect(result.getDate()).toBe(testDate.getDate() + 1)
      })
    })

    describe('isToday', () => {
      it('应该正确判断是否为今天', () => {
        const today = new Date()
        const yesterday = new Date(today.getTime() - 24 * 60 * 60 * 1000)
        
        expect(dateUtils.isToday(today)).toBe(true)
        expect(dateUtils.isToday(yesterday)).toBe(false)
      })
    })

    describe('isValid', () => {
      it('应该正确判断日期有效性', () => {
        expect(dateUtils.isValid(new Date())).toBe(true)
        expect(dateUtils.isValid(new Date('invalid'))).toBe(false)
        expect(dateUtils.isValid('not a date')).toBe(false)
      })
    })
  })

  describe('异步工具函数', () => {
    describe('debounce', () => {
      it('应该防抖执行函数', async () => {
        const fn = vi.fn()
        const debouncedFn = debounce(fn, 100)
        
        debouncedFn()
        debouncedFn()
        debouncedFn()
        
        expect(fn).not.toHaveBeenCalled()
        
        await delay(150)
        expect(fn).toHaveBeenCalledTimes(1)
      })
    })

    describe('throttle', () => {
      it('应该节流执行函数', async () => {
        const fn = vi.fn()
        const throttledFn = throttle(fn, 100)
        
        throttledFn()
        throttledFn()
        throttledFn()
        
        expect(fn).toHaveBeenCalledTimes(1)
        
        await delay(150)
        throttledFn()
        expect(fn).toHaveBeenCalledTimes(2)
      })
    })

    describe('delay', () => {
      it('应该延迟指定时间', async () => {
        const start = Date.now()
        await delay(100)
        const end = Date.now()
        
        expect(end - start).toBeGreaterThanOrEqual(90) // 允许一些误差
      })
    })

    describe('retry', () => {
      it('应该重试失败的函数', async () => {
        let attempts = 0
        const fn = vi.fn().mockImplementation(() => {
          attempts++
          if (attempts < 3) {
            throw new Error('Failed')
          }
          return 'success'
        })
        
        const result = await retry(fn, 3, 10)
        expect(result).toBe('success')
        expect(fn).toHaveBeenCalledTimes(3)
      })

      it('应该在重试次数用完后抛出错误', async () => {
        const fn = vi.fn().mockRejectedValue(new Error('Always fails'))
        
        await expect(retry(fn, 2, 10)).rejects.toThrow('Always fails')
        expect(fn).toHaveBeenCalledTimes(2)
      })
    })
  })

  describe('storage', () => {
    beforeEach(() => {
      vi.clearAllMocks()
    })

    describe('set', () => {
      it('应该设置本地存储', () => {
        storage.set('test', { value: 'data' })
        expect(localStorage.setItem).toHaveBeenCalledWith('test', JSON.stringify({ value: 'data' }))
      })
    })

    describe('get', () => {
      it('应该获取本地存储', () => {
        vi.mocked(localStorage.getItem).mockReturnValue(JSON.stringify({ value: 'data' }))
        
        const result = storage.get('test')
        expect(result).toEqual({ value: 'data' })
      })

      it('应该返回默认值', () => {
        vi.mocked(localStorage.getItem).mockReturnValue(null)
        
        const result = storage.get('test', 'default')
        expect(result).toBe('default')
      })
    })
  })

  describe('urlUtils', () => {
    describe('buildQuery', () => {
      it('应该构建查询字符串', () => {
        const params = { name: 'John', age: 30, tags: ['a', 'b'] }
        const result = urlUtils.buildQuery(params)
        
        expect(result).toContain('name=John')
        expect(result).toContain('age=30')
        expect(result).toContain('tags=a')
        expect(result).toContain('tags=b')
      })
    })

    describe('parseQuery', () => {
      it('应该解析查询字符串', () => {
        const result = urlUtils.parseQuery('name=John&age=30&tags=a&tags=b')
        
        expect(result.name).toBe('John')
        expect(result.age).toBe('30')
        expect(result.tags).toEqual(['a', 'b'])
      })
    })
  })

  describe('validation', () => {
    describe('email', () => {
      it('应该验证邮箱格式', () => {
        expect(validation.email('test@example.com')).toBe(true)
        expect(validation.email('invalid-email')).toBe(false)
      })
    })

    describe('phone', () => {
      it('应该验证手机号格式', () => {
        expect(validation.phone('13812345678')).toBe(true)
        expect(validation.phone('12345678901')).toBe(false)
      })
    })

    describe('password', () => {
      it('应该验证密码强度', () => {
        const weak = validation.password('123')
        expect(weak.valid).toBe(false)
        expect(weak.strength).toBe('weak')
        
        const medium = validation.password('password123')
        expect(medium.valid).toBe(true)
        expect(medium.strength).toBe('medium')
        
        const strong = validation.password('Password123!')
        expect(strong.valid).toBe(true)
        expect(strong.strength).toBe('strong')
      })
    })
  })
})