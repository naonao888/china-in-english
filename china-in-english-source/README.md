# China in English · 用英语探索中国

> Explore the places, flavours and stories of China — one region at a time, all in English.

一个「用英语探索中国各地」的小项目：**微信小程序 + 配套网页端**。打开就是一张旅行节点地图，点选城市后按章节英文探索当地特色与文化；遇到不懂的英文单词，**双击即可弹出词义或背后的文化注解**。内容全部内置在本地，无需后端、无需登录、无需联网请求。

## 项目简介

| 项目 | 说明 |
| --- | --- |
| 名称 | China in English / 用英语探索中国 |
| 形态 | 原生微信小程序（WXML/WXSS/JS）+ 静态网页端（HTML/CSS/JS） |
| 内容 | 12 个地区、7 个地理分区、48 条 Highlights、48 个英文关键词、12 段文化介绍、10 道英文测验题 |
| 探索 | 12 节点 / 14 条连线的抽象旅行地图、5 章城市探索、135 条离线文化词汇词典 |
| 数据 | `miniprogram/data/places.js`（内容）+ `miniprogram/data/explore.js`（地图与词典）为唯一内容源，`web/data/` 由脚本同步生成 |
| 存储 | 小程序 `wx.setStorageSync`（收藏、最高分、探索进度、章节位置、查词次数）；网页端 `localStorage` |
| 依赖 | 无第三方依赖、无构建步骤、无云服务 |

覆盖地区：Beijing、Xi'an、Chengdu、Guilin、Shanghai、Hangzhou、Lijiang、Dunhuang、Harbin、Lhasa、Guangzhou、Suzhou。

## 功能简介

- **地图式启动页**：进入即是一张节点式旅行地图（抽象布局，非地理地图、不绘制边界、不调用位置服务）。12 个城市节点 + 14 条连线，已探索城市打勾，顶部显示探索进度；「START EXPLORING」自动推荐下一站，点节点弹出城市预览卡。
- **章节式城市探索**：点进城市后分 5 章推进 —— First Look、City Story、Highlights、Culture Words、Did You Know?，顶部进度条、章节位置自动记忆，读完最后一章标记该城市已探索并推荐下一站。
- **双击查词 / 文化注解**：英文正文按词拆成可点击 token，400ms 内两次点击同一个词即弹出释义浮层：中文释义、文化背景注解（中文）、主题标签、所在句子上下文、本城关键词快捷切换；未收录的常用词也有兜底说明。词典共 135 条，覆盖全部 48 个关键词与主要文化专名，并支持复数/时态等词形还原。
- **地区导览**：卡片式列表，展示英文地名、中文名、地区、一句话简介与主题色。
- **英文搜索与地区筛选**：按城市、食物、景点、文化关键词、英文词汇全文检索；All / North / Northeast / East / South / Northwest / Southwest China。
- **收藏与文化测验**：保存到「My Places」；10 道英文选择题，即时判定与解析，记录最高分。
- **三态处理与分享**：loading / empty / error 与重试；小程序支持 `onShareAppMessage`。
- **网页端同步能力**：同样的旅行地图、探索进度与双击查词（桌面双击 / 触屏双击均可）。

## 目录结构

```
china-in-english/
├── miniprogram/                  # 微信小程序源码（miniprogramRoot = ./）
│   ├── app.js / app.json / app.wxss
│   ├── project.config.json / sitemap.json
│   ├── data/
│   │   ├── places.js             # 唯一内容源（12 地 + 分区 + 10 题）
│   │   └── explore.js            # 地图节点/连线 + 135 条词典 + 分词/查词逻辑
│   ├── utils/store.js            # 本地收藏、成绩、探索进度
│   └── pages/
│       ├── map/                  # 地图式启动页（app.json 首项）
│       ├── index/                # 导览列表（搜索 + 筛选 + 卡片）
│       ├── detail/               # 5 章城市探索 + 双击查词浮层
│       ├── quiz/                 # 文化测验
│       └── favorites/            # 我的收藏
├── web/                          # 配套网页端（静态站点）
│   ├── index.html / styles.css / app.js
│   └── data/places.js, explore.js  # 由 sync-data.js 生成
├── scripts/
│   ├── validate.js               # 小程序静态校验（含词典覆盖、地图节点、启动页）
│   ├── smoke.js                  # 小程序页面交互冒烟测试
│   ├── smoke-web.js              # 网页端交互冒烟测试
│   └── sync-data.js              # 同步内容到网页端
├── docs/                         # Word 项目文档
├── push-to-github.sh             # 一键发布脚本
└── README.md / LICENSE / .gitignore
```

