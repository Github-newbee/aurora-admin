# Aurora Admin

Aurora Admin 是一个基于 Next.js 的现代化前端开发模板，面向后台管理系统、数据看板和中台类产品快速启动。项目内置响应式管理后台布局、主题切换、图表区域、订单列表、快捷操作和多页面路由示例，适合作为产品原型或真实业务前端的起点。

## 特性

- Next.js 16 App Router + React 19 + TypeScript
- Tailwind CSS v4，适合快速构建一致的界面样式
- Radix UI、shadcn 风格组件基础和 lucide-react 图标
- 明暗主题切换，并通过 Cookie 与 localStorage 保持偏好
- 后台管理常见布局：侧边栏、顶部导航、面包屑、指标卡片、图表和表格
- Biome 负责代码检查与格式化
- GitNexus 索引项目结构与执行流，辅助 AI 开发时理解上下文、评估影响范围，并保持项目实现一致性

## 预览

### 设计系统

![设计系统](./public/设计系统.png)

### 运行效果

![效果截图](./public/效果截图.png)

## 技术栈

- [Next.js](https://nextjs.org/)
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Radix UI](https://www.radix-ui.com/)
- [Biome](https://biomejs.dev/)
- [GitNexus](https://github.com/abhigyanpatwari/GitNexus)

## 快速开始

### 环境要求

- Node.js 20 或更高版本
- pnpm

### 安装依赖

```bash
pnpm install
```

### 启动开发服务

```bash
pnpm dev
```

默认访问地址：

```text
http://localhost:3052
```

### 生产构建

```bash
pnpm build
```

### 启动生产服务

```bash
pnpm start
```

### 代码检查与格式化

```bash
pnpm lint
pnpm format
```

## 项目结构

```text
.
├── public/                 # 静态资源，可通过根路径访问
├── src/
│   ├── app/                # Next.js App Router 页面与布局
│   ├── assets/             # 本地图片资源
│   ├── components/         # 页面组件、业务组件和 UI 基础组件
│   └── lib/                # 工具函数与主题配置
├── components.json         # shadcn 组件配置
├── next.config.ts          # Next.js 配置
├── package.json            # 项目脚本与依赖
└── tsconfig.json           # TypeScript 配置
```

## GitNexus 与 AI 协作

本项目已经接入 GitNexus，并在仓库中保留 `.gitnexus` 索引信息。GitNexus 会记录项目中的符号、依赖关系和关键执行流，让 AI 在参与开发时不只依赖局部文件内容，而是能够先理解整体结构，再进行修改。

在 AI 辅助开发中，GitNexus 可以帮助：

- 快速定位相关功能、组件和执行流程
- 修改前评估影响范围，降低误改公共组件或关键路径的风险
- 发现直接调用方和间接依赖，提醒同步更新关联代码
- 在重构、扩展页面和调整组件时保持项目风格与架构一致
- 让多人或多轮 AI 协作时延续同一份项目认知

如需刷新索引，可在项目根目录运行：

```bash
npx gitnexus analyze
```

## 静态资源

Next.js 会将 `public` 目录中的文件作为站点根路径下的静态资源提供。例如：

```tsx
import Image from "next/image";

export function PreviewImage() {
  return (
    <Image
      src="/效果截图.png"
      alt="效果截图"
      width={1200}
      height={720}
      priority
    />
  );
}
```

## 贡献

欢迎提交 Issue 和 Pull Request。建议在提交前运行：

```bash
pnpm lint
pnpm build
```

## License

如需开源发布，请根据实际情况补充许可证文件，例如 MIT License。
