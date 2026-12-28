# Awesome Agent Skills

<p align="center">
  <img src="assets/banner.svg" alt="Awesome Agent Skills" width="100%">
</p>

<p align="center">
  <a href="CONTRIBUTING.md"><img src="https://img.shields.io/badge/PRs-welcome-brightgreen.svg" alt="PRs Welcome"></a>
  <img src="https://img.shields.io/github/stars/JackyST0/awesome-agent-skills?style=social" alt="GitHub Stars">
</p>

<p align="center">
  <a href="README.md">English</a> | 简体中文
</p>

> 这里收录用于代码审查、数据分析、文档写作等任务的 Agent Skill 和合集。

🌐 **[浏览在线目录](https://jackyst0.github.io/awesome-agent-skills/)**：按关键词或兼容工具搜索，也可以按用途和类型筛选。

## 快速开始

1. [按用途浏览](#按用途浏览-skills)，或在[在线目录](https://jackyst0.github.io/awesome-agent-skills/)搜索关键词。例如，想做浏览器测试，可以搜 `Playwright`。
2. 在线目录可以按用途和类型（单个 Skill 或合集）筛选，再看「兼容工具」，确认是否支持你使用的工具。
3. 点击表格中的「源码」或搜索结果里的 Skill 名称，阅读对应的 `SKILL.md`，并查看上游说明中的安装方式、依赖和权限要求。

## 目录

- [快速开始](#快速开始)
- [按用途浏览 Skills](#按用途浏览-skills)
  - [开发与测试](#开发与测试)
  - [任务与效率](#任务与效率)
  - [部署运维](#部署运维)
  - [数据处理](#数据处理)
  - [写作](#写作)
  - [设计](#设计)
- [参与贡献](#contributing)

## 按用途浏览 Skills

按想完成的任务找到对应栏目。「类型」区分单个 Skill 和 Skills 合集。「兼容工具」列的是上游明确支持、能加载这个 Skill 的工具，不是调用的模型或 API。例如，旧简写 `Claude` 指 Claude Code，不是 Claude 模型系列。

### 开发与测试

| 名称 | 类型 | 描述 | 兼容工具 | Stars | 源码 |
| --- | --- | --- | --- | --- | --- |
| microsoft/skills | Skills 合集 | 微软为使用 Azure SDK 提供的 Skills 合集 | Claude Code / GitHub Copilot / OpenCode | 3.4k | [GitHub](https://github.com/microsoft/skills) |
| github/awesome-copilot | Skills 合集 | GitHub Copilot 的可复用 Skills，每个 Skill 都有独立目录 | GitHub Copilot | 42.3k | [GitHub](https://github.com/github/awesome-copilot/tree/main/skills) |
| SkillKit 方法集 | Skills 合集 | 用于调试、测试、规划和团队交接的 Skills | — | 1.6k | [GitHub](https://github.com/rohitg00/skillkit/tree/main/packages/core/src/methodology/packs) |
| oh-my-agent | Skills 合集 | 33 个技能和 21 个工作流，统一放在 `.agents/skills`，按条目软链接到 Claude Code、Codex、Cursor 等工具的技能目录；`oma link --dry-run` 先预览要写的文件 | Cursor / Claude Code / OpenAI Codex / OpenCode | 1.5k | [GitHub](https://github.com/first-fluke/oh-my-agent) |
| addyosmani/agent-skills | Skills 合集 | 面向 AI 编程代理的生产级工程技能与斜杠命令工作流 | All | 126.0k | [GitHub](https://github.com/addyosmani/agent-skills) |
| trailofbits/skills | Skills 合集 | Trail of Bits 安全研究和审计 Skills | Claude Code | 9.1k | [GitHub](https://github.com/trailofbits/skills) |
| playwright-skill | 单个 Skill | Playwright 浏览器自动化测试 Skill | Claude Code | 3.4k | [GitHub](https://github.com/lackeyjb/playwright-skill) |
| markstream-install | 单个 Skill | 为 Vue、React、Svelte、Angular 和 Vue 2 项目安装流式 Markdown 渲染器 | All | 3.1k | [GitHub](https://github.com/Simon-He95/markstream-vue/tree/main/.agents/skills/markstream-install) |
| skill-codex | 单个 Skill | 将任务委派给 Codex 的 Skill | Claude Code | 1.5k | [GitHub](https://github.com/skills-directory/skill-codex) |
| claude-code-skills | Skills 合集 | 专业级 Skills 市场 | Claude Code | 1.6k | [GitHub](https://github.com/daymade/claude-code-skills) |
| elastic/agent-skills | Skills 合集 | Elastic 官方 Skills，覆盖 Elasticsearch、Kibana、可观测性与安全工作流 | All | 620 | [GitHub](https://github.com/elastic/agent-skills) |
| vercel-labs/agent-skills | Skills 合集 | Vercel React/Web 设计最佳实践 Skills | All | 36.2k | [GitHub](https://github.com/vercel-labs/agent-skills) |
| antfu/skills | Skills 合集 | Vue/Vite/Vitest 开发 Skills | All | 6.2k | [GitHub](https://github.com/antfu/skills) |
| supabase/agent-skills | Skills 合集 | 用于 Supabase 开发和 PostgreSQL 最佳实践的 Skills | All | 3.3k | [GitHub](https://github.com/supabase/agent-skills) |
| expo/skills | Skills 合集 | Expo/React Native 开发 Skills | All | 4.4k | [GitHub](https://github.com/expo/skills) |
| browser-use/browser-use | 单个 Skill | 浏览器自动化 Skill | All | 124.0k | [GitHub](https://github.com/browser-use/browser-use/tree/main/skills/browser-use) |
| birdview | 单个 Skill | 根据源码生成带证据的架构与约束视图，在实现前审查修改范围，并记录实际验证结果 | Claude Code / OpenAI Codex | 625 | [GitHub](https://github.com/Qiuner/birdview) |
| Archify | Skills 合集 | 将自然语言、Mermaid 或代码仓库转为 10 种离线交互 HTML 图表、4 套风格一页式解答、源码静态架构诊断与 GitHub PR / GitLab MR 变更图解。需本地 Node.js 环境 | Claude Code / OpenAI Codex / Cursor / OpenCode / GitHub Copilot | 112.8k | [GitHub](https://github.com/tt-a1i/archify) |
| task-observer | 单个 Skill | 观察工作会话，记录 Skills 失效之处，并将修正转化为 Skills 改进建议 | Claude Code | 4.2k | [GitHub](https://github.com/rebelytics/one-skill-to-rule-them-all) |
| reverse-engineer-anything | 单个 Skill | 用 REA CLI/MCP 分析二进制与 JavaScript/Electron 应用并保留证据；原生深度分析需自备 Hopper、Ghidra 或 IDA | OpenAI Codex | 505.8k | [GitHub](https://github.com/morluto/rea/tree/main/.agents/skills/reverse-engineer-anything) |
| claude-code-workflows | Skills 合集 | 生产级开发工作流，自动化质量检查 | Claude Code | 727 | [GitHub](https://github.com/shinpr/claude-code-workflows) |
| obra/superpowers | Skills 合集 | 完整开发工作流（调试/TDD/代码审查/计划） | All | 341.4k | [GitHub](https://github.com/obra/superpowers) |
| context-engineering | Skills 合集 | 上下文工程和多 Agent 架构 Skills | All | 18.6k | [GitHub](https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering) |
| 100x Engineer Skill | Skills 合集 | 规划开发任务，测试实现，并对指定性质进行形式化验证。需安装 `100x` CLI、Node.js 22+ 和 Git | Claude Code / Cursor / OpenAI Codex | 8.4k | [GitHub](https://github.com/DeadInternetStudios/100x-engineer-skill) |
| cli-printing-press | Skills 合集 | 根据 API 文档或 OpenAPI 规范生成 Go CLI、配套 Skill 和 MCP 服务器，并对生成的 CLI 进行审查、评分和发布。运行需 `cli-printing-press` 程序；标准安装需 Go 1.26.11+ 和 Node.js/npm | Claude Code / OpenAI Codex | 5.1k | [GitHub](https://github.com/mvanhorn/cli-printing-press) |
| cocoindex-code | 单个 Skill | 面向编码 Agent 的 AST 语义代码搜索：用 tree-sitter 按语法切块，嵌入向量由本地模型或云端模型生成并存入 sqlite-vec，增量重建索引；提供 `ccc` 命令行、Agent Skill 和 stdio MCP 服务器。需安装 `ccc` CLI（`uv tool install 'cocoindex-code[full]'`） | Claude Code / OpenAI Codex / Cursor | 3.0k | [GitHub](https://github.com/cocoindex-io/cocoindex-code/tree/main/skills/ccc) |
| free-llm-apis | 单个 Skill | 引导用户选择提供永久免费额度的 LLM 服务商，并配置 API 密钥 | — | 15.7k | [GitHub](https://github.com/mnfst/awesome-free-llm-apis/tree/main/free-llm-apis) |
| fixlane-security | 单个 Skill | 通过公开的 Fixlane Streamable HTTP MCP 服务检查本机开发软件与浏览器是否存在已知 CVE 或恶意包安全事件，并返回经审核的修复步骤（只读、免鉴权） | Claude Code / Cursor / OpenAI Codex / ChatGPT | 0 | [GitHub](https://github.com/lightsmite/fixlane-plugin) |

### 任务与效率

| 名称 | 类型 | 描述 | 兼容工具 | Stars | 源码 |
| --- | --- | --- | --- | --- | --- |
| anthropics/skills | Skills 合集 | Anthropic 的文档处理、设计等 Skills | Claude Code | 210.3k | [GitHub](https://github.com/anthropics/skills) |
| ComposioHQ/awesome-claude-skills | Skills 合集 | Composio 维护的 Claude Skills 合集 | Cursor / Claude Code / OpenAI Codex | 82.0k | [GitHub](https://github.com/ComposioHQ/awesome-claude-skills) |
| best-skills | Skills 合集 | 通用高质量 Skills 合集，涵盖论文写作、开发流程、自媒体创作等 | Cursor / Claude Code / OpenAI Codex / OpenClaw | 3.3k | [GitHub](https://github.com/xstongxue/best-skills) |
| Skill Factory 合集 | Skills 合集 | 可直接用于 AWS 架构设计、应用商店优化等任务的 Skills | Claude Code | 929 | [GitHub](https://github.com/alirezarezvani/claude-code-skill-factory/tree/dev/generated-skills) |
| sno-station-skills | Skills 合集 | 面向 Claude Code 与 Codex 的 Skills 合集：两家模型互相审查、一个 Agent 用到额度上限时交给另一个接着做，以及任务委派与汇报 | Cursor / Claude Code / OpenAI Codex / OpenClaw | 886 | [GitHub](https://github.com/sno-ai/sno-station-skills) |
| laolaoshiren/claude-code-skills-zh | Skills 合集 | 面向中文开发者的 Claude Code Skills 精选集，438+ 精选 + 20 原创技能 | Cursor / Claude Code / OpenAI Codex | 947 | [GitHub](https://github.com/laolaoshiren/claude-code-skills-zh) |
| nexscope-ai/eCommerce-Skills | Skills 合集 | 面向 Amazon、Shopify、TikTok Shop 等平台的电商 Agent Skills，覆盖选品、营销与运营 | All | 1.8k | [GitHub](https://github.com/nexscope-ai/eCommerce-Skills) |
| nexscope-ai/Amazon-Skills | Skills 合集 | 面向亚马逊卖家的免费 Agent Skills，覆盖关键词研究、竞品分析与 Listing 诊断 | All | 976 | [GitHub](https://github.com/nexscope-ai/Amazon-Skills) |
| alirezarezvani/claude-skills | Skills 合集 | 20+ 生产力工具，含 8 个专家 Agent | Claude Code | 31.5k | [GitHub](https://github.com/alirezarezvani/claude-skills) |
| planning-with-files | 单个 Skill | 基于文件的持久化规划，包含任务计划、研究发现、进度跟踪和会话恢复 | All | 28.7k | [GitHub](https://github.com/OthmanAdi/planning-with-files) |
| coreyhaines31/marketingskills | Skills 合集 | 营销 Skills（SEO/文案/CRO/广告） | All | 67.5k | [GitHub](https://github.com/coreyhaines31/marketingskills) |
| changelog-generator | 单个 Skill | 从 Git 提交自动生成 Changelog | Claude Code | 82.0k | [GitHub](https://github.com/ComposioHQ/awesome-claude-skills/tree/master/changelog-generator) |
| new-term-radar | Skills 合集 | 发现 X、Hugging Face、GitHub 和 sitemap 上刚出现的 AI 模型、产品和仓库名，用 Google Ads 搜索量和 DataForSEO Trends（对 Google 搜索热度的估算）给背后的搜索词排优先级。3 个 Skill 和一个 MCP 服务器；需要 AIsa API key，可选的 GoAnyAPI key 会加上 Google Trends 相关搜索和分国家的趋势 | All | 2.3k | [GitHub](https://github.com/zhuyansen/new-term-radar) |
| answer-me-with-html | 单个 Skill | 回答难题时输出一页可离线打开的 HTML：模型只写 Markdown 草稿，由内置 CLI 渲染 | Cursor / Claude Code / OpenAI Codex / OpenCode | 7.1k | [GitHub](https://github.com/QingYunA/answer-me-with-html) |
| career-ops | 单个 Skill | 开源的 AI 求职智能体：扫描公司招聘页面，对照你的简历为每个职位打 1-5 分，定制 ATS 友好的简历并跟踪申请；每份申请都由你自己提交。无遥测，简历只发送给你选择的 AI 服务。 | Claude Code / OpenAI Codex / OpenCode | 89.7k | [GitHub](https://github.com/career-ops-hq/career-ops) |
| last30days | 单个 Skill | 调研任意话题在过去 30 天内的 Reddit、X、YouTube、TikTok、Hacker News、Polymarket、GitHub 和网页讨论，按真实互动数据（点赞、投票、预测市场赔率）排序，生成一份带引用的简报。Reddit、Hacker News、Polymarket 和 GitHub 无需配置 | All | 86.2k | [GitHub](https://github.com/mvanhorn/last30days-skill) |
| printing-press-library | Skills 合集 | 600 多个 `pp-*` Skill，每个对应一个非官方 API 客户端 CLI（体育、出行、餐饮、开发工具等），另附一个用于查找合适 Skill 的发现 Skill。每个 Skill 需安装对应的 Go CLI 程序；部分服务需要自己的账号或 API Key | Cursor / Claude Code / OpenAI Codex / OpenClaw | 2.2k | [GitHub](https://github.com/mvanhorn/printing-press-library) |
| COG-second-brain | Skills 合集 | 自我进化的 Obsidian 第二大脑：49 个 Skill 覆盖头脑风暴记录、每日简报、每周复盘、人脉 CRM 和知识整理，另附 10 个执行与验证 Agent | Cursor / Claude Code / OpenAI Codex / Gemini CLI | 1.6k | [GitHub](https://github.com/huytieu/COG-second-brain) |
| ai-tutor | 单个 Skill | 依据资料规划学习与测验，通过权限表确认变更并限制操作。 | Claude Code | 514 | [GitHub](https://github.com/lynote-ai/ai-study-agent/tree/main/skills/ai-tutor) |
| Wondel.ai Skills | Skills 合集 | 67 个 Skill，把知名商业、设计和工程书籍中的方法用到你自己的产品上 | Claude Code / OpenAI Codex / Cursor / GitHub Copilot / Gemini CLI / OpenCode / OpenClaw | 3.8k | [GitHub](https://github.com/wondelai/skills) |
| jobrona | 单个 Skill | 通过远程 Jobrona MCP 服务按技能、岗位、国家、薪资和远程条件检索 800 万+ 雇主直招职位、匹配简历并查询薪资基准（公开检索 + OAuth 2.1） | Claude Code / Cursor / OpenAI Codex / ChatGPT | 0 | [GitHub](https://github.com/lightsmite/jobrona-mcp) |

### 部署运维

| 名称 | 类型 | 描述 | 兼容工具 | Stars | 源码 |
| --- | --- | --- | --- | --- | --- |
| microsoft/azure-skills | Skills 合集 | 用于 Azure 服务部署、故障排查与运维的 Skills | Cursor / Claude Code / GitHub Copilot / OpenAI Codex / OpenCode | 1.7k | [GitHub](https://github.com/microsoft/azure-skills) |
| claudekit-skills | Skills 合集 | Docker/GCP/Cloudflare 部署和管理 | Claude Code | 2.3k | [GitHub](https://github.com/mrgoonie/claudekit-skills) |

### 数据处理

| 名称 | 类型 | 描述 | 兼容工具 | Stars | 源码 |
| --- | --- | --- | --- | --- | --- |
| youtube-skills | Skills 合集 | 面向 YouTube 的转录、视频搜索、频道浏览与播放列表 Skills，适用于 Claude Code、OpenClaw、Hermes Agent 等 Agent 运行时 | Cursor / Claude Code / OpenAI Codex / OpenClaw | 1.3k | [GitHub](https://github.com/ZeroPointRepo/youtube-skills) |
| kordoc | 单个 Skill | 韩国文档（HWP/HWPX/PDF）转 Markdown、表单填写与 HWPX 生成 Skill | Claude Code | 3.4k | [GitHub](https://github.com/chrisryugj/kordoc/tree/main/plugins/kordoc/skills/kordoc) |
| jiangshan-atlas | 单个 Skill | 中国历史地图与古诗地名、人物轨迹定位可视化 Skill | All | 11.0k | [GitHub](https://github.com/DeanChensj/jiangshan-map/tree/main/skills/jiangshan-atlas) |
| ava | 单个 Skill | 连接文件和数据库，复用业务口径，核对查询结果并生成交互图表 | Claude Code / OpenAI Codex | 1.7k | [GitHub](https://github.com/antvis/AVA/tree/ai/skills/ava) |
| alphasift | 单个 Skill | 按策略筛选七个市场的股票并排序，评估已保存的筛选结果 | Cursor / Claude Code / OpenAI Codex / OpenClaw | 796 | [GitHub](https://github.com/ZhuLinsen/alphasift) |
| ygift-telegram-gifts | 单个 Skill | 通过公开只读的 YGift MCP 服务查询 Telegram 收藏礼物估值（Stars/TON/USD）、属性稀有度、历史价格、近期成交与最低挂单 | Claude Code / Cursor / OpenAI Codex / ChatGPT | 0 | [GitHub](https://github.com/lightsmite/giftchecker-mcp) |

### 写作

| 名称 | 类型 | 描述 | 兼容工具 | Stars | 源码 |
| --- | --- | --- | --- | --- | --- |
| doc-coauthoring | 单个 Skill | 文档协作撰写 Skill | Claude Code | 210.3k | [GitHub](https://github.com/anthropics/skills/tree/main/skills/doc-coauthoring) |
| internal-comms | 单个 Skill | 内部沟通文档生成 Skill | Claude Code | 210.3k | [GitHub](https://github.com/anthropics/skills/tree/main/skills/internal-comms) |
| docx | 单个 Skill | Word 文档读写处理 Skill | Claude Code | 210.3k | [GitHub](https://github.com/anthropics/skills/tree/main/skills/docx) |
| pdf | 单个 Skill | PDF 文档处理 Skill | Claude Code | 210.3k | [GitHub](https://github.com/anthropics/skills/tree/main/skills/pdf) |
| pptx | 单个 Skill | PPT 演示文稿生成 Skill | Claude Code | 210.3k | [GitHub](https://github.com/anthropics/skills/tree/main/skills/pptx) |
| xlsx | 单个 Skill | Excel 表格处理 Skill | Claude Code | 210.3k | [GitHub](https://github.com/anthropics/skills/tree/main/skills/xlsx) |

### 设计

| 名称 | 类型 | 描述 | 兼容工具 | Stars | 源码 |
| --- | --- | --- | --- | --- | --- |
| frontend-design | 单个 Skill | 前端 UI 设计 Skill | Claude Code | 210.3k | [GitHub](https://github.com/anthropics/skills/tree/main/skills/frontend-design) |
| brand-guidelines | 单个 Skill | 品牌设计规范 Skill | Claude Code | 210.3k | [GitHub](https://github.com/anthropics/skills/tree/main/skills/brand-guidelines) |
| canvas-design | 单个 Skill | Canvas 画布设计 Skill | Claude Code | 210.3k | [GitHub](https://github.com/anthropics/skills/tree/main/skills/canvas-design) |
| theme-factory | 单个 Skill | 主题样式工厂 Skill | Claude Code | 210.3k | [GitHub](https://github.com/anthropics/skills/tree/main/skills/theme-factory) |
| algorithmic-art | 单个 Skill | 算法艺术生成 Skill | Claude Code | 210.3k | [GitHub](https://github.com/anthropics/skills/tree/main/skills/algorithmic-art) |
| slack-gif-creator | 单个 Skill | Slack GIF 创建 Skill | Claude | 210.3k | [GitHub](https://github.com/anthropics/skills/tree/main/skills/slack-gif-creator) |
| heygen-com/hyperframes | Skills 合集 | 用编码 Agent 以 HTML、CSS 和 GSAP 制作视频，并迁移 Remotion 项目的 Skills 合集 | Claude/Codex/Cursor/Gemini/Copilot/OpenCode | 111.1k | [GitHub](https://github.com/heygen-com/hyperframes/tree/main/skills) |
| magic-ui | 单个 Skill | 在 React 中选择并安装 Magic UI 组件，检查无障碍支持。 | — | 24.4k | [GitHub](https://github.com/magicuidesign/magicui/tree/main/skills/magic-ui) |
| bklit/bklit-ui | Skills 合集 | 在 React 和 React Native 应用中安装、组合、主题化和设计 Bklit UI 动画图表组件，从 Recharts、shadcn/ui 图表和 TanStack Charts 迁移，并为图表部件找到准确名称的 Skills 合集 | Cursor / Claude Code | 2.2k | [GitHub](https://github.com/bklit/bklit-ui/tree/main/skills) |

## Contributing

无论是官方还是社区项目，实际托管 Skill 的公开 GitHub 仓库都须**至少有 512 星**。请在两份 README 的同一分类各添加一行，并按[贡献指南](CONTRIBUTING.md#中文)在 PR 中附上 `SKILL.md` 链接。

## 支持项目

如果这个项目对你有帮助，可以支持我继续维护：

<details>
<summary>展开支持方式</summary>

赞助不会影响条目收录判断。所有提交仍按同一套贡献规则审核。

<p>
  <img src="assets/sponsor-wechat.png" alt="微信收款码" width="220">
  <img src="assets/sponsor-alipay.png" alt="支付宝收款码" width="220">
</p>

</details>

## Star History

[![Star History Chart](https://star-history.dera.page/svg?repos=JackyST0/awesome-agent-skills&type=Date)](https://star-history.dera.page/#JackyST0/awesome-agent-skills&Date)
