# dsh-plugin-guide

**先問對問題再動手：把 DSH 外掛的 ENTRY / FLOW / BOOST 三層問清楚，判定交給真正做檢查的工具。**

[简体中文](README.md) · **繁體中文** · [English](README-en.md) · [Français](README-fr.md) · [Русский](README-ru.md) · [Español](README-es.md) · [Português](README-pt.md) · [Deutsch](README-de.md) · [日本語](README-ja.md) · [हिन्दी](README-hi.md) · [安裝](#快速上手) · [設定](#設定) · [FAQ](#faq)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-plugin-guide?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-guide) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-plugin-guide/verify.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-guide/actions/workflows/verify.yml) [![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugin-guide)

![dsh-plugin-guide 在 DeepSeek Harness Web UI 中的真實外掛詳情頁截圖](docs/assets/dsh-plugin-guide-plugins-card-2026-12-13.png)

*真實截圖（2026-12-13，DSH `0.3.0-rc.1`）：Plugins → Installed 詳情頁，顯示 `DSH Plugin Guide` 與元件狀態 `1 total · 1 running`。*


### 裝完後第一句試試

> 使用 dsh-plugin-guide 對目前工作區執行一次快速檢查並輸出結構化摘要。

## 簡介

`dsh-plugin-guide` 是 DeepSeek Harness 外掛與擴充品質的社群指南層及按需 Agent 技能：系統梳理 `ENTRY`（識別與啟動）、`FLOW`（安裝/設定/使用/升級/解除安裝使用者旅程）與 `BOOST`（Cordis 最佳實踐）三層問題地圖、宿主版本差異與證據紀律，並將實際一致性檢查路由至 [`dsh-standards`](https://github.com/PerryLink/dsh-standards)。

## 快速上手

1. 在 DeepSeek Harness 中安裝 `dsh-plugin-guide`：

```sh
dsh plugin --profile web add dsh-plugin-guide
```

2. 核對掛載狀態：

```sh
# macOS / Linux
dsh --profile web --dump-config | grep -A2 'id: dsh-plugin-guide'
# Windows PowerShell
dsh --profile web --dump-config | Select-String 'id: dsh-plugin-guide' -Context 0,2
```

3. 在對話中按需呼叫該技能審閱目標外掛：

```text
用 dsh-plugin-guide 審一下 ./my-plugin：先給 ENTRY 結論，再說明哪些層是 not-run。
```


### 從 DSH Desktop 市場安裝

所有 PerryLink 外掛均可在 DSH Desktop 內建市場中瀏覽：**市場 → 來源 → 新增來源 → 貼上** `https://perrylink-dsh-catalog.perrylink.workers.dev/catalog-source.json` **→ 選取**。安裝仍須通過市場的 npm 身分校驗與你的確認。

## 核心能力

- **三層品質地圖**：區分 `ENTRY`、`FLOW`、`BOOST` 三條獨立軌道，明確 `static` ≠ `runtime`、`recognized` ≠ `pass`、`not-run` ≠ `pass`。
- **清晰的生態分工**：本套件負責文字指南與檢查路由；執行總包在 [`dsh-standards`](https://github.com/PerryLink/dsh-standards)，底層條款在 `dsh-plugin-spec`，新專案鷹架在 [`dsh-plugin-start`](https://github.com/PerryLink/dsh-plugin-start)（舊版 `dsh-primer` 已退役）。
- **按需載入技能**：透過 `index.js` 讀取 `SKILL.md` 並以目錄型 `resourceBase` 註冊 `dsh-plugin-guide` 技能，不佔用常駐系統提示詞。
- **零建置直出**：無編譯步驟，解除安裝即透過 Cordis effect 徹底撤回註冊。

## 工作原理

![dsh-plugin-guide 裝配與路由流程圖](docs/assets/dsh-plugin-guide-flow-v4-light.svg)

`cordis.patch.yml` 載入 `index.js`，剝離 `SKILL.md` 的 YAML frontmatter 後以 `source: bundled` 註冊到 `ctx.skills`；技能正文中的相對文件連結（如 `docs/levels.md`、`docs/release-checklist.md`）按目錄型 `resourceBase` 解析，並引導使用者執行 `npx dsh-standards` 或 `dsh-levels` 執行真實檢查。

## 命令、工具與介面

| 入口 | 類型 | 說明 |
| :--- | :--- | :--- |
| `dsh-plugin-guide` | Agent 技能 | 按需載入的品質地圖、宿主版本差異與檢查路由技能 |
| `docs/levels.md` | 指南文件 | 一頁讀懂 ENTRY / FLOW / BOOST 三層分工 |
| `docs/release-checklist.md` | 指南文件 | 外掛發布前自查清單 |

## 設定

說明見 [docs/configuration.md](docs/configuration.md)。本套件不宣告 Schemastery `Config`，也不讀取任何 `config.*` 鍵，僅透過 `cordis.patch.yml` 中的 `id` 與 `name` 行掛載。

## 安全邊界、權限與已知限制

- **宣告能力**：僅 `fs:read`（讀取套件內 `SKILL.md` 與 `docs/`）；零網路請求、零外部命令執行。
- **非官方認證或排名**：本套件是社群指南與檢查路由層，不頒發認證、不評分、不排名；當前 API 簽章與細節以 DSH 自帶 `dsh-doc` 為準。

## 相容性

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · 零執行期相依 · 最近核驗 `dsh-v0.4.0-rc.1`（2026-12-27）
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm 累計下載量：**46,504**（2026-08-16 至 2026-12-21，[官方 API 核驗](https://api.npmjs.org/downloads/point/2026-08-16:2026-12-21/dsh-plugin-guide)；npm 官方口徑，含 CI/鏡像/爬蟲）
<!-- /automd:npm-downloads -->

## 擴充與進階

- 搭配 `dsh-standards` 執行 ENTRY 靜態識別或三層稽核：

```sh
npx dsh-standards ./my-plugin --scope entry --entry-claim static
npx -p dsh-standards dsh-levels ./my-plugin --format json
```

## FAQ

- **原本的鷹架和 `dsh-plugin-dev` CLI 去哪了？** 新專案鷹架已遷至 [`dsh-plugin-start`](https://github.com/PerryLink/dsh-plugin-start)（舊版 `dsh-primer` 已退役），合規檢查在 [`dsh-standards`](https://github.com/PerryLink/dsh-standards)，本套件專注於指南層。
- **安裝後會拖慢日常對話上下文嗎？** 不會，技能僅在被觸發或點名時按需載入。
- **為什麼 `not-run` 不能寫成 `pass`？** 證據規則要求每條 `pass` 都帶命令、產物、環境與日期；未執行的層必須保持 `not-run`。

## 生態與互操作

`dsh-plugin-guide` 屬於 PerryLink DSH 外掛家族，與 `dsh-standards`、`dsh-primer`、`dsh-clinic` 協同服務外掛作者；全家族 99 款外掛目錄見 [docs/family.md](docs/family.md)。

## 開發與授權

```sh
npm test
npm run check
```

授權：[Apache-2.0](LICENSE)。

<!-- automd:footer -->
© PerryLink · [GitHub](https://github.com/PerryLink/dsh-plugin-guide) · [Gitee](https://gitee.com/perrylink/dsh-plugin-guide) · [npm](https://www.npmjs.com/package/dsh-plugin-guide)
<!-- /automd:footer -->
