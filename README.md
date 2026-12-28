# Awesome Agent Skills

<p align="center">
  <img src="assets/banner.svg" alt="Awesome Agent Skills" width="100%">
</p>

<p align="center">
  <a href="CONTRIBUTING.md"><img src="https://img.shields.io/badge/PRs-welcome-brightgreen.svg" alt="PRs Welcome"></a>
  <img src="https://img.shields.io/github/stars/JackyST0/awesome-agent-skills?style=social" alt="GitHub Stars">
</p>

<p align="center">
  English | <a href="README_ZH.md">简体中文</a>
</p>

> A directory of Agent Skills and collections for code review, data analysis, writing, and more.

🌐 **[Browse the online directory](https://jackyst0.github.io/awesome-agent-skills/)** — Search by keyword or compatible tool, or filter by use case and skill type.

## Quick Start

1. [Browse by use case](#skills-by-use-case) or [search the online directory](https://jackyst0.github.io/awesome-agent-skills/). For browser testing, try `Playwright`.
2. Filter the online directory by use case and type (single skill or collection), then check **Compatible tools** to see whether the skill supports your tool.
3. Follow the **Source** link in the table or click the skill name in the search results. Read the skill’s `SKILL.md` and check the upstream installation instructions, dependencies, and required permissions.

## Contents

- [Quick Start](#quick-start)
- [Skills by Use Case](#skills-by-use-case)
  - [Development and Testing](#development-and-testing)
  - [Tasks and Productivity](#tasks-and-productivity)
  - [Deployment and Operations](#deployment-and-operations)
  - [Data Processing](#data-processing)
  - [Writing](#writing)
  - [Design](#design)
- [Contributing](#contributing)

## Skills by Use Case

Choose a section by what you want to do. **Type** distinguishes a single skill from a collection. **Compatible tools** lists the tools the upstream project supports, not the model or API it uses. For example, `Claude` is short for Claude Code, not the Claude model family.

### Development and Testing

| Name | Type | Description | Compatible tools | Stars | Source |
| --- | --- | --- | --- | --- | --- |
| microsoft/skills | Skills Collection | Microsoft's collection of skills for working with Azure SDKs. | Claude Code / GitHub Copilot / OpenCode | 3.4k | [GitHub](https://github.com/microsoft/skills) |
| GitHub Awesome Copilot | Skills Collection | Reusable skills for GitHub Copilot, with a separate directory for each skill. | GitHub Copilot | 42.3k | [GitHub](https://github.com/github/awesome-copilot/tree/main/skills) |
| SkillKit methodology packs | Skills Collection | Skills for debugging, testing, planning, and team handoffs. | — | 1.6k | [GitHub](https://github.com/rohitg00/skillkit/tree/main/packages/core/src/methodology/packs) |
| oh-my-agent | Skills Collection | 33 skills and 21 workflows kept in one `.agents/skills` folder and symlinked per skill into Claude Code, Codex, Cursor and other runtimes; `oma link --dry-run` previews what it will write. | Cursor / Claude Code / OpenAI Codex / OpenCode | 1.5k | [GitHub](https://github.com/first-fluke/oh-my-agent) |
| addyosmani/agent-skills | Skills Collection | Production-grade engineering skills and slash-command workflows for AI coding agents. | All | 126.0k | [GitHub](https://github.com/addyosmani/agent-skills) |
| trailofbits/skills | Skills Collection | Trail of Bits security research and audit Skills. | Claude Code | 9.1k | [GitHub](https://github.com/trailofbits/skills) |
| playwright-skill | Single Skill | Playwright browser automation testing Skill. | Claude Code | 3.4k | [GitHub](https://github.com/lackeyjb/playwright-skill) |
| markstream-install | Single Skill | Install streaming Markdown renderers across Vue, React, Svelte, Angular, and Vue 2 projects. | All | 3.1k | [GitHub](https://github.com/Simon-He95/markstream-vue/tree/main/.agents/skills/markstream-install) |
| skill-codex | Single Skill | Delegate tasks to Codex Skill. | Claude Code | 1.5k | [GitHub](https://github.com/skills-directory/skill-codex) |
| claude-code-skills | Skills Collection | Professional Skills marketplace. | Claude Code | 1.6k | [GitHub](https://github.com/daymade/claude-code-skills) |
| elastic/agent-skills | Skills Collection | Official Elastic skills for Elasticsearch, Kibana, Observability, and Security workflows. | All | 620 | [GitHub](https://github.com/elastic/agent-skills) |
| vercel-labs/agent-skills | Skills Collection | Vercel React/Web design best practices Skills. | All | 36.2k | [GitHub](https://github.com/vercel-labs/agent-skills) |
| antfu/skills | Skills Collection | Vue/Vite/Vitest development Skills. | All | 6.2k | [GitHub](https://github.com/antfu/skills) |
| Supabase Agent Skills | Skills Collection | Skills for working with Supabase and PostgreSQL. | All | 3.3k | [GitHub](https://github.com/supabase/agent-skills) |
| Expo Skills | Skills Collection | Expo/React Native development Skills. | All | 4.4k | [GitHub](https://github.com/expo/skills) |
| browser-use/browser-use | Single Skill | Browser automation Skill. | All | 124.0k | [GitHub](https://github.com/browser-use/browser-use/tree/main/skills/browser-use) |
| birdview | Single Skill | Generate evidence-linked architecture and constraint maps, review planned change scope before implementation, and record verification results. | Claude Code / OpenAI Codex | 625 | [GitHub](https://github.com/Qiuner/birdview) |
| Archify | Skills Collection | Interactive HTML diagrams (10 types), 4-style one-page explainers, static Architecture Diagnosis, and GitHub PR / GitLab MR diff walkthroughs from plain language, Mermaid, or codebases. Requires local Node.js. | Claude Code / OpenAI Codex / Cursor / OpenCode / GitHub Copilot | 112.8k | [GitHub](https://github.com/tt-a1i/archify) |
| task-observer | Single Skill | Watches work sessions, logs where skills fail, and turns the corrections into proposed skill improvements. | Claude Code | 4.2k | [GitHub](https://github.com/rebelytics/one-skill-to-rule-them-all) |
| reverse-engineer-anything | Single Skill | Inspect shipped binaries and JavaScript/Electron apps using REA CLI/MCP evidence; deep native analysis needs separately installed Hopper, Ghidra, or IDA. | OpenAI Codex | 505.8k | [GitHub](https://github.com/morluto/rea/tree/main/.agents/skills/reverse-engineer-anything) |
| claude-code-workflows | Skills Collection | Production-grade dev workflows with quality checks. | Claude Code | 727 | [GitHub](https://github.com/shinpr/claude-code-workflows) |
| obra/superpowers | Skills Collection | Complete dev workflow (Debug/TDD/Code Review/Planning). | All | 341.4k | [GitHub](https://github.com/obra/superpowers) |
| context-engineering | Skills Collection | Context engineering and multi-Agent architecture. | All | 18.6k | [GitHub](https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering) |
| 100x Engineer Skill | Skills Collection | Plan coding tasks, test the implementation, and formally verify stated properties. Requires the `100x` CLI, Node.js 22+, and Git. | Claude Code / Cursor / OpenAI Codex | 8.4k | [GitHub](https://github.com/DeadInternetStudios/100x-engineer-skill) |
| cli-printing-press | Skills Collection | Generate Go CLIs, companion skills, and MCP servers from API docs or OpenAPI specs, then review, score, and publish the CLIs. Requires the `cli-printing-press` binary; the standard installer needs Go 1.26.11+ and Node.js/npm. | Claude Code / OpenAI Codex | 5.1k | [GitHub](https://github.com/mvanhorn/cli-printing-press) |
| cocoindex-code | Single Skill | AST-based semantic code search for coding agents: tree-sitter chunks, embeddings in sqlite-vec from a local model or a cloud provider, incremental re-indexing; `ccc` CLI, agent skill and stdio MCP server. Requires the `ccc` CLI (`uv tool install 'cocoindex-code[full]'`). | Claude Code / OpenAI Codex / Cursor | 3.0k | [GitHub](https://github.com/cocoindex-io/cocoindex-code/tree/main/skills/ccc) |
| free-llm-apis | Single Skill | Guides users to select an LLM provider with a permanent free tier and configure the API key. | — | 15.7k | [GitHub](https://github.com/mnfst/awesome-free-llm-apis/tree/main/free-llm-apis) |
| fixlane-security | Single Skill | Check installed developer software and browsers against reviewed CVE and malicious-package security incidents via the public Fixlane Streamable HTTP MCP server (read-only, no auth). | Claude Code / Cursor / OpenAI Codex / ChatGPT | 0 | [GitHub](https://github.com/lightsmite/fixlane-plugin) |

### Tasks and Productivity

| Name | Type | Description | Compatible tools | Stars | Source |
| --- | --- | --- | --- | --- | --- |
| anthropics/skills | Skills Collection | Anthropic's skills for document processing, design, and other tasks. | Claude Code | 210.3k | [GitHub](https://github.com/anthropics/skills) |
| ComposioHQ/awesome-claude-skills | Skills Collection | Claude Skills collection by Composio. | Cursor / Claude Code / OpenAI Codex | 82.0k | [GitHub](https://github.com/ComposioHQ/awesome-claude-skills) |
| best-skills | Skills Collection | High-quality Skills collection for paper writing, dev workflow, and content creation. | Cursor / Claude Code / OpenAI Codex / OpenClaw | 3.3k | [GitHub](https://github.com/xstongxue/best-skills) |
| Skill Factory collection | Skills Collection | Ready-to-use skills for AWS architecture, app store optimization, and other workflows. | Claude Code | 929 | [GitHub](https://github.com/alirezarezvani/claude-code-skill-factory/tree/dev/generated-skills) |
| sno-station-skills | Skills Collection | Skills for Claude Code and Codex: cross-vendor peer review, handoff when one agent hits its usage limit, delegation and reporting. | Cursor / Claude Code / OpenAI Codex / OpenClaw | 886 | [GitHub](https://github.com/sno-ai/sno-station-skills) |
| laolaoshiren/claude-code-skills-zh | Skills Collection | Curated Claude Code skills collection for Chinese developers, with 438+ curated skills and 20 original skills. | Cursor / Claude Code / OpenAI Codex | 947 | [GitHub](https://github.com/laolaoshiren/claude-code-skills-zh) |
| nexscope-ai/eCommerce-Skills | Skills Collection | E-commerce skills for AI agents covering product research, marketing, and operations across Amazon, Shopify, TikTok Shop, and more. | All | 1.8k | [GitHub](https://github.com/nexscope-ai/eCommerce-Skills) |
| nexscope-ai/Amazon-Skills | Skills Collection | Free Amazon seller skills for keyword research, competitor analysis, listing audits, and more. | All | 976 | [GitHub](https://github.com/nexscope-ai/Amazon-Skills) |
| alirezarezvani/claude-skills | Skills Collection | 20+ productivity tools with 8 expert Agents. | Claude Code | 31.5k | [GitHub](https://github.com/alirezarezvani/claude-skills) |
| planning-with-files | Single Skill | Persistent file-based planning with task plans, findings, progress tracking, and session recovery for long-running agent work. | All | 28.7k | [GitHub](https://github.com/OthmanAdi/planning-with-files) |
| coreyhaines31/marketingskills | Skills Collection | Marketing Skills (SEO/Copywriting/CRO/Ads). | All | 67.5k | [GitHub](https://github.com/coreyhaines31/marketingskills) |
| changelog-generator | Single Skill | Generate changelogs from Git commits. | Claude Code | 82.0k | [GitHub](https://github.com/ComposioHQ/awesome-claude-skills/tree/master/changelog-generator) |
| new-term-radar | Skills Collection | Spots new AI model, product and repo names on X, Hugging Face, GitHub and sitemaps, then ranks the search terms behind them by Google Ads volume and DataForSEO Trends (an estimate of Google search interest). Three skills and an MCP server; needs an AIsa API key, and an optional GoAnyAPI key adds Google Trends related queries and country-level trend series. | All | 2.3k | [GitHub](https://github.com/zhuyansen/new-term-radar) |
| answer-me-with-html | Single Skill | Agent skill that writes the answer as a Markdown draft and renders one offline HTML page, using about 1/8 of the output tokens. | Cursor / Claude Code / OpenAI Codex / OpenCode | 7.1k | [GitHub](https://github.com/QingYunA/answer-me-with-html) |
| career-ops | Single Skill | Open-source AI job search agent for Claude Code, Codex and OpenCode: scans company career pages, scores each job posting 1-5 against your CV, tailors an ATS-friendly resume and tracks applications; you submit every application yourself. No telemetry; your CV goes only to the AI provider you choose. [Website](https://career-ops.org) | Claude Code / OpenAI Codex / OpenCode | 89.7k | [GitHub](https://github.com/career-ops-hq/career-ops) |
| last30days | Single Skill | Researches any topic across Reddit, X, YouTube, TikTok, Hacker News, Polymarket, GitHub, and the web from the last 30 days, ranks results by real engagement (upvotes, likes, prediction-market odds), and writes one cited brief. Reddit, Hacker News, Polymarket and GitHub need no setup. | All | 86.2k | [GitHub](https://github.com/mvanhorn/last30days-skill) |
| printing-press-library | Skills Collection | Over 600 focused `pp-*` skills, one per unofficial API client CLI (sports, travel, food, dev tools and more), plus a discovery skill that finds the right one. Each skill installs a Go CLI binary; some services need your own account or API key. | Cursor / Claude Code / OpenAI Codex / OpenClaw | 2.2k | [GitHub](https://github.com/mvanhorn/printing-press-library) |
| COG-second-brain | Skills Collection | Self-evolving Obsidian second brain: 49 skills for braindumps, daily briefs, weekly reviews, a people CRM and knowledge consolidation, plus 10 worker and verifier agents. | Cursor / Claude Code / OpenAI Codex / Gemini CLI | 1.6k | [GitHub](https://github.com/huytieu/COG-second-brain) |
| ai-tutor | Single Skill | Plan source-grounded study sessions with permission-gated actions. | Claude Code | 514 | [GitHub](https://github.com/lynote-ai/ai-study-agent/tree/main/skills/ai-tutor) |
| Wondel.ai Skills | Skills Collection | 67 skills that apply methods from well-known business, design and engineering books to your own product. | Claude Code / OpenAI Codex / Cursor / GitHub Copilot / Gemini CLI / OpenCode / OpenClaw | 3.8k | [GitHub](https://github.com/wondelai/skills) |
| jobrona | Single Skill | Search 8M+ live employer ATS jobs by skill, role, country, salary and remote filters, match resumes, and inspect salary benchmarks via the remote Jobrona MCP server (public search + OAuth 2.1). | Claude Code / Cursor / OpenAI Codex / ChatGPT | 0 | [GitHub](https://github.com/lightsmite/jobrona-mcp) |

### Deployment and Operations

| Name | Type | Description | Compatible tools | Stars | Source |
| --- | --- | --- | --- | --- | --- |
| microsoft/azure-skills | Skills Collection | Skills for provisioning, troubleshooting, and operating Azure services. | Cursor / Claude Code / GitHub Copilot / OpenAI Codex / OpenCode | 1.7k | [GitHub](https://github.com/microsoft/azure-skills) |
| claudekit-skills | Skills Collection | Docker/GCP/Cloudflare deployment and management. | Claude Code | 2.3k | [GitHub](https://github.com/mrgoonie/claudekit-skills) |

### Data Processing

| Name | Type | Description | Compatible tools | Stars | Source |
| --- | --- | --- | --- | --- | --- |
| youtube-skills | Skills Collection | YouTube transcript, video search, channel and playlist skills for Claude Code, OpenClaw, Hermes Agent, and other agent runtimes. | Cursor / Claude Code / OpenAI Codex / OpenClaw | 1.3k | [GitHub](https://github.com/ZeroPointRepo/youtube-skills) |
| kordoc | Single Skill | Korean document (HWP/HWPX/PDF) to Markdown conversion, form filling, and HWPX generation Skill. | Claude Code | 3.4k | [GitHub](https://github.com/chrisryugj/kordoc/tree/main/plugins/kordoc/skills/kordoc) |
| jiangshan-atlas | Single Skill | Interactive Chinese historical atlas Skill for locating ancient places, classical poems, and figure trajectories. | All | 11.0k | [GitHub](https://github.com/DeanChensj/jiangshan-map/tree/main/skills/jiangshan-atlas) |
| ava | Single Skill | Analyze files and databases, reuse business definitions, verify calculations, and generate interactive charts. | Claude Code / OpenAI Codex | 1.7k | [GitHub](https://github.com/antvis/AVA/tree/ai/skills/ava) |
| alphasift | Single Skill | Screen and rank stocks across seven markets and evaluate saved screening results. | Cursor / Claude Code / OpenAI Codex / OpenClaw | 796 | [GitHub](https://github.com/ZhuLinsen/alphasift) |
| ygift-telegram-gifts | Single Skill | Look up Telegram collectible gift valuations (Stars, TON, USD), trait rarity, price history, recent sales, market movers and cheapest listings via the public read-only YGift MCP server. | Claude Code / Cursor / OpenAI Codex / ChatGPT | 0 | [GitHub](https://github.com/lightsmite/giftchecker-mcp) |

### Writing

| Name | Type | Description | Compatible tools | Stars | Source |
| --- | --- | --- | --- | --- | --- |
| doc-coauthoring | Single Skill | Document co-authoring Skill. | Claude Code | 210.3k | [GitHub](https://github.com/anthropics/skills/tree/main/skills/doc-coauthoring) |
| internal-comms | Single Skill | Internal communications generation Skill. | Claude Code | 210.3k | [GitHub](https://github.com/anthropics/skills/tree/main/skills/internal-comms) |
| docx | Single Skill | Word document processing Skill. | Claude Code | 210.3k | [GitHub](https://github.com/anthropics/skills/tree/main/skills/docx) |
| pdf | Single Skill | Portable document format processing Skill. | Claude Code | 210.3k | [GitHub](https://github.com/anthropics/skills/tree/main/skills/pdf) |
| pptx | Single Skill | PowerPoint presentation generator Skill. | Claude Code | 210.3k | [GitHub](https://github.com/anthropics/skills/tree/main/skills/pptx) |
| xlsx | Single Skill | Excel spreadsheet processing Skill. | Claude Code | 210.3k | [GitHub](https://github.com/anthropics/skills/tree/main/skills/xlsx) |

### Design

| Name | Type | Description | Compatible tools | Stars | Source |
| --- | --- | --- | --- | --- | --- |
| frontend-design | Single Skill | Frontend UI design Skill. | Claude Code | 210.3k | [GitHub](https://github.com/anthropics/skills/tree/main/skills/frontend-design) |
| brand-guidelines | Single Skill | Brand design guidelines Skill. | Claude Code | 210.3k | [GitHub](https://github.com/anthropics/skills/tree/main/skills/brand-guidelines) |
| canvas-design | Single Skill | Canvas design Skill. | Claude Code | 210.3k | [GitHub](https://github.com/anthropics/skills/tree/main/skills/canvas-design) |
| theme-factory | Single Skill | Theme style factory Skill. | Claude Code | 210.3k | [GitHub](https://github.com/anthropics/skills/tree/main/skills/theme-factory) |
| algorithmic-art | Single Skill | Algorithmic art generation Skill. | Claude Code | 210.3k | [GitHub](https://github.com/anthropics/skills/tree/main/skills/algorithmic-art) |
| slack-gif-creator | Single Skill | Slack GIF creator Skill. | Claude | 210.3k | [GitHub](https://github.com/anthropics/skills/tree/main/skills/slack-gif-creator) |
| heygen-com/hyperframes | Skills Collection | Skills for creating videos from HTML, CSS and GSAP with a coding agent, and migrating Remotion projects. | Claude/Codex/Cursor/Gemini/Copilot/OpenCode | 111.1k | [GitHub](https://github.com/heygen-com/hyperframes/tree/main/skills) |
| magic-ui | Single Skill | Select and install Magic UI components in React and check accessibility. | — | 24.4k | [GitHub](https://github.com/magicuidesign/magicui/tree/main/skills/magic-ui) |
| bklit/bklit-ui | Skills Collection | Skills for installing, composing, theming and styling Bklit UI animated chart components in React and React Native apps, migrating Recharts, shadcn/ui charts and TanStack Charts, and naming chart parts. | Cursor / Claude Code | 2.2k | [GitHub](https://github.com/bklit/bklit-ui/tree/main/skills) |

## Contributing

First-party and community projects follow the same rule: the public GitHub repository hosting the skills must have **at least 512 stars**. Add one row to the same category in both READMEs. See the [contribution guide](CONTRIBUTING.md#english) for the `SKILL.md` links to include in your PR.

## Support

If this project helps you, you can support its maintenance:

<details>
<summary>Show support options</summary>

Sponsorship does not affect listing decisions. All submissions are reviewed using the same contribution criteria.

PayPal: [paypal.me/JackyST0](https://paypal.me/JackyST0)

</details>

## Star History

[![Star History Chart](https://star-history.dera.page/svg?repos=JackyST0/awesome-agent-skills&type=Date)](https://star-history.dera.page/#JackyST0/awesome-agent-skills&Date)
