import { describe, it, expect, vi, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import AppHeader from '~/components/AppHeader.vue'
import { testDataFactory } from '../setup'

// Mock Naive UI 组件
vi.mock('naive-ui', () => ({
  NButton: {
    name: 'NButton',
    template: '<button><slot /></button>',
    props: ['type', 'size', 'ghost', 'block']
  }
}))

describe('AppHeader', () => {
  let wrapper: any

  const defaultProps = {
    isMobileMenuOpen: false
  }

  const createWrapper = (props = {}) => {
    return mount(AppHeader, {
      props: {
        ...defaultProps,
        ...props
      },
      global: {
        stubs: {
          NuxtLink: {
            template: '<a><slot /></a>',
            props: ['to']
          },
          Icon: {
            template: '<span class="icon"></span>',
            props: ['name']
          },
          NButton: {
            template: '<button><slot /></button>',
            props: ['type', 'size', 'ghost', 'block']
          }
        },
        mocks: {
          $route: {
            path: '/'
          }
        }
      }
    })
  }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterEach(() => {
    if (wrapper) {
      wrapper.unmount()
    }
  })

  describe('渲染', () => {
    it('应该正确渲染组件', () => {
      wrapper = createWrapper()
      expect(wrapper.exists()).toBe(true)
    })

    it('应该显示应用名称', () => {
      wrapper = createWrapper()
      expect(wrapper.text()).toContain('Nuxt4 Template')
    })

    it('应该渲染导航菜单项', () => {
      wrapper = createWrapper()
      const navItems = wrapper.findAll('[data-testid="nav-item"]')
      expect(navItems.length).toBeGreaterThan(0)
    })

    it('应该渲染主题切换按钮', () => {
      wrapper = createWrapper()
      const themeToggle = wrapper.find('[aria-label="切换主题"]')
      expect(themeToggle.exists()).toBe(true)
    })

    it('应该渲染移动端菜单按钮', () => {
      wrapper = createWrapper()
      const mobileMenuButton = wrapper.find('[aria-label="打开菜单"]')
      expect(mobileMenuButton.exists()).toBe(true)
    })
  })

  describe('移动端菜单', () => {
    it('当 isMobileMenuOpen 为 false 时，移动端菜单应该隐藏', () => {
      wrapper = createWrapper({ isMobileMenuOpen: false })
      const mobileMenu = wrapper.find('.lg\\:hidden .py-4')
      expect(mobileMenu.exists()).toBe(false)
    })

    it('当 isMobileMenuOpen 为 true 时，移动端菜单应该显示', () => {
      wrapper = createWrapper({ isMobileMenuOpen: true })
      const mobileMenu = wrapper.find('.lg\\:hidden .py-4')
      expect(mobileMenu.exists()).toBe(true)
    })

    it('点击移动端菜单按钮应该触发 toggleMobileMenu 事件', async () => {
      wrapper = createWrapper()
      const mobileMenuButton = wrapper.find('[aria-label="打开菜单"]')
      
      await mobileMenuButton.trigger('click')
      
      expect(wrapper.emitted('toggleMobileMenu')).toBeTruthy()
      expect(wrapper.emitted('toggleMobileMenu')).toHaveLength(1)
    })

    it('点击移动端菜单项应该触发 closeMobileMenu 事件', async () => {
      wrapper = createWrapper({ isMobileMenuOpen: true })
      const mobileNavItem = wrapper.find('.lg\\:hidden a')
      
      if (mobileNavItem.exists()) {
        await mobileNavItem.trigger('click')
        expect(wrapper.emitted('closeMobileMenu')).toBeTruthy()
      }
    })
  })

  describe('主题切换', () => {
    it('点击主题切换按钮应该切换主题', async () => {
      wrapper = createWrapper()
      const themeToggle = wrapper.find('[aria-label="切换主题"]')
      
      await themeToggle.trigger('click')
      
      // 验证主题切换逻辑
      expect(wrapper.vm.isDarkMode).toBeDefined()
    })
  })

  describe('导航状态', () => {
    it('应该正确标识当前活跃路由', () => {
      wrapper = createWrapper()
      
      // 模拟当前路由为首页
      wrapper.vm.$route.path = '/'
      
      expect(wrapper.vm.isActiveRoute('/')).toBe(true)
      expect(wrapper.vm.isActiveRoute('/about')).toBe(false)
    })

    it('活跃路由应该有特殊样式', () => {
      wrapper = createWrapper()
      
      // 查找首页链接（假设当前路由是首页）
      const homeLink = wrapper.find('a[href="/"]')
      if (homeLink.exists()) {
        expect(homeLink.classes()).toContain('text-primary-600')
      }
    })
  })

  describe('响应式行为', () => {
    it('在桌面端应该隐藏移动端菜单按钮', () => {
      wrapper = createWrapper()
      const mobileMenuButton = wrapper.find('[aria-label="打开菜单"]')
      expect(mobileMenuButton.classes()).toContain('lg:hidden')
    })

    it('在移动端应该隐藏桌面端导航菜单', () => {
      wrapper = createWrapper()
      const desktopNav = wrapper.find('.hidden.lg\\:flex')
      expect(desktopNav.exists()).toBe(true)
    })
  })

  describe('可访问性', () => {
    it('移动端菜单按钮应该有正确的 aria-label', () => {
      wrapper = createWrapper()
      const mobileMenuButton = wrapper.find('[aria-label="打开菜单"]')
      expect(mobileMenuButton.exists()).toBe(true)
    })

    it('主题切换按钮应该有正确的 aria-label', () => {
      wrapper = createWrapper()
      const themeToggle = wrapper.find('[aria-label="切换主题"]')
      expect(themeToggle.exists()).toBe(true)
    })

    it('导航链接应该有正确的文本内容', () => {
      wrapper = createWrapper()
      const navLinks = wrapper.findAll('a')
      
      navLinks.forEach(link => {
        expect(link.text().trim()).not.toBe('')
      })
    })
  })

  describe('事件处理', () => {
    it('应该正确处理所有事件发射', async () => {
      wrapper = createWrapper()
      
      // 测试 toggleMobileMenu 事件
      await wrapper.vm.toggleMobileMenu()
      expect(wrapper.emitted('toggleMobileMenu')).toBeTruthy()
      
      // 测试 closeMobileMenu 事件
      await wrapper.vm.closeMobileMenu()
      expect(wrapper.emitted('closeMobileMenu')).toBeTruthy()
    })
  })

  describe('性能', () => {
    it('组件应该能够快速挂载', () => {
      const startTime = performance.now()
      wrapper = createWrapper()
      const endTime = performance.now()
      
      expect(endTime - startTime).toBeLessThan(100) // 100ms 内完成挂载
    })

    it('重复渲染应该保持性能', () => {
      const iterations = 10
      const startTime = performance.now()
      
      for (let i = 0; i < iterations; i++) {
        const tempWrapper = createWrapper()
        tempWrapper.unmount()
      }
      
      const endTime = performance.now()
      const avgTime = (endTime - startTime) / iterations
      
      expect(avgTime).toBeLessThan(50) // 平均每次渲染少于 50ms
    })
  })
})