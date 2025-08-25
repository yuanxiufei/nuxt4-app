// Lint-staged 配置文件
// 在 Git 提交前对暂存文件运行 linters

module.exports = {
  // JavaScript/TypeScript 文件
  '*.{js,jsx,ts,tsx}': [
    'eslint --fix',
    'prettier --write',
    'git add'
  ],
  
  // Vue 文件
  '*.vue': [
    'eslint --fix',
    'prettier --write',
    'git add'
  ],
  
  // JSON 文件
  '*.json': [
    'prettier --write',
    'git add'
  ],
  
  // Markdown 文件
  '*.{md,mdx}': [
    'prettier --write',
    'git add'
  ],
  
  // YAML 文件
  '*.{yml,yaml}': [
    'prettier --write',
    'git add'
  ],
  
  // CSS/SCSS/Less 文件
  '*.{css,scss,less}': [
    'prettier --write',
    'git add'
  ],
  
  // HTML 文件
  '*.html': [
    'prettier --write',
    'git add'
  ],
  
  // 配置文件
  '*.{js,json}': [
    'prettier --write',
    'git add'
  ],
  
  // 包管理文件
  'package.json': [
    'prettier --write',
    'git add'
  ],
  
  // TypeScript 配置
  'tsconfig*.json': [
    'prettier --write',
    'git add'
  ],
  
  // 测试文件
  '*.{test,spec}.{js,ts,jsx,tsx}': [
    'eslint --fix',
    'prettier --write',
    'git add'
  ],
  
  // 特殊处理：只对修改的文件运行类型检查
  '*.{ts,tsx,vue}': () => [
    'nuxt typecheck'
  ]
}