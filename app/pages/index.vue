<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useSeoMeta } from '#app'

// SEO 配置
useSeoMeta({
  title: '首页',
  description: '基于 Nuxt 4 的现代化全栈应用模板，集成了最佳实践和企业级功能',
  ogTitle: 'Nuxt 4 Template - 现代化全栈应用模板',
  ogDescription: '基于 Nuxt 4 的现代化全栈应用模板，集成了最佳实践和企业级功能',
  ogImage: '/og-image.jpg',
  twitterTitle: 'Nuxt 4 Template - 现代化全栈应用模板',
  twitterDescription: '基于 Nuxt 4 的现代化全栈应用模板，集成了最佳实践和企业级功能',
  twitterImage: '/og-image.jpg'
})

// 响应式状态
const isVisible = ref(false)
const stats = ref([
  { label: '组件数量', value: '50+', icon: 'i-heroicons-cube' },
  { label: '开发者', value: '1000+', icon: 'i-heroicons-users' },
  { label: 'GitHub Stars', value: '2.5k+', icon: 'i-heroicons-star' },
  { label: '更新频率', value: '每周', icon: 'i-heroicons-arrow-path' }
])

const features = ref([
  {
    title: '🚀 现代化技术栈',
    description: '基于 Nuxt 4、Vue 3、TypeScript 构建，享受最新的开发体验',
    icon: 'i-heroicons-rocket-launch',
    color: 'text-blue-600'
  },
  {
    title: '🎨 精美的 UI 组件',
    description: '集成 Naive UI 和 Tailwind CSS，提供丰富的组件库',
    icon: 'i-heroicons-paint-brush',
    color: 'text-purple-600'
  },
  {
    title: '🔧 开箱即用',
    description: '完整的项目配置，包括 ESLint、Prettier、Husky 等工具',
    icon: 'i-heroicons-wrench-screwdriver',
    color: 'text-green-600'
  },
  {
    title: '🐳 容器化部署',
    description: '提供 Docker 和 Kubernetes 配置，支持云原生部署',
    icon: 'i-heroicons-server',
    color: 'text-indigo-600'
  },
  {
    title: '📊 性能监控',
    description: '集成健康检查、指标收集和错误监控',
    icon: 'i-heroicons-chart-bar',
    color: 'text-orange-600'
  },
  {
    title: '🛡️ 安全最佳实践',
    description: '内置安全配置和最佳实践，保护你的应用',
    icon: 'i-heroicons-shield-check',
    color: 'text-red-600'
  }
])

const techStack = ref([
  { name: 'Nuxt 4', icon: 'i-simple-icons-nuxtdotjs', color: 'text-green-500' },
  { name: 'Vue 3', icon: 'i-simple-icons-vue-dot-js', color: 'text-green-600' },
  { name: 'TypeScript', icon: 'i-simple-icons-typescript', color: 'text-blue-600' },
  { name: 'Tailwind CSS', icon: 'i-simple-icons-tailwindcss', color: 'text-cyan-500' },
  { name: 'Naive UI', icon: 'i-heroicons-cube', color: 'text-purple-600' },
  { name: 'Docker', icon: 'i-simple-icons-docker', color: 'text-blue-500' },
  { name: 'Kubernetes', icon: 'i-simple-icons-kubernetes', color: 'text-blue-700' },
  { name: 'GitHub Actions', icon: 'i-simple-icons-githubactions', color: 'text-gray-800' }
])

// 生命周期
onMounted(() => {
  isVisible.value = true
})

// 方法
const scrollToFeatures = () => {
  const element = document.getElementById('features')
  element?.scrollIntoView({ behavior: 'smooth' })
}
</script>

