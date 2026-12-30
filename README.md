# dsh-plugin-guide

**先问对问题再动手：把 DSH 插件的 ENTRY / FLOW / BOOST 三层问清楚，判定交给真正做检查的工具。**

**简体中文** · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [Français](README-fr.md) · [Русский](README-ru.md) · [Español](README-es.md) · [Português](README-pt.md) · [Deutsch](README-de.md) · [日本語](README-ja.md) · [हिन्दी](README-hi.md) · [安装](#快速上手) · [配置](#配置) · [FAQ](#faq)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-plugin-guide?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-guide) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-plugin-guide/verify.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-guide/actions/workflows/verify.yml) [![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugin-guide)

![dsh-plugin-guide 在 DeepSeek Harness Web UI 中的真实插件详情页截图](docs/assets/dsh-plugin-guide-plugins-card-2026-12-13.png)

*真实截图（2026-12-13，DSH `0.3.0-rc.1`）：Plugins → Installed 详情页，显示 `DSH Plugin Guide` 与组件状态 `1 total · 1 running`。*


### 装完后第一句试试

> 用 `dsh-plugin-guide` 审一下 `./my-plugin`：先给出 ENTRY 结论，再说明 FLOW / BOOST 哪些层是 `not-run` 以及 0.4.1-alpha.1 兼容要点。

## 简介

`dsh-plugin-guide` 是 DeepSeek Harness 插件与扩展质量的社区指南层及按需 Agent 技能：系统梳理 `ENTRY`（识别与启动）、`FLOW`（安装/配置/使用/升级/卸载用户旅程）与 `BOOST`（Cordis 最佳实践）三层问题地图、宿主版本差异与证据纪律，并将实际一致性检查路由至 [`dsh-standards`](https://github.com/PerryLink/dsh-standards)。

## 快速上手

1. 在 DeepSeek Harness 中安装 `dsh-plugin-guide`：

```sh
dsh plugin --profile web add dsh-plugin-guide
```

2. 核对挂载状态：

```sh
# macOS / Linux
dsh --profile web --dump-config | grep -A2 'id: dsh-plugin-guide'
# Windows PowerShell
dsh --profile web --dump-config | Select-String 'id: dsh-plugin-guide' -Context 0,2
```

3. 在对话中按需调用该技能审阅目标插件：

```text
用 dsh-plugin-guide 审一下 ./my-plugin：先给 ENTRY 结论，再说明哪些层是 not-run。
```


### 从 DSH Desktop 市场安装

所有 PerryLink 插件均可在 DSH Desktop 内置市场中浏览：**市场 → 来源 → 添加来源 → 粘贴** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 选中**。安装仍需通过市场的 npm 身份校验与你的确认。

## 核心能力

- **三层质量地图**：区分 `ENTRY`、`FLOW`、`BOOST` 三条独立轨道，明确 `static` ≠ `runtime`、`recognized` ≠ `pass`、`not-run` ≠ `pass`。
- **清晰的生态分工**：本包负责文字指南与检查路由；执行总包在 [`dsh-standards`](https://github.com/PerryLink/dsh-standards)，底层条款在 `dsh-plugin-spec`，新项目脚手架在 [`dsh-plugin-start`](https://github.com/PerryLink/dsh-plugin-start)（旧版 `dsh-primer` 已退役）。
- **按需加载技能**：通过 `index.js` 读取 `SKILL.md` 并以目录型 `resourceBase` 注册 `dsh-plugin-guide` 技能，不占用常驻系统提示词。
- **零构建直出**：无编译步骤，卸载即通过 Cordis effect 彻底撤回注册。

## 工作原理

![dsh-plugin-guide 装配与路由流程图](docs/assets/dsh-plugin-guide-flow-v4-light.svg)

`cordis.patch.yml` 加载 `index.js`，剥离 `SKILL.md` 的 YAML frontmatter 后以 `source: bundled` 注册到 `ctx.skills`；技能正文中的相对文档链接（如 `docs/levels.md`、`docs/release-checklist.md`）按目录型 `resourceBase` 解析，并引导用户运行 `npx dsh-standards` 或 `dsh-levels` 执行真实检查。

## 命令、工具与界面

| 入口 | 类型 | 说明 |
| :--- | :--- | :--- |
| `dsh-plugin-guide` | Agent 技能 | 按需加载的质量地图、宿主版本差异与检查路由技能 |
| `docs/levels.md` | 指南文档 | 一页读懂 ENTRY / FLOW / BOOST 三层分工 |
| `docs/release-checklist.md` | 指南文档 | 插件发布前自查清单 |

## 配置

说明见 [docs/configuration.md](docs/configuration.md)。本包不声明 Schemastery `Config`，也不读取任何 `config.*` 键，仅通过 `cordis.patch.yml` 中的 `id` 与 `name` 行挂载。

## 安全边界、权限与已知限制

- **声明能力**：仅 `fs:read`（读取包内 `SKILL.md` 与 `docs/`）；零网络请求、零外部命令执行。
- **非官方认证或排名**：本包是社区指南与检查路由层，不颁发认证、不打分、不排名；当前 API 签名与细节以 DSH 自带 `dsh-doc` 为准。

## 兼容性

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0`（兼容基线 `dsh-v0.4.0-rc.1`，已对齐 `0.4.1-alpha.1`）· Node `^24.22.3 || >=26.13.1` · 零运行时依赖 · 最近核验 `dsh-v0.4.1-alpha.1`（2026-12-29）
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累计下载量：**46,504**（2026-08-16 至 2026-12-21，[官方 API 核验](https://api.npmjs.org/downloads/point/2026-08-16:2026-12-21/dsh-plugin-guide)；npm 官方口径，含 CI/镜像/爬虫）
<!-- /automd:npm-downloads -->

## 扩展与进阶

- 配合 `dsh-standards` 执行 ENTRY 静态识别或三层审计：

```sh
npx dsh-standards ./my-plugin --scope entry --entry-claim static
npx -p dsh-standards dsh-levels ./my-plugin --format json
```

## FAQ

- **原来的脚手架和 `dsh-plugin-dev` CLI 去哪了？** 新项目脚手架已迁至 [`dsh-plugin-start`](https://github.com/PerryLink/dsh-plugin-start)（旧版 `dsh-primer` 已退役），合规检查在 [`dsh-standards`](https://github.com/PerryLink/dsh-standards)，本包专注指南层。
- **安装后会拖慢日常对话上下文吗？** 不会，技能仅在被触发或点名时按需加载。
- **为什么 `not-run` 不能写成 `pass`？** 证据规则要求每条 `pass` 都带命令、产物、环境与日期；未运行的层必须保持 `not-run`。

## 生态与互操作

`dsh-plugin-guide` 属于 PerryLink DSH 插件家族，与 `dsh-standards`、`dsh-primer`、`dsh-clinic` 协同服务插件作者；全家族 99 款插件目录见 [docs/family.md](docs/family.md)。

## 开发与许可证

```sh
npm test
npm run check
```

许可证：[Apache-2.0](LICENSE)。

<!-- automd:footer -->
© PerryLink · [GitHub](https://github.com/PerryLink/dsh-plugin-guide) · [Gitee](https://gitee.com/perrylink/dsh-plugin-guide) · [npm](https://www.npmjs.com/package/dsh-plugin-guide)
<!-- /automd:footer -->
