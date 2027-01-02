---
name: dsh-plugin-guide
description: Use when designing, reviewing, improving, or upgrading a DeepSeek Harness (DSH) plugin, extension form, preset, or multi-plugin composition and you need the ENTRY / FLOW / BOOST quality layers, host-version deltas, check routing, or evidence rules. Routes conformance checks to dsh-standards, the legacy build workflow to dsh-primer, and current API signatures to the first-party dsh-doc skill.
---

# DSH Plugin Guide

This skill is a **guide**, not a judge. It explains the three DSH layers and
routes work to the tool that owns the verdict.

## Read first

Read `docs/levels.md` before answering a “which level / is this good?” question.
Before a plugin is published, walk `docs/release-checklist.md`.
It defines the three layers and the difference between a check and advice.
The current host baseline is DSH `0.4.0-rc.1` (2026-12-29, commit `a27af8b`) / vendored `@deepseek-ai/cordis@4.3.0`;
read `docs/host-delta.md` for the plugin-facing changes and silent failure modes,
`dsh-standards/spec/version-lessons.json` or `dsh-primer/guide/version-lessons.md` for the full 0.0.1→0.4.0-rc.1 era lessons,
and `docs/forms.md` / `docs/composition.md` for extension forms and suite quality.
The historical `0.2.2-rc.3`-line notes (bundle updates, `Session.append`
overloads, window regions) are in `docs/rc3-notes.md`.

For current API signatures and implementation details, use the first-party
`dsh-doc` skill when the installation provides it, or the installed DSH
documentation. This guide owns quality questions, evidence, and cross-version
deltas; it does not replace API documentation.
A machine-readable topic map is in `docs/routes.json`; use it when you need to
choose between pages.
Reference pages generated with the plugin (`docs/configuration.md`, `docs/family.md`, `docs/MARKET-zh.md`, `docs/MARKET-en.md`, `docs/SCREENSHOT-STORYBOARD.md`) are indexed in the same map.

## The three layers

1. **ENTRY — can it be recognized, installed, and started?**
   - Checkable compatibility gate.
   - Use `dsh-standards`; do not infer a pass from the manifest alone.
   - `recognized` is not the same as `runtime`; `static` is not a pass.

2. **FLOW — can a user install, configure, use, upgrade, and remove it without
   fighting it?**
   - J1–J8 user journeys.
   - Runtime evidence is required for a runtime claim; `not-run` is not a pass.
   - The flow harness is still a draft; report its limits honestly.

3. **BOOST — does it use Cordis well?**
   - LEV-1–8 practices: effects, inject/get, volatile config, event modes,
     seams, stable prompt prefixes, bounded parallel/jobs, composition.
   - The current kernel review questions add scope/ownership, least-authority
     extension points, session truth, loader/HMR, and client boundaries.
   - This is a **practice library**, not a grade. It has evidence cards, not a
     plugin-level pass/fail.
   - Never turn BOOST into a certification or a score.

Host-version deltas, extension forms, and composition are cross-cutting
coverage areas, not a fourth layer or a new grade. Do not invent an “UPGRADE
level” or a “SUITE score”.

## Route the work

- **Upgrade or compare a host version:** read `docs/host-delta.md`, then re-run
  the real host. A pass on another host version does not transfer.
- **Choose or review an extension form:** read `docs/forms.md` — host plugin,
  patch-only bundle, skill, Agent preset, client UI, MCP, or LLM adapter.
- **Review a composition:** read `docs/composition.md` for patch replacement,
  preset revisions, service realms, compatibility, and coexistence evidence.
- **Run a check:** `npx dsh-standards <plugin-dir> --scope entry --entry-claim static`
  for recognition; add a host/runtime when claiming runtime.
- **Three-layer self-check:** `npx -p dsh-standards dsh-levels <plugin-dir> --format json`.
- **Build or scaffold a plugin:** use the `dsh-primer` skill/CLI. The old
  `dsh-plugin-dev` command belongs to `dsh-primer`, not to this guide.
- **Read the rules:** `dsh-plugin-spec`; **read the guide:** this package;
  **run the checks:** `dsh-standards`.

## Evidence rules

- `static` ≠ `runtime`; `recognized` ≠ `pass`; `not-run` ≠ `pass`.
- A PASS needs a command, artifact, environment, and date.
- BOOST evidence is per practice, not per plugin.
- If evidence is missing, write `not-run`, `not-measured`, or `incomplete`.
- Do not say “official”, “certified”, “secure”, “recommended”, or “ranked”.

## Boundary

This project is non-official and has no certification, accreditation, security
audit, or market gate. It does not score or rank plugins. When in doubt, link to
the source document and state what was not run.

For plugin security — capabilities, credentials, egress, install scripts, and
supply chain — read `docs/security.md`. The security scope is static and shipped
in `dsh-standards` 1.6.0+; `DSC-15`/`DSC-16`/`DSC-17` can block only under
`--scope security`, `DSC-21` is WARN-only, and runtime security needs a sandbox,
not a checker.