## 运行说明

### 1. 网页端（最简单）

```bash
cd web
python -m http.server 8080
# 浏览器打开 http://localhost:8080
```

也可直接双击 `web/index.html`，所有数据都是本地脚本，不需要服务器。进入后在旅行地图上点选城市，正文里双击任意英文单词查看解释。

### 2. 微信小程序

1. 打开微信开发者工具 → 导入项目 → 目录选择 `miniprogram/`。
2. AppID 可选「测试号」（`project.config.json` 里为 `touristappid`）；有正式 AppID 时替换该字段。
3. 编译后即可在模拟器 / 真机预览中使用，无需配置服务器域名（无任何网络请求）。
4. 启动页为 `pages/map/map`；点地图节点 → 「Explore city」→ 依次阅读 5 章，正文双击查词。

### 3. 校验、测试与内容同步

```bash
node scripts/validate.js     # 严格 JSON、页面文件、WXML/WXSS 约束、内容/词典完整性、JS 语法
node scripts/smoke.js        # 模拟 wx/Page 运行时：地图选点、章节推进、双击查词、完成态
node scripts/smoke-web.js    # 模拟 DOM：网页端地图、城市指南、双击释义
node scripts/sync-data.js    # 修改 data/places.js 或 data/explore.js 后同步到 web/data/
```

新增一个地方：在 `miniprogram/data/places.js` 的 `PLACES` 数组中追加同结构对象，并在 `explore.js` 的 `POINTS` 中补一个节点坐标 → 运行 `sync-data.js` → 运行 `validate.js`。小程序与网页端会同时出现该地方。新增词条：往 `explore.js` 的 `GLOSSARY` 追加 `{ en, cn, note, tag, topic }` 即可，`tag` 取 `VOCAB` 或 `CULTURE`。

### 4. 发布到 GitHub

```bash
export GITHUB_TOKEN=ghp_xxx      # 需要 repo 权限
bash push-to-github.sh           # 默认用户 naonao888
```

脚本默认在 `naonao888/china-in-english` 下用 GitHub API 创建仓库（已存在则跳过），再把 `main` 分支推送上去；Token 只用于本次推送命令，不会写入 `.git/config`。可用 `GITHUB_USER` / `GITHUB_REPO` 覆盖默认值。

## 网址

- 网页端（在线）：https://china-in-english.app.workbuddy.host/?sharecode=PUMUXJGOGB
- GitHub 仓库：https://github.com/naonao888/china-in-english （创建并推送/上传后即可访问）
- 微信小程序：源码在 `miniprogram/`，通过 WorkBuddy 小程序应用预览 / 微信开发者工具导入运行

## 技术说明

- 原生小程序，不含 npm、Taro、云函数；`app.json` 保留 `lazyCodeLoading: requiredComponents`。
- 严格 JSON；WXML 不使用可选链、箭头函数、函数调用等不支持的表达式，复杂计算全部放在页面 JS。
- WXSS 不引用本地图片作为背景，图形用 emoji、纯色块与 CSS 渐变网格，避免二进制资源和路径问题。
- 地图是**抽象旅行节点图**：坐标只是布局百分比，不含地理坐标、底图、国界或行政区边界，也不调用任何地图 SDK 与定位服务。
- 双击用 `bindtap` + 时间戳自行判定（WXML 无 dblclick 事件）；正文由 `explore.tokenize()` 拆成 `<text>` token，`space="nbsp"` 保留词间空格。
- 网页端零依赖，纯 DOM API，响应式布局（4/3/2/1 列）；`explore.js` 同时兼容 CommonJS 与浏览器全局。

## 许可

MIT License — 见 [LICENSE](LICENSE)。
