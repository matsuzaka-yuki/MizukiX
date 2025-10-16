# 🌸 MizukiX

![Node.js >= 22](https://img.shields.io/badge/node.js-%3E%3D22-brightgreen) 
![pnpm >= 9](https://img.shields.io/badge/pnpm-%3E%3D9-blue) 
![Astro](https://img.shields.io/badge/Astro-5.14.4-orange)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7.3-blue)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

![MizukiX Preview](preview.png)

一个基于原始Mizuki主题的风格构建的精美简洁的Astro博客模板，具有相册功能、增强的国际化支持和现代化设计。

[**🖥️ 在线演示**](https://mizukix.mysqil.com/)
[**📝 用户文档**](https://docs.mizuki.mysqil.com/)

🌏 README 语言
[**English**](./README.md) /
[**中文**](./README_zh.md)

## ✨ 功能特性

### 🎨 设计与界面
- [x] 基于 [Astro](https://astro.build) 和 [Tailwind CSS](https://tailwindcss.com) 构建
- [x] 明暗主题切换，支持系统偏好检测
- [x] 全设备响应式设计
- [x] 优美的排版和流畅动画
- [x] 可自定义主题色彩和横幅图片

### 🔍 内容与搜索
- [x] 基于 [Pagefind](https://pagefind.app/) 的高级搜索功能
- [x] 增强的 Markdown 功能，支持语法高亮
- [x] 交互式目录，支持自动滚动
- [x] RSS 订阅生成
- [x] 阅读时间估算
- [x] 文章分类和标签系统

### 📱 特色页面
- [x] **相册页面** - 精美的照片相册展示，包含元数据
- [x] **归档页面** - 有序的文章时间线视图
- [x] **友链页面** - 精美卡片展示朋友网站
- [x] **关于页面** - 可自定义的个人介绍

### 🛠 技术特性
- [x] **SEO 优化**，包含站点地图和元标签
- [x] **性能优化**，懒加载机制
- [x] **国际化**，支持多语言

## 🚀 快速开始

### 📦 安装

1. **克隆仓库：**
   ```bash
   git clone https://github.com/matsuzaka-yuki/MizukiX.git
   cd MizukiX
   ```

2. **安装依赖：**
   ```bash
   # 如果没有安装 pnpm，先安装
   npm install -g pnpm
   
   # 安装项目依赖
   pnpm install
   ```

3. **配置博客：**
   - 编辑 `mizukix.config.ts` 自定义博客设置
   - 更新站点信息、主题色彩、横幅图片和社交链接
   - 配置特色页面功能

4. **启动开发服务器：**
   ```bash
   pnpm dev
   ```
   博客将在 `http://localhost:4321` 可用

### 📝 内容管理

- **创建新文章：** 在 `src/contents/posts/` 中添加 Markdown 文件
- **编辑文章：** 修改 `src/contents/posts/` 中的文件
- **自定义页面：** 编辑 `src/pages/` 中的文件
- **添加图片：** 将图片放在 `public/images/` 中

### 🚀 部署

将博客部署到任何静态托管平台：

- **Vercel：** 连接 GitHub 仓库到 Vercel
- **Netlify：** 直接从 GitHub 部署
- **GitHub Pages：** 使用包含的 GitHub Actions 工作流
- **Cloudflare Pages：** 连接您的仓库

部署前，请在 `astro.config.mjs` 中更新 `site` URL。

## 📝 文章前言格式

```
---
title: 我的第一篇博客文章
published: 2023-09-09
description: 这是我新博客的第一篇文章。
cover: ./cover.jpg
tags: [标签1, 标签2]
category: 前端
draft: false
author: 作者姓名
sourceLink: https://example.com
licenseName: CC BY-NC-SA 4.0
licenseUrl: https://creativecommons.org/licenses/by-nc-sa/4.0/
---
```

### Frontmatter 字段说明

- **title**: 文章标题（必需）
- **published**: 发布日期（必需）
- **description**: 文章描述，用于 SEO 和预览
- **cover**: 封面图片路径（相对于文章文件）
- **tags**: 标签数组，用于分类
- **category**: 文章分类
- **draft**: 设置为 `true` 在生产环境中隐藏文章
- **author**: 文章作者（可选）
- **sourceLink**: 原文链接（可选）
- **licenseName**: 文章许可证名称（可选）
- **licenseUrl**: 许可证链接（可选）

### 草稿文章

`draft` 字段允许您在生产环境中隐藏文章，同时在开发环境中仍可预览。

**使用方法：**
```yaml
draft: true  # 在生产环境中隐藏此文章
draft: false # 显示此文章（默认）
```

## 📁 项目结构

```
MizukiX/
├── src/
│   ├── components/     # 可复用的UI组件
│   ├── contents/       # 博客文章和特殊页面
│   ├── layouts/        # 页面布局
│   ├── locales/        # 国际化文件
│   ├── pages/          # 页面路由
│   ├── plugins/        # Markdown插件
│   ├── styles/         # CSS样式
│   ├── types/          # TypeScript类型
│   └── utils/          # 工具函数
├── public/             # 静态资源
├── mizukix.config.ts   # 主配置文件
└── astro.config.mjs    # Astro配置
```

## 🌍 国际化

MizukiX 通过 i18n 系统支持多种语言：

- 英语（默认）
- 中文（简体）
- 可以轻松添加更多语言

要切换语言，请更新 `mizukix.config.ts` 中的 `locale` 字段。

## 🖼️ 相册功能

MizukiX 包含强大的相册功能：

1. 在 `public/images/albums/` 中创建相册文件夹
2. 在每个相册文件夹中添加包含元数据的 `info.json` 文件
3. 相册将自动出现在相册页面上

示例 `info.json`：
```json
{
  "title": "暑假旅行",
  "date": "2023-08-15",
  "description": "暑假旅行的照片",
  "tags": ["假期", "夏天", "旅行"],
  "location": "海滨度假村"
}
```

## 🎨 自定义

### 主题颜色

通过修改 `src/styles/main.css` 中的 CSS 变量来自定义主题颜色。

### 横幅图片

将横幅图片添加到 `public/images/banner/` 并更新 `mizukix.config.ts` 中的 `banners` 数组。

### 导航

通过更新 `mizukix.config.ts` 中的 `navigators` 数组来修改导航菜单。



## 📄 许可证

该项目采用 MIT 许可证 - 有关详细信息，请参阅 [LICENSE](LICENSE) 文件。

## 🙏 致谢

- [Astro](https://astro.build) - 用于内容驱动网站的Web框架
- [Yukina](https://github.com/WhitePaper233/yukina) - 启发MizukiX的原始主题
- [Tailwind CSS](https://tailwindcss.com) - 一个实用优先的CSS框架
- [Pagefind](https://pagefind.app/) - 静态搜索库