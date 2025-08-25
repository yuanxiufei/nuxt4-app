# 贡献指南

感谢您对 Nuxt 4 Template 项目的关注！我们欢迎所有形式的贡献，包括但不限于：

- 🐛 Bug 报告
- ✨ 新功能建议
- 📝 文档改进
- 🔧 代码贡献
- 🎨 UI/UX 改进

## 🚀 开始贡献

### 1. Fork 项目

点击项目页面右上角的 "Fork" 按钮，将项目 fork 到你的 GitHub 账户。

### 2. 克隆项目

```bash
git clone https://github.com/your-username/nuxt4-template.git
cd nuxt4-template
```

### 3. 创建分支

```bash
# 创建并切换到新分支
git checkout -b feature/your-feature-name

# 或者修复 bug
git checkout -b fix/your-bug-fix
```

### 4. 安装依赖

```bash
pnpm install
```

### 5. 开发和测试

```bash
# 启动开发服务器
pnpm dev

# 运行测试
pnpm test

# 代码检查
pnpm lint

# 类型检查
pnpm typecheck
```

## 📝 提交规范

我们使用 [Conventional Commits](https://www.conventionalcommits.org/) 规范来管理提交信息：

```
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

### 提交类型

- `feat`: 新功能
- `fix`: Bug 修复
- `docs`: 文档更新
- `style`: 代码格式化（不影响功能）
- `refactor`: 代码重构
- `perf`: 性能优化
- `test`: 测试相关
- `chore`: 构建过程或辅助工具的变动
- `ci`: CI/CD 相关

### 示例

```bash
# 新功能
git commit -m "feat(auth): add user authentication system"

# Bug 修复
git commit -m "fix(ui): resolve button alignment issue"

# 文档更新
git commit -m "docs: update installation guide"
```

## 🔍 代码规范

### TypeScript

- 使用 TypeScript 进行开发
- 为所有函数和组件添加类型注解
- 避免使用 `any` 类型

### Vue 组件

- 使用 Composition API
- 组件名使用 PascalCase
- Props 和 emits 必须定义类型

```vue
<script setup lang="ts">
interface Props {
  title: string
  count?: number
}

interface Emits {
  update: [value: string]
}

defineProps<Props>()
defineEmits<Emits>()
</script>
```

### CSS/样式

- 优先使用 Tailwind CSS 类
- 自定义样式使用 CSS Modules 或 scoped
- 遵循移动优先的响应式设计

## 🧪 测试

### 单元测试

```bash
# 运行所有测试
pnpm test

# 监听模式
pnpm test:watch

# 覆盖率报告
pnpm test:coverage
```

### 测试要求

- 新功能必须包含测试
- 测试覆盖率不低于 80%
- 组件测试应覆盖主要功能和边界情况

## 📋 Pull Request 流程

### 1. 确保代码质量

```bash
# 代码检查
pnpm lint:fix

# 类型检查
pnpm typecheck

# 运行测试
pnpm test

# 构建检查
pnpm build
```

### 2. 提交代码

```bash
git add .
git commit -m "feat: your feature description"
git push origin feature/your-feature-name
```

### 3. 创建 Pull Request

1. 访问你的 fork 项目页面
2. 点击 "New Pull Request"
3. 填写 PR 模板
4. 等待代码审查

### PR 模板

```markdown
## 📝 变更描述

简要描述你的变更内容

## 🔧 变更类型

- [ ] Bug 修复
- [ ] 新功能
- [ ] 文档更新
- [ ] 性能优化
- [ ] 代码重构
- [ ] 其他

## ✅ 检查清单

- [ ] 代码已通过 lint 检查
- [ ] 已添加/更新相关测试
- [ ] 测试全部通过
- [ ] 已更新相关文档
- [ ] 遵循项目的代码规范

## 📸 截图（如适用）

如果是 UI 相关的变更，请提供截图

## 🔗 相关 Issue

Closes #issue_number
```

## 🐛 Bug 报告

使用 GitHub Issues 报告 bug，请包含：

- 详细的问题描述
- 复现步骤
- 期望行为
- 实际行为
- 环境信息（Node.js 版本、浏览器等）
- 错误截图或日志

## 💡 功能建议

我们欢迎新功能建议！请在 GitHub Issues 中：

- 描述功能的用途和价值
- 提供详细的功能规格
- 考虑实现的复杂性
- 讨论可能的替代方案

## 📞 联系我们

如果你有任何问题或需要帮助：

- 📧 Email: your-email@example.com
- 💬 GitHub Discussions
- 🐛 GitHub Issues

## 📄 许可证

通过贡献代码，你同意你的贡献将在 [MIT License](LICENSE) 下发布。

---

再次感谢你的贡献！🎉