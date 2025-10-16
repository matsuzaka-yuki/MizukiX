# 🌸 MizukiX

![Node.js >= 22](https://img.shields.io/badge/node.js-%3E%3D22-brightgreen) 
![pnpm >= 9](https://img.shields.io/badge/pnpm-%3E%3D9-blue) 
![Astro](https://img.shields.io/badge/Astro-5.14.4-orange)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7.3-blue)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

![MizukiX Preview](preview.png)

A beautiful and simple Astro blog template based on the original Mizuki theme, featuring albums, enhanced internationalization, and modern design.

[**🖥️ Live Demo**](https://mizukix.mysqil.com/)
[**📝 Documentation**](https://docs.mizuki.mysqil.com/)

🌏 README Languages
[**English**](./README.md) /
[**中文**](./README_zh.md)

## ✨ Features

### 🎨 Design & Interface
- [x] Built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com)
- [x] Light/dark theme switching with system preference detection
- [x] Fully responsive design for all devices
- [x] Beautiful typography with smooth animations
- [x] Customizable theme colors and banner images

### 🔍 Content & Search
- [x] Advanced search functionality based on [Pagefind](https://pagefind.app/)
- [x] Enhanced Markdown features with syntax highlighting
- [x] Interactive table of contents with auto-scrolling
- [x] RSS feed generation
- [x] Reading time estimation
- [x] Article categorization and tagging system

### 📱 Special Pages
- [x] **Albums Page** - Beautiful photo album display with metadata
- [x] **Archive Page** - Organized timeline view of articles
- [x] **Links Page** - Showcase friend websites with beautiful cards
- [x] **About Page** - Customizable personal introduction

### 🛠 Technical Features
- [x] **SEO optimization** including sitemaps and meta tags
- [x] **Performance optimization** with lazy loading
- [x] **Internationalization** with multi-language support

## 🚀 Quick Start

### 📦 Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/matsuzaka-yuki/MizukiX.git
   cd MizukiX
   ```

2. **Install dependencies:**
   ```bash
   # Install pnpm if not already installed
   npm install -g pnpm
   
   # Install project dependencies
   pnpm install
   ```

3. **Configure your blog:**
   - Edit `mizukix.config.ts` to customize blog settings
   - Update site information, theme colors, banner images, and social links
   - Configure feature page functionality

4. **Start the development server:**
   ```bash
   pnpm dev
   ```
   Your blog will be available at `http://localhost:4321`

### 📝 Content Management

- **Create new posts:** Add Markdown files in `src/contents/posts/`
- **Edit posts:** Modify files in `src/contents/posts/`
- **Customize special pages:** Edit files in `src/pages/`
- **Add images:** Place images in `public/images/`

### 🚀 Deployment

Deploy your blog to any static hosting platform:

- **Vercel:** Connect your GitHub repository to Vercel
- **Netlify:** Deploy directly from GitHub
- **GitHub Pages:** Use the included GitHub Actions workflow
- **Cloudflare Pages:** Connect your repository

Before deployment, update the `site` URL in `astro.config.mjs`.

## 📝 Post Frontmatter Format

```
---
title: My First Blog Post
published: 2023-09-09
description: This is the first post of my new blog.
cover: ./cover.jpg
tags: [tag1, tag2]
category: Frontend
draft: false
author: Your Name
sourceLink: https://example.com
licenseName: CC BY-NC-SA 4.0
licenseUrl: https://creativecommons.org/licenses/by-nc-sa/4.0/
---
```

### Frontmatter Field Descriptions

- **title**: Article title (required)
- **published**: Publication date (required)
- **description**: Article description for SEO and previews
- **cover**: Cover image path (relative to article file)
- **tags**: Array of tags for categorization
- **category**: Article category
- **draft**: Set to `true` to hide article in production
- **author**: Article author (optional)
- **sourceLink**: Link to original source (optional)
- **licenseName**: License name for the article (optional)
- **licenseUrl**: URL to the license (optional)

### Draft Articles

The `draft` field allows you to hide articles in production while still being able to preview them in development.

**Usage:**
```yaml
draft: true  # Hide this article in production
draft: false # Show this article (default)
```

## 📁 Project Structure

```
MizukiX/
├── src/
│   ├── components/     # Reusable UI components
│   ├── contents/       # Blog posts and special pages
│   ├── layouts/        # Page layouts
│   ├── locales/        # Internationalization files
│   ├── pages/          # Page routes
│   ├── plugins/        # Markdown plugins
│   ├── styles/         # CSS styles
│   ├── types/          # TypeScript types
│   └── utils/          # Utility functions
├── public/             # Static assets
├── mizukix.config.ts   # Main configuration file
└── astro.config.mjs    # Astro configuration
```

## 🌍 Internationalization

MizukiX supports multiple languages through the i18n system:

- English (default)
- Chinese (Simplified)
- More languages can be added easily

To switch languages, update the `locale` field in `mizukix.config.ts`.

## 🖼️ Albums Feature

MizukiX includes a powerful album feature:

1. Create album folders in `public/images/albums/`
2. Add an `info.json` file in each album folder with metadata
3. Albums will automatically appear on the albums page

Example `info.json`:
```json
{
  "title": "Summer Vacation",
  "date": "2023-08-15",
  "description": "Photos from our summer trip",
  "tags": ["vacation", "summer", "travel"],
  "location": "Beach Resort"
}
```

## 🎨 Customization

### Theme Colors

Customize theme colors by modifying CSS variables in `src/styles/main.css`.

### Banner Images

Add your banner images to `public/images/banner/` and update the `banners` array in `mizukix.config.ts`.

### Navigation

Modify the navigation menu by updating the `navigators` array in `mizukix.config.ts`.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgements

- [Astro](https://astro.build) - The web framework for content-driven websites
- [Yukina](https://github.com/WhitePaper233/yukina) - The original theme that inspired MizukiX
- [Tailwind CSS](https://tailwindcss.com) - A utility-first CSS framework
- [Pagefind](https://pagefind.app/) - Static search library