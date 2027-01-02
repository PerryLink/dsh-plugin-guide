# DSH 插件指南（dsh-plugin-guide）

先问对问题再动手：把 DeepSeek Harness 插件的 `ENTRY` / `FLOW` / `BOOST` 三层质量地图问清楚，把实际一致性判定交给专用检查工具。

## 解决什么问题

- **分清三层质量轨道**：明确 `ENTRY`（识别与启动）、`FLOW`（安装/配置/使用/升级/卸载旅程）与 `BOOST`（Cordis 最佳实践），坚持 `static` ≠ `runtime`、`recognized` ≠ `pass`、`not-run` ≠ `pass`。
- **按需加载、零常驻开销**：以 `source: bundled` 注册 `dsh-plugin-guide` 技能，仅在被触发或点名时读取 `SKILL.md` 与 `docs/`，不拖慢日常对话上下文。
- **清晰路由到执行工具**：专注指南层与宿主版本差异，将实际一致性检查路由到 `dsh-standards` / `dsh-levels`，条款定义指向 `dsh-plugin-spec`，新项目脚手架指向 `dsh-plugin-start`。

## 快速体验

```sh
dsh plugin --profile web add dsh-plugin-guide
```

安装后直接在对话中试一句：

> 用 `dsh-plugin-guide` 审一下 `./my-plugin`：先给出 ENTRY 结论，再说明 FLOW / BOOST 哪些层是 `not-run` 以及 `0.4.1-alpha.1` 兼容要点。

## 权限与兼容性

- **声明能力**：仅 `fs:read`（读取包内 `SKILL.md` 与 `docs/`）；零网络请求、零外部命令执行。
- **定位说明**：社区指南与检查路由层，不颁发官方认证、不打分、不排名。
- **兼容性**：DSH `>=0.4.0-rc.1 <0.5.0-0`（已对齐 `0.4.1-alpha.1`）· Node `^24.22.3 || >=26.13.1` · 零运行时依赖 · Apache-2.0。
