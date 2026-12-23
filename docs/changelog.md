---
pageClass: page-changelog
---

# 更新日志
[实时更新内容»](https://lintex.notion.site/8c5fd0d6c0af48efa21f7970599425f5?pvs=4)

## 26.1223.1958
- 新增可选的云端同步与账号体系（Cloudflare Workers + D1，支持注册/登录/登出与增量同步，本地优先、断网可用）
- 修复日记日期选择，按时间顺序展示当天记录，优化日记页设计
- 尺子按真实物理 DPI 校准厘米刻度，并支持手动微调
- 安装包见 [GitHub Releases v26.1223.1958](https://github.com/lintex/cabbbage/releases/tag/v26.1223.1958)

## 26.1223.1521
- 版本号规则统一为「两位年份.月日.时分」（如 `26.1223.1521`），后续版本均按此格式生成
- 关于页版本号展示适配新格式，不再重复追加构建号
- 应用内检查更新兼容新版本号格式；包含 Markdown 数据导出等既有功能
- 安装包见 [GitHub Releases v26.1223.1521](https://github.com/lintex/cabbbage/releases/tag/v26.1223.1521)

## 0.2.1.061225
- 关于页「检查更新」改为读取 GitHub Releases 最新版本，支持应用内下载最新版 APK 并调起系统安装器更新（下载进度显示、可取消，自动处理「安装未知应用」授权）
- 设置页新增「导出全部数据（Markdown）」：可选择保存文件夹，将待办、笔记、草稿、图片记录、马拉松赛事、健康记录、参赛清单、小西语录、课程表按分类分别导出为 `.md` 文件
- Android 端通过系统文件选择器（SAF）选择保存位置，无需存储权限；桌面端默认保存到「下载/开笔记Markdown」
- 安装包见 [GitHub Releases v0.2.1.061225](https://github.com/lintex/cabbbage/releases/tag/v0.2.1.061225)

## 0.2.1.061224
- 修复仪表盘快捷按钮超出容器的问题
- 修复关于页版本号重复追加 buildNumber 的问题
- 安装包见 [GitHub Releases v0.2.1.061224](https://github.com/lintex/cabbbage/releases/tag/v0.2.1.061224)

## 0.2.1.061223
- 修复弹窗与日期/时间选择器的确定、取消按钮不可见问题，统一主题按钮颜色
- 安装包见 [GitHub Releases v0.2.1.061223](https://github.com/lintex/cabbbage/releases/tag/v0.2.1.061223)

## 0.2.1.061222
- 整合小西工具功能并修复遗留缺陷：健康记录（体重/锻炼/饮食）、马拉松比赛助手、配速计算器、田协大众等级、参赛物品清单、小西语录、可编辑课程表、尺子等
- 安装包见 [GitHub Releases v0.2.1.061222](https://github.com/lintex/cabbbage/releases/tag/v0.2.1.061222)

## 0.2.1
- 使用WorkBuddy开发

## 0.1.1
- Android 测试版发布，安装包见 [GitHub Releases v0.1.1](https://github.com/lintex/cabbbage/releases/tag/v0.1.1)

## 0.1.0
- 首个测试版本
