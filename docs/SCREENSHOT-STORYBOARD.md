# dsh-plugin-guide 截图与动图分镜脚本（Screenshot Storyboard）

本文档用于规范 `dsh-plugin-guide` 在 DSH Desktop 市场与多语言 README 中的视觉素材补拍或复拍标准（既有 `docs/assets/` 素材保留不删）。

## 既有素材盘点（保留）

- `docs/assets/dsh-plugin-guide-plugins-card-2026-12-13.png`：DSH Web UI 插件详情页真实截图（`1 total · 1 running`）。
- `docs/assets/dsh-plugin-guide-flow-v4-light.svg`：装配与检查路由流程图。
- `docs/assets/dsh-plugin-guide-demo.gif`：核心交互动图。
- `docs/social-preview.png`：仓库分享卡片图。

## 补拍 / 更新分镜（1440×900，浅色主题，全量脱敏）

| 镜头 | 目标文件（建议） | 画面内容 | 脱敏与验收要点 |
| :--- | :--- | :--- | :--- |
| 镜头 1：市场卡片与已安装状态 | `docs/assets/dsh-plugin-guide-plugins-card-2026-12-13.png`（已就绪） | Plugins → Installed 详情页展示 `DSH Plugin Guide`、`fs:read` 权限与运行状态 | 无本机绝对路径、无个人令牌 |
| 镜头 2：按需技能调用与三层诊断 | `docs/assets/dsh-plugin-guide-review-session.png` | 对话中输入示例提问，展示 `ENTRY` 结论、`FLOW`/`BOOST` 的 `not-run` 证据纪律及 `npx dsh-standards` 路由建议 | 示例路径统一使用 `./my-plugin`，无真实仓库私密信息 |
| 镜头 3：路由与分工总览图 | `docs/assets/dsh-plugin-guide-flow-v4-light.svg`（已就绪） | `cordis.patch.yml` → `index.js` → `ctx.skills` → `dsh-standards` / `dsh-plugin-spec` / `dsh-plugin-start` | 文字清晰、浅色底高对比 |
