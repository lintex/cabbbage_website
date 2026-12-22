# Cabbbage 开笔记 · 官方网站

一个又卷又菜的笔记 App「Cabbbage 开笔记」的官方网站与文档站。

- 官网（新域名）：<https://cabbbage.ixxj.com>
- 应用源码：[lintex/cabbbage](https://github.com/lintex/cabbbage)
- 本站源码：<https://github.com/lintex/cabbbage_website>
- 旧域名 `cabbbage.com`、`cabbbage.vercel.app`、`ixxj.com/download` 均已停用

## 页面与技术栈

| 内容 | 位置 | 技术 |
| --- | --- | --- |
| 官方网站 / 文档站 | `docs/` | [VitePress](https://vitepress.dev/) 1.x（Vue 3 + Vite） |
| 独立静态落地页 | `index.html` | 原生 HTML / CSS |
| 域名入口代理 | `workers/cabbbage-domain/` | Cloudflare Worker（自定义域名反向代理到 Pages） |

文档站包含首页、功能介绍、下载地址、更新日志、赞助打赏五个页面，页面清单见 `docs/`：

```
docs/
├─ index.md              首页
├─ introduction.md       功能介绍
├─ download.md           下载地址
├─ changelog.md          更新日志
├─ donate.md             赞助打赏
├─ public/               静态资源（图片、图标、robots.txt）
└─ .vitepress/
   ├─ config.mjs         站点配置（导航、侧边栏、sitemap、head）
   └─ theme/             主题入口与自定义样式
```

根目录 `index.html` 是早期独立落地页，作为轻量备用入口保留；站点主入口为 VitePress 文档站。

## 本地开发

需要 Node.js 18+。

```bash
npm install
npm run docs:dev      # 本地预览 http://localhost:5173/
npm run docs:build    # 构建到 docs/.vitepress/dist
npm run docs:preview  # 预览构建产物
```

构建产物 `docs/.vitepress/dist`、缓存 `docs/.vitepress/cache` 与 `node_modules`、`.workbuddy` 等均不入库。

## 部署与域名

站点托管在 **Cloudflare Pages**（项目 `cabbbage`，生产分支 `main`）：

- Pages 构建命令：`npm run docs:build`
- 输出目录：`docs/.vitepress/dist`
- 关联域名：`cabbbage.pages.dev`、`app.ixxj.com`

推送到 GitHub `main` 分支会触发 Pages 自动构建；也可以在本地手动发布：

```bash
npm run deploy        # 构建并发布到 Cloudflare Pages（项目 cabbbage）
npm run deploy:worker # 更新 cabbbage.ixxj.com 入口 Worker
```

### 域名 `cabbbage.ixxj.com`

`cabbbage.ixxj.com` 通过 Cloudflare Worker `cabbbage-site` 承接（源码 `workers/cabbbage-domain/`）：

- Worker 作为自定义域名绑定 `cabbbage.ixxj.com`（由 Cloudflare 自动管理 DNS 与证书），反向代理到 Pages 生产站点 `https://cabbbage.pages.dev`
- 仅允许 `GET` / `HEAD`，其余请求返回 405
- 这样无需手动修改 DNS 记录，也避免与 `app.ixxj.com`（同一 Pages 项目）互相影响；`app.ixxj.com` 保持原样可访问

依赖本机已登录的 wrangler 凭据（Cloudflare 账号 `lintex@163.com`，Zone `ixxj.com`）。首次发布或修改 Worker 配置后执行一次 `npm run deploy:worker` 即可。

> 注意：`app.ixxj.com`、`card.ixxj.com`、`notion.ixxj.com` 为其他保留服务，不要改动。

## 下载地址

暂时只提供 Android 版，最新公开版本为 **v0.1.1**：

- [GitHub Releases（最新 APK）](https://github.com/lintex/cabbbage/releases/latest)
- [更新内容（Notion）](https://lintex.notion.site/8c5fd0d6c0af48efa21f7970599425f5?pvs=4)

iOS、Windows、macOS、Linux 版本尚在开发中。

## 历史与清理说明

- 旧版 Vercel 接口（`api/`）、Cloudflare Pages Functions（`functions/`）与 `index.htm` 已随旧域名下线移除
- 已移除 VitePress 默认的 `api-examples.md`、`markdown-examples.md` 示例页
- 构建产物与缓存不再提交到仓库
