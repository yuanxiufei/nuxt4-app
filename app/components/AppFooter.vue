<script setup lang="ts">
import { computed } from 'vue'
import { useRuntimeConfig } from '#app'

// 组合式函数
const config = useRuntimeConfig()

// 计算属性
const appName = computed(() => config.public.appName || 'Nuxt4 Template')
const appVersion = computed(() => config.public.appVersion || '1.0.0')
const currentYear = computed(() => new Date().getFullYear())

// 导航链接
const quickLinks = [
  { name: '首页', href: '/' },
  { name: '关于我们', href: '/about' },
  { name: '服务', href: '/services' },
  { name: '联系我们', href: '/contact' }
]

const legalLinks = [
  { name: '隐私政策', href: '/privacy' },
  { name: '服务条款', href: '/terms' },
  { name: 'Cookie 政策', href: '/cookies' },
  { name: '免责声明', href: '/disclaimer' }
]

const socialLinks = [
  { 
    name: 'GitHub', 
    href: 'https://github.com/your-username/nuxt4-template', 
    icon: 'i-simple-icons-github' 
  },
  { 
    name: 'Twitter', 
    href: 'https://twitter.com/your-username', 
    icon: 'i-simple-icons-twitter' 
  },
  { 
    name: 'LinkedIn', 
    href: 'https://linkedin.com/in/your-username', 
    icon: 'i-simple-icons-linkedin' 
  },
  { 
    name: 'Discord', 
    href: 'https://discord.gg/your-server', 
    icon: 'i-simple-icons-discord' 
  }
]

const resourceLinks = [
  { name: '文档', href: '/docs' },
  { name: 'API 参考', href: '/api' },
  { name: '更新日志', href: '/changelog' },
  { name: '帮助中心', href: '/help' }
]
</script>

<template>
  <footer class="bg-gray-900 text-white">
    <!-- 主要内容区域 -->
    <div class="container mx-auto px-4 py-12">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <!-- 品牌信息 -->
        <div class="space-y-4">
          <div class="flex items-center space-x-2">
            <div class="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
              <span class="text-white font-bold text-sm">N4</span>
            </div>
            <span class="text-xl font-bold">{{ appName }}</span>
          </div>
          <p class="text-gray-400 text-sm leading-relaxed">
            基于 Nuxt 4 的现代化全栈应用模板，集成了最佳实践和企业级功能，助力快速构建高质量的 Web 应用。
          </p>
          <div class="flex space-x-4">
            <a
              v-for="social in socialLinks"
              :key="social.name"
              :href="social.href"
              target="_blank"
              rel="noopener noreferrer"
              class="text-gray-400 hover:text-white transition-colors p-2 rounded-lg hover:bg-gray-800"
              :aria-label="social.name"
            >
              <Icon :name="social.icon" class="w-5 h-5" />
            </a>
          </div>
        </div>

        <!-- 快速链接 -->
        <div class="space-y-4">
          <h3 class="text-lg font-semibold">快速链接</h3>
          <ul class="space-y-2">
            <li v-for="link in quickLinks" :key="link.name">
              <NuxtLink
                :to="link.href"
                class="text-gray-400 hover:text-white transition-colors text-sm"
              >
                {{ link.name }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- 资源 -->
        <div class="space-y-4">
          <h3 class="text-lg font-semibold">资源</h3>
          <ul class="space-y-2">
            <li v-for="link in resourceLinks" :key="link.name">
              <NuxtLink
                :to="link.href"
                class="text-gray-400 hover:text-white transition-colors text-sm"
              >
                {{ link.name }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- 联系信息 -->
        <div class="space-y-4">
          <h3 class="text-lg font-semibold">联系我们</h3>
          <div class="space-y-3 text-sm text-gray-400">
            <div class="flex items-center space-x-2">
              <Icon name="i-heroicons-envelope" class="w-4 h-4" />
              <a 
                href="mailto:contact@nuxt4template.com" 
                class="hover:text-white transition-colors"
              >
                contact@nuxt4template.com
              </a>
            </div>
            <div class="flex items-center space-x-2">
              <Icon name="i-heroicons-phone" class="w-4 h-4" />
              <a 
                href="tel:+86-123-4567-8900" 
                class="hover:text-white transition-colors"
              >
                +86 123 4567 8900
              </a>
            </div>
            <div class="flex items-start space-x-2">
              <Icon name="i-heroicons-map-pin" class="w-4 h-4 mt-0.5" />
              <span>北京市朝阳区某某大厦 123 号</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 分割线 -->
    <div class="border-t border-gray-800"></div>

    <!-- 底部信息 -->
    <div class="container mx-auto px-4 py-6">
      <div class="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <!-- 版权信息 -->
        <div class="text-sm text-gray-400">
          <p>
            © {{ currentYear }} {{ appName }}. 保留所有权利。
            <span class="ml-2">版本 {{ appVersion }}</span>
          </p>
        </div>

        <!-- 法律链接 -->
        <div class="flex flex-wrap justify-center md:justify-end space-x-6">
          <NuxtLink
            v-for="link in legalLinks"
            :key="link.name"
            :to="link.href"
            class="text-sm text-gray-400 hover:text-white transition-colors"
          >
            {{ link.name }}
          </NuxtLink>
        </div>
      </div>

      <!-- 技术栈信息 -->
      <div class="mt-4 pt-4 border-t border-gray-800">
        <div class="flex flex-wrap justify-center items-center space-x-6 text-xs text-gray-500">
          <span class="flex items-center space-x-1">
            <Icon name="i-simple-icons-nuxtdotjs" class="w-4 h-4" />
            <span>Powered by Nuxt 4</span>
          </span>
          <span class="flex items-center space-x-1">
            <Icon name="i-simple-icons-vue-dot-js" class="w-4 h-4" />
            <span>Built with Vue 3</span>
          </span>
          <span class="flex items-center space-x-1">
            <Icon name="i-simple-icons-typescript" class="w-4 h-4" />
            <span>TypeScript</span>
          </span>
          <span class="flex items-center space-x-1">
            <Icon name="i-simple-icons-tailwindcss" class="w-4 h-4" />
            <span>Tailwind CSS</span>
          </span>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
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