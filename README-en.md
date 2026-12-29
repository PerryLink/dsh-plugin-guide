# dsh-plugin-guide

**Ask the right questions first: clarify ENTRY, FLOW, and BOOST for DeepSeek Harness plugins and route actual checks to dedicated tools.**

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · **English** · [Français](README-fr.md) · [Русский](README-ru.md) · [Español](README-es.md) · [Português](README-pt.md) · [Deutsch](README-de.md) · [日本語](README-ja.md) · [हिन्दी](README-hi.md) · [Quick Start](#quick-start) · [Configuration](#configuration) · [FAQ](#faq)

[![License](https://img.shields.io/badge/license-Apache--2.0-3366CC?style=flat-square&labelColor=2B3245)](LICENSE) [![npm](https://img.shields.io/npm/v/dsh-plugin-guide?style=flat-square&labelColor=2B3245&color=CB3837)](https://www.npmjs.com/package/dsh-plugin-guide) [![CI](https://img.shields.io/github/actions/workflow/status/PerryLink/dsh-plugin-guide/verify.yml?branch=main&label=CI&style=flat-square&labelColor=2B3245)](https://github.com/PerryLink/dsh-plugin-guide/actions/workflows/verify.yml) [![Gitee](https://img.shields.io/badge/Gitee-mirror-C71D23?style=flat-square&labelColor=2B3245&logo=gitee)](https://gitee.com/perrylink/dsh-plugin-guide)

![dsh-plugin-guide real plugin detail screenshot in DeepSeek Harness Web UI](docs/assets/dsh-plugin-guide-plugins-card-2026-12-13.png)

*Real screenshot (2026-12-13, DSH `0.3.0-rc.1`): Plugins → Installed detail page showing `DSH Plugin Guide` with `1 total · 1 running`.*

## Overview

`dsh-plugin-guide` is the community guidance layer and on-demand agent skill for DeepSeek Harness plugin quality. It maps `ENTRY` (recognition and boot), `FLOW` (install/configure/use/upgrade/uninstall journeys), and `BOOST` (Cordis best practices), documents host-version deltas and evidence discipline, and routes executable conformance checks to [`dsh-standards`](https://github.com/PerryLink/dsh-standards).

## Quick Start

1. Install `dsh-plugin-guide` into your DeepSeek Harness profile:

```sh
dsh plugin --profile web add dsh-plugin-guide
```

2. Verify the mounted row:

```sh
# macOS / Linux
dsh --profile web --dump-config | grep -A2 'id: dsh-plugin-guide'
# Windows PowerShell
dsh --profile web --dump-config | Select-String 'id: dsh-plugin-guide' -Context 0,2
```

3. Invoke the on-demand skill in a session to review a plugin:

```text
Review ./my-plugin with dsh-plugin-guide: give the ENTRY status first and list which layers remain not-run.
```

## Core Capabilities

- **Three-track quality map**: Keeps `ENTRY`, `FLOW`, and `BOOST` distinct and enforces evidence discipline (`static` ≠ `runtime`, `recognized` ≠ `pass`, `not-run` ≠ `pass`).
- **Clear package boundaries**: Guidance and routing live here; executable checks live in [`dsh-standards`](https://github.com/PerryLink/dsh-standards), spec clauses in `dsh-plugin-spec`, and project scaffolding in [`dsh-plugin-start`](https://github.com/PerryLink/dsh-plugin-start) (legacy `dsh-primer` is deprecated).
- **On-demand bundled skill**: Registers `SKILL.md` with a directory `resourceBase` so it loads only when requested without bloating system prompts.
- **Zero build step**: Ships `index.js`, `SKILL.md`, and `docs/` directly and unregisters cleanly on uninstall.

## How It Works

![dsh-plugin-guide assembly and routing diagram](docs/assets/dsh-plugin-guide-flow-v4-light.svg)

`cordis.patch.yml` mounts `index.js`, which strips YAML frontmatter from `SKILL.md` and registers `dsh-plugin-guide` on `ctx.skills` with a directory `resourceBase` resolving `./docs/...` links and routing verification commands to `dsh-standards`.

## Commands, Tools & UI

| Entry | Kind | Description |
| :--- | :--- | :--- |
| `dsh-plugin-guide` | Agent skill | On-demand quality map, host-version deltas, and check router |
| `docs/levels.md` | Guide doc | One-page ENTRY / FLOW / BOOST overview |
| `docs/release-checklist.md` | Guide doc | Pre-release plugin self-check list |

## Configuration

See [docs/configuration.md](docs/configuration.md). This package declares no Schemastery `Config` and reads no `config.*` keys; only the `cordis.patch.yml` row (`id` / `name`) applies.

## Security Boundaries, Permissions & Known Limitations

- **Declared capability**: `fs:read` only (reads bundled `SKILL.md` and `docs/`); zero network calls, zero subprocess execution.
- **Community guide, not certification**: Does not issue certifications, scores, or rankings; defer to official `dsh-doc` for live host API signatures.

## Compatibility

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `>=24.9.0 <25 || >=26.13.1` · Zero runtime dependencies · Last verified on `dsh-v0.4.0-rc.1` (2026-12-27)
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm total downloads: **46,504** (2026-08-16 to 2026-12-21, [official API](https://api.npmjs.org/downloads/point/2026-08-16:2026-12-21/dsh-plugin-guide); raw npm count incl. CI/mirrors/bots)
<!-- /automd:npm-downloads -->

## Extensions & Advanced Usage

- Pair with `dsh-standards` for executable ENTRY and three-track audits:

```sh
npx dsh-standards ./my-plugin --scope entry --entry-claim static
npx -p dsh-standards dsh-levels ./my-plugin --format json
```

## FAQ

- **Where did the scaffolder and `dsh-plugin-dev` CLI move?** Scaffolding now lives in [`dsh-plugin-start`](https://github.com/PerryLink/dsh-plugin-start) (legacy `dsh-primer` is deprecated) and executable checks live in [`dsh-standards`](https://github.com/PerryLink/dsh-standards); this package focuses on guidance.
- **Does it add tokens to every conversation?** No; the skill loads only when invoked.
- **Why can't `not-run` be reported as `pass`?** Evidence rules require command, artifact, environment, and date for every `pass`.

## Ecosystem & Interoperability

`dsh-plugin-guide` is part of the PerryLink DSH plugin family alongside `dsh-standards`, `dsh-primer`, and `dsh-clinic`. See [docs/family.md](docs/family.md) for the full 99-plugin catalog.

## Development & License

```sh
npm test
npm run check
```

License: [Apache-2.0](LICENSE).

<!-- automd:footer -->
© PerryLink · [GitHub](https://github.com/PerryLink/dsh-plugin-guide) · [Gitee](https://gitee.com/perrylink/dsh-plugin-guide) · [npm](https://www.npmjs.com/package/dsh-plugin-guide)
<!-- /automd:footer -->
