# dsh-plugin-guide 配置参考

`dsh-plugin-guide` 不声明 Schemastery `Config`，插件不读取任何 `config.*` 键；仅通过 `cordis.patch.yml` 挂载按需加载的 `dsh-plugin-guide` Agent 技能。

| 字段 | 默认值 | 说明 |
| :--- | :--- | :--- |
| `id` | `dsh-plugin-guide` | Profile patch 行标识，可用于后续层整行覆盖 |
| `name` | `dsh-plugin-guide` | Cordis loader 加载的包名（入口为 `index.js`） |
