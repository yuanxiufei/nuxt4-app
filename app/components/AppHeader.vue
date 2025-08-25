<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useRuntimeConfig } from '#app'

// Props
interface Props {
  isMobileMenuOpen?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  isMobileMenuOpen: false
})

// Emits
interface Emits {
  toggleMobileMenu: []
  closeMobileMenu: []
}

const emit = defineEmits<Emits>()

// 组合式函数
const route = useRoute()
const router = useRouter()
const config = useRuntimeConfig()

// 响应式状态
const isScrolled = ref(false)
const isDarkMode = ref(false)

// 计算属性
const appName = computed(() => config.public.appName || 'Nuxt4 Template')

// 导航菜单项
const navigationItems = [
  { name: '首页', href: '/', icon: 'i-heroicons-home' },
  { name: '关于', href: '/about', icon: 'i-heroicons-information-circle' },
  { name: '服务', href: '/services', icon: 'i-heroicons-cog-6-tooth' },
  { name: '联系', href: '/contact', icon: 'i-heroicons-envelope' }
]

// 方法
const toggleMobileMenu = () => {
  emit('toggleMobileMenu')
}

const closeMobileMenu = () => {
  emit('closeMobileMenu')
}

const toggleDarkMode = () => {
  isDarkMode.value = !isDarkMode.value
  // 这里可以添加主题切换逻辑
  document.documentElement.classList.toggle('dark', isDarkMode.value)
}

const isActiveRoute = (href: string) => {
  return route.path === href
}

// 监听滚动事件
if (process.client) {
  window.addEventListener('scroll', () => {
    isScrolled.value = window.scrollY > 10
  })
}
</script>

<template>
  <header 
    class="sticky top-0 z-50 transition-all duration-300"
    :class="[
      isScrolled 
        ? 'bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-lg' 
        : 'bg-white dark:bg-gray-900'
    ]"
  >
    <nav class="container mx-auto px-4">
      <div class="flex items-center justify-between h-16">
        <!-- Logo -->
        <div class="flex items-center space-x-2">
          <NuxtLink 
            to="/" 
            class="flex items-center space-x-2 text-xl font-bold text-gray-900 dark:text-white hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            @click="closeMobileMenu"
          >
            <div class="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
              <span class="text-white font-bold text-sm">N4</span>
            </div>
            <span>{{ appName }}</span>
          </NuxtLink>
        </div>

        <!-- 桌面端导航菜单 -->
        <div class="hidden lg:flex items-center space-x-8">
          <NuxtLink
            v-for="item in navigationItems"
            :key="item.name"
            :to="item.href"
            class="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
            :class="{
              'text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20': isActiveRoute(item.href)
            }"
          >
            {{ item.name }}
          </NuxtLink>
        </div>

        <!-- 右侧操作按钮 -->
        <div class="flex items-center space-x-4">
          <!-- 主题切换按钮 -->
          <button
            @click="toggleDarkMode"
            class="p-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            aria-label="切换主题"
          >
            <Icon 
              :name="isDarkMode ? 'i-heroicons-sun' : 'i-heroicons-moon'" 
              class="w-5 h-5"
            />
          </button>

          <!-- 用户菜单 -->
          <div class="hidden lg:flex items-center space-x-2">
            <NButton type="primary" ghost size="small">
              登录
            </NButton>
            <NButton type="primary" size="small">
              注册
            </NButton>
          </div>

          <!-- 移动端菜单按钮 -->
          <button
            @click="toggleMobileMenu"
            class="lg:hidden p-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            aria-label="打开菜单"
          >
            <Icon 
              :name="isMobileMenuOpen ? 'i-heroicons-x-mark' : 'i-heroicons-bars-3'" 
              class="w-6 h-6"
            />
          </button>
        </div>
      </div>

      <!-- 移动端菜单 -->
      <Transition name="slide-down">
        <div 
          v-if="isMobileMenuOpen" 
          class="lg:hidden py-4 border-t border-gray-200 dark:border-gray-700"
        >
          <div class="space-y-2">
            <NuxtLink
              v-for="item in navigationItems"
              :key="item.name"
              :to="item.href"
              class="flex items-center space-x-3 px-3 py-2 rounded-lg text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              :class="{
                'text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20': isActiveRoute(item.href)
              }"
              @click="closeMobileMenu"
            >
              <Icon :name="item.icon" class="w-5 h-5" />
              <span>{{ item.name }}</span>
            </NuxtLink>
          </div>
          
          <!-- 移动端用户操作 -->
          <div class="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 space-y-2">
            <NButton type="primary" ghost block size="small">
              登录
            </NButton>
            <NButton type="primary" block size="small">
              注册
            </NButton>
          </div>
        </div>
      </Transition>
    </nav>
  </header>
</template>

<style scoped>
.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.3s ease;
}

.slide-down-enter-from {
  opacity: 0;
  transform: translateY(-10px);
}

.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

.container {
  max-width: 1200px;
}
</style>