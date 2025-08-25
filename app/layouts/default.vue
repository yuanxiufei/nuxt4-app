<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useHead, useSeoMeta } from '#app'

// 响应式状态
const isLoading = ref(false)
const isMobileMenuOpen = ref(false)

// SEO 配置
useSeoMeta({
  titleTemplate: '%s - Nuxt4 Template',
  description: 'A modern full-stack application template based on Nuxt 4',
  ogDescription: 'A modern full-stack application template based on Nuxt 4',
  ogImage: '/og-image.jpg',
  twitterCard: 'summary_large_image',
})

// 页面头部配置
useHead({
  htmlAttrs: {
    lang: 'zh-CN'
  },
  meta: [
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { name: 'theme-color', content: '#00DC82' }
  ],
  link: [
    { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
  ]
})

// 生命周期
onMounted(() => {
  // 页面加载完成后的初始化逻辑
  console.log('Default layout mounted')
})

// 方法
const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 dark:bg-gray-900">
    <!-- 导航栏 -->
    <AppHeader 
      :is-mobile-menu-open="isMobileMenuOpen"
      @toggle-mobile-menu="toggleMobileMenu"
      @close-mobile-menu="closeMobileMenu"
    />
    
    <!-- 主要内容区域 -->
    <main class="flex-1">
      <!-- 页面内容 -->
      <div class="container mx-auto px-4 py-8">
        <slot />
      </div>
    </main>
    
    <!-- 页脚 -->
    <AppFooter />
    
    <!-- 全局加载指示器 -->
    <Transition name="fade">
      <div 
        v-if="isLoading" 
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
      >
        <div class="bg-white dark:bg-gray-800 rounded-lg p-6 flex items-center space-x-3">
          <div class="animate-spin rounded-full h-6 w-6 border-b-2 border-primary-500"></div>
          <span class="text-gray-700 dark:text-gray-300">加载中...</span>
        </div>
      </div>
    </Transition>
    
    <!-- 移动端菜单遮罩 -->
    <Transition name="fade">
      <div 
        v-if="isMobileMenuOpen" 
        class="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
        @click="closeMobileMenu"
      ></div>
    </Transition>
  </div>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.container {
  max-width: 1200px;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .container {
    padding-left: 1rem;
    padding-right: 1rem;
  }
}
</style>
