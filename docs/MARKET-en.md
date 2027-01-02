# DSH Plugin Guide (`dsh-plugin-guide`)

Ask the right questions first: clarify `ENTRY`, `FLOW`, and `BOOST` quality tracks for DeepSeek Harness plugins and route actual conformance checks to dedicated tools.

## What It Solves

- **Three Clear Quality Tracks**: Separates `ENTRY` (recognition & startup), `FLOW` (install/configure/use/upgrade/remove journeys), and `BOOST` (Cordis best practices), enforcing `static` ≠ `runtime`, `recognized` ≠ `pass`, and `not-run` ≠ `pass`.
- **On-Demand, Zero Always-On Overhead**: Registers `dsh-plugin-guide` as a bundled skill loaded only when invoked, keeping everyday conversation context lean.
- **Clean Ecosystem Routing**: Focuses on guidance and host-version deltas while routing actual checks to `dsh-standards` / `dsh-levels`, spec clauses to `dsh-plugin-spec`, and new scaffolding to `dsh-plugin-start`.

## Quick Start

```sh
dsh plugin --profile web add dsh-plugin-guide
```

Try asking right after installation:

> Review `./my-plugin` with `dsh-plugin-guide`: give the ENTRY verdict first, then list which FLOW / BOOST layers remain `not-run` and key `0.4.1-alpha.1` compatibility points.

## Permissions & Compatibility

- **Declared Capability**: `fs:read` only (reads bundled `SKILL.md` and `docs/`); zero network calls, zero external command execution.
- **Scope**: Community guide and routing layer — not official certification, scoring, or ranking.
- **Compatibility**: DSH `>=0.4.0-rc.1 <0.5.0-0` (aligned with `0.4.1-alpha.1`) · Node `^24.22.3 || >=26.13.1` · Zero runtime dependencies · Apache-2.0.
