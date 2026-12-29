# aifullstack

**面向前端开发者的 AI 全栈学习空间（StackUp 智栈）** —— 从 SSE 流式对话开始，经 Python / FastAPI、数据库与鉴权、RAG、Agent、MCP，到部署与项目交付，用 90 天完成一条可动手、可验证、可交付的学习路线。

![Vue 3](https://img.shields.io/badge/Vue-3.5-42b883?logo=vuedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.4-646cff?logo=vite&logoColor=white)
![Pinia](https://img.shields.io/badge/Pinia-2.3-ffd859?logo=pinia&logoColor=black)
![License](https://img.shields.io/badge/License-MIT-green)

> 纯前端静态应用，无后端、无数据库、无需注册。所有学习进度保存在本地浏览器，支持一键导出与导入备份。

## 为什么做这个

AI 全栈的资料很多，但大多要么只讲概念、要么上来就堆框架，缺少一条「今天学什么、动手做什么、怎么算学会」的连续路径。aifullstack 把路线拆成 90 个可独立完成的小课，每课遵守同一套三步闭环：

1. **知识学习**：读目标与讲解，理解这一步解决什么问题
2. **动手实践**：在本地实验或自己的项目里复现，留下实操记录
3. **知识检测**：答一道围绕真实故障场景的选择题，答对进入间隔复习，答错回到第一轮

进度不靠打卡，只由实际阅读、实操与答题结果累计。

## 核心功能

| 模块 | 说明 |
| --- | --- |
| **今日学习** | 按当前进度推荐今日任务，含三步进度、学习时长建议、每日一问与阶段性插画 |
| **学习路线 / 知识库** | 90 课按 10 个阶段分组，支持按阶段、主题、关键词筛选；路线图同步显示完成与复习状态 |
| **课程阅读器** | 内置 Markdown 渲染与代码高亮、阅读进度与前台有效时长统计、笔记与实操证据、收藏、专注模式 |
| **实战项目** | 5 个可交付版本（流式聊天助手 → 多用户会话 → 团队知识库 → 排错智能体 → 上线与交付），共用主线实操记录，附验收清单与复盘问答 |
| **技术实验室** | 6 个浏览器本地交互实验：SSE 流式输出、RAG 检索切片、向量相似度、注意力、Prompt 结构化、Agent 执行轨迹 |
| **技术探索** | 10 个常见问题拆解（如「AI 如何记住对话」「MCP 与普通 API 如何配合」），给出流程、工程约束与可复现实验，支持把疑问加入个人清单 |
| **面试与复习** | 基于 [1, 3, 7, 14, 30] 天间隔复习队列；开放题模拟、提示分级、自评与错题回看 |
| **岗位分析** | 30 条国内 AI 全栈 / 应用开发岗位样本，支持搜索、收藏、自定义目标岗位，并把 JD 关键词映射到对应实操课程 |
| **成长记录** | 学习热力图、按周 / 月时长统计、按阶段分组的实操与复习覆盖率雷达图 |
| **我的空间** | 集中查看笔记、代码、实操证据与收藏，支持按课程导出 Markdown |
| **偏好设置** | 称呼、深浅色主题、每次学习时长、阅读字号、学习档案 JSON 导出与校验导入 |

全局快捷键：`Ctrl / Cmd + K` 搜索课程、知识点与笔记，`Esc` 关闭弹窗或退出专注模式。

## 学习路线

| 阶段 | 主题 | 交付物 |
| --- | --- | --- |
| 01 · Day 1–7 | AI 对话入门 | 做出支持流式回答与停止生成的聊天助手 |
| 02 · Day 8–16 | Python 与 FastAPI | 用类型约束、异步任务和测试完善对话接口 |
| 03 · Day 17–24 | 数据库与鉴权 | 按用户隔离会话并持久化聊天记录 |
| 04 · Day 25–31 | 大模型原理 | 解释模型输出质量与上下文限制 |
| 05 · Day 32–40 | LLM 应用开发 | 完成多模型调用、结构化输出与容错 |
| 06 · Day 41–53 | RAG 企业知识库 | 让助手根据团队文档回答并标明出处 |
| 07 · Day 54–65 | Agent 与 LangGraph | 构建能规划、调用工具和恢复任务的智能体 |
| 08 · Day 66–73 | MCP 与工作流 | 把已有工具接入可复用的自动化流程 |
| 09 · Day 74–82 | AI 工程化与部署 | 部署服务、监测成本并评估回答质量 |
| 10 · Day 83–90 | 架构与项目交付 | 完成产品演示、架构说明与项目复盘 |

> 天次仅用于标识学习顺序，与日历日期无关；可以随时跳到任意一课，也可以按每次 5 / 15 / 30 / 60 分钟或自由学习来安排节奏。

## 快速开始

环境要求：Node.js 18+、npm 9+（构建目标设为 `chrome77`，以兼容较老的浏览器内核）。

```bash
git clone https://github.com/<你的用户名>/aifullstack.git
cd aifullstack
npm install
npm run dev
```

打开 `http://127.0.0.1:5188` 即可开始学习。

生产构建与本地预览：

```bash
npm run build
npm run preview
```

构建产物输出到 `dist/`，全部为静态文件。

## 部署

这是一个纯静态站点，且使用 `createWebHashHistory` 路由，不需要服务端 SPA 回退规则，可直接托管到任意静态平台：

- **Cloudflare Pages / GitHub Pages / Vercel / Netlify**：构建命令 `npm run build`，输出目录 `dist`
- **Nginx / 任意静态服务器**：把 `dist/` 内容放到站点根目录即可

## 目录结构

```text
aifullstack/
├── index.html                 # 应用入口
├── vite.config.ts             # Vite 配置（含 chrome77 语法基线处理）
├── src/
│   ├── main.ts                # Vue 应用、Pinia 与 Hash 路由
│   ├── App.vue                # 侧栏导航、全局搜索、提醒与主题切换
│   ├── base.css               # 设计变量、深浅色主题与通用样式
│   ├── store.ts               # 学习档案、间隔复习与备份校验
│   ├── markdown.ts            # Markdown 渲染与代码高亮
│   ├── download.ts            # 本地文件导出
│   ├── content/               # 全部课程内容（纯 TypeScript 数据）
│   │   ├── plan.ts            # 90 课目标、实操、验收与自测题
│   │   ├── course.ts          # 10 个阶段与每日三步任务
│   │   ├── lessons.ts         # 第 1–7 课图文讲义
│   │   ├── backend.ts         # 第 8–16 课图文讲义
│   │   ├── discoveries.ts     # 10 个技术探索主题
│   │   ├── jobs.ts            # 岗位样本数据
│   │   └── types.ts           # 内容类型定义
│   ├── components/            # QuizCard、StreamLab、Summit 等
│   └── views/                 # 11 个页面视图
└── package.json
```

## 数据与隐私

- 学习档案保存在浏览器 `localStorage` 的 `stackup.profile.v1`，包含进度、笔记、实操证据、收藏、复习日期与学习时长，**不会上传到任何服务器**。
- 更换设备、更换访问地址或清理浏览器数据前，请到「偏好设置 → 导出备份」保存 JSON；导入时系统会先做结构校验，再确认是否覆盖当前记录。
- 岗位页中的职位信息为公开索引摘要（采集日期 2026-12-29，来源见 `src/content/jobs.ts`），仅作学习参考，具体职责与投递请以企业官方页面为准。

## 内容状态与欢迎贡献

- 90 课均有完整的学习目标、实操任务、验收标准与自测题；其中 **Day 1–16 已配备完整 Markdown 图文讲义**，后续课程的图文讲义仍在持续补充中。
- 欢迎通过 Issue 或 Pull Request 参与：
  - 补充 Day 17–90 的图文讲义（`src/content/lessons.ts` / `backend.ts`）
  - 修正课程任务、自测题与解析中的技术细节
  - 新增本地可复现的实验或技术探索主题
  - 报告交互问题、兼容性问题或改进建议

提交前请运行 `npm run build` 确认构建通过。

## 技术栈

Vue 3.5 · TypeScript 5.7 · Vite 5.4 · Pinia 2.3 · Vue Router 4.5 · markdown-it · highlight.js · lucide-vue-next

## 许可

MIT License（可在仓库根目录补充 `LICENSE` 文件后正式声明）。