<template>
  <div class="min-h-screen">
    <!-- Hero Section -->
    <section class="relative bg-gradient-to-br from-primary-50 to-primary-100 dark:from-gray-900 dark:to-gray-800 py-20 overflow-hidden">
      <!-- 背景装饰 -->
      <div class="absolute inset-0 bg-grid-pattern opacity-5"></div>
      <div class="absolute top-10 right-10 w-72 h-72 bg-primary-200 dark:bg-primary-900 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
      <div class="absolute top-10 left-10 w-72 h-72 bg-purple-200 dark:bg-purple-900 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
      <div class="absolute -bottom-8 left-20 w-72 h-72 bg-pink-200 dark:bg-pink-900 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      
      <div class="relative container mx-auto px-4 text-center">
        <Transition name="fade-up" appear>
          <div v-if="isVisible" class="space-y-8">
            <h1 class="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white leading-tight">
              <span class="bg-gradient-to-r from-primary-600 to-purple-600 bg-clip-text text-transparent">
                Nuxt 4
              </span>
              <br>
              <span class="text-4xl md:text-6xl">现代化模板</span>
            </h1>
            
            <p class="text-xl md:text-2xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              基于 <strong>Nuxt 4</strong> 的现代化全栈应用模板，集成了最佳实践和企业级功能，
              助力快速构建高质量的 Web 应用
            </p>
            
            <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <NButton type="primary" size="large" class="px-8 py-3">
                <template #icon>
                  <Icon name="i-heroicons-rocket-launch" />
                </template>
                开始使用
              </NButton>
              
              <NButton ghost size="large" class="px-8 py-3" @click="scrollToFeatures">
                <template #icon>
                  <Icon name="i-heroicons-eye" />
                </template>
                查看特性
              </NButton>
              
              <a 
                href="https://github.com/your-username/nuxt4-template" 
                target="_blank" 
                rel="noopener noreferrer"
                class="inline-flex items-center space-x-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                <Icon name="i-simple-icons-github" class="w-5 h-5" />
                <span>GitHub</span>
              </a>
            </div>
          </div>
        </Transition>
      </div>
    </section>

    <!-- 统计数据 -->
    <section class="py-16 bg-white dark:bg-gray-900">
      <div class="container mx-auto px-4">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div 
            v-for="(stat, index) in stats" 
            :key="stat.label"
            class="text-center space-y-2"
            :class="`animate-fade-in-up animation-delay-${index * 200}`"
          >
            <div class="flex justify-center">
              <Icon :name="stat.icon" class="w-8 h-8 text-primary-600" />
            </div>
            <div class="text-3xl font-bold text-gray-900 dark:text-white">{{ stat.value }}</div>
            <div class="text-gray-600 dark:text-gray-400">{{ stat.label }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- 特性介绍 -->
    <section id="features" class="py-20 bg-gray-50 dark:bg-gray-800">
      <div class="container mx-auto px-4">
        <div class="text-center mb-16">
          <h2 class="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            强大的特性
          </h2>
          <p class="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            为现代 Web 开发提供完整的解决方案
          </p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div 
            v-for="(feature, index) in features" 
            :key="feature.title"
            class="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            :class="`animate-fade-in-up animation-delay-${index * 100}`"
          >
            <div class="flex items-center space-x-3 mb-4">
              <Icon :name="feature.icon" :class="`w-6 h-6 ${feature.color}`" />
              <h3 class="text-xl font-semibold text-gray-900 dark:text-white">
                {{ feature.title }}
              </h3>
            </div>
            <p class="text-gray-600 dark:text-gray-300 leading-relaxed">
              {{ feature.description }}
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- 技术栈 -->
    <section class="py-20 bg-white dark:bg-gray-900">
      <div class="container mx-auto px-4">
        <div class="text-center mb-16">
          <h2 class="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            技术栈
          </h2>
          <p class="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            使用最新最优秀的技术构建
          </p>
        </div>
        
        <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6">
          <div 
            v-for="(tech, index) in techStack" 
            :key="tech.name"
            class="flex flex-col items-center space-y-3 p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
            :class="`animate-fade-in-up animation-delay-${index * 100}`"
          >
            <Icon :name="tech.icon" :class="`w-8 h-8 ${tech.color}`" />
            <span class="text-sm font-medium text-gray-700 dark:text-gray-300 text-center">
              {{ tech.name }}
            </span>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-20 bg-gradient-to-r from-primary-600 to-purple-600">
      <div class="container mx-auto px-4 text-center">
        <div class="space-y-8">
          <h2 class="text-4xl font-bold text-white">
            准备开始你的项目了吗？
          </h2>
          <p class="text-xl text-primary-100 max-w-2xl mx-auto">
            立即使用 Nuxt 4 Template 开始构建你的下一个伟大应用
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <NButton type="default" size="large" class="px-8 py-3">
              <template #icon>
                <Icon name="i-heroicons-document-text" />
              </template>
              查看文档
            </NButton>
            <NButton ghost size="large" class="px-8 py-3 text-white border-white hover:bg-white hover:text-primary-600">
              <template #icon>
                <Icon name="i-heroicons-code-bracket" />
              </template>
              查看源码
            </NButton>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.container {
  max-width: 1200px;
}

.bg-grid-pattern {
  background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Ccircle cx='7' cy='7' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
}

.animate-blob {
  animation: blob 7s infinite;
}

.animation-delay-2000 {
  animation-delay: 2s;
}

.animation-delay-4000 {
  animation-delay: 4s;
}

@keyframes blob {
  0% {
    transform: translate(0px, 0px) scale(1);
  }
  33% {
    transform: translate(30px, -50px) scale(1.1);
  }
  66% {
    transform: translate(-20px, 20px) scale(0.9);
  }
  100% {
    transform: translate(0px, 0px) scale(1);
  }
}

.fade-up-enter-active {
  transition: all 0.8s ease;
}

.fade-up-enter-from {
  opacity: 0;
  transform: translateY(30px);
}

.animate-fade-in-up {
  animation: fadeInUp 0.6s ease forwards;
  opacity: 0;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.animation-delay-100 { animation-delay: 0.1s; }
.animation-delay-200 { animation-delay: 0.2s; }
.animation-delay-300 { animation-delay: 0.3s; }
.animation-delay-400 { animation-delay: 0.4s; }
.animation-delay-500 { animation-delay: 0.5s; }
.animation-delay-600 { animation-delay: 0.6s; }
.animation-delay-700 { animation-delay: 0.7s; }
.animation-delay-800 { animation-delay: 0.8s; }
</style>