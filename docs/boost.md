# BOOST: use Cordis well

BOOST is a **practice library**, not a plugin grade. It records practices and
evidence; it does not attach a “Boost level” to a plugin.

FLOW checks the journey, BOOST checks the practice: the two answer different
questions and are not comparable.

The canonical text is
[`33-DSH-BOOST`](https://github.com/PerryLink/dsh-standards/blob/main/33-DSH-BOOST%E5%8A%A0%E9%80%9F%E5%AE%9E%E8%B7%B5.md).

The current host ships vendored `@deepseek-ai/cordis@4.3.0` (DSH `0.4.0-rc.1`; upstream `0.3.0-rc.4` shipped Cordis `4.2.1`). The first-party
[`dsh-doc` practices](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.4/packages/preset/agent-preset/skills/dsh-doc/references/practices.md)
and the generated [Cordis reference](https://github.com/deepseek-ai/deepseek-harness/tree/dsh-v0.3.0-rc.4/docs/cordis-api)
own API and implementation facts. The review questions below turn those facts
into checks an author can run.

## The eight practices

| ID | Practice | Evidence to look for |
|---|---|---|
| LEV-1 | reversible effects | timers, connections, watchers, and subprocesses are in `ctx.effect()` with a label; restart returns to baseline |
| LEV-2 | waiting correctly | required services in `inject`; `ctx.inject()` for waits; `ctx.get()` for optional; no polling |
| LEV-3 | hot configuration | adjustable fields use `volatile()` + `.get()`; a config change does not restart the plugin |
| LEV-4 | event discipline | event name/`@mode` match; waterfall observers call `next()`; serial/bail/parallel for waits; emit for observation |
| LEV-5 | seams and isolation | consumers use seams; no implementation imports; isolate/group only when multiple instances need it; per-agent `agent.ctx` |
| LEV-6 | stable prefix / assembly | tool and prompt declarations are byte-stable; volatile text goes through `systemPrompt.context`; assembly is reused |
| LEV-7 | bounded parallel / long work | independent calls are bounded-parallel; long work uses jobs; cancellation propagates |
| LEV-8 | composition / evidence cards | bundle patches and presets express differences; each practice has a reproducible evidence card |

Host API note for the historical `0.2.2-rc.3` line: a wrapper or test double
assigned to `Session['append']` must keep both the single-event and the array
overload — see [rc3-notes.md](rc3-notes.md).

<a id="cordis-42-review-questions"></a>
## Cordis 4.2 review questions

These are questions to ask while reviewing a plugin, not a ninth LEV. They do
not change the thirteen-field evidence card.

- **Scope and ownership.** Does every registration have one owner, and does
  unloading that owner remove it? `ctx` scope controls registrations and event
  visibility; `ctx.isolate()` controls which service instance a subtree
  resolves. A registration made on `agent.ctx` has two owners: remove it when
  the Agent is disposed and keep its disposer in the plugin’s own effect too.
  A preset service provider and its consumers must share one
  `cordis:group` isolation realm; a service used by Host plugins belongs in the
  Host composition.
- **Least-authority extension point.** Is the plugin using the weakest
  mechanism that delivers the result? `ctx.tools.restrict()` hides tools,
  `ctx.tools.guard()` makes an order-independent denial, the tool pipeline’s
  `pre-execute`/`execute`/`post-execute` points wrap a call, `tools/result`
  observes the final outcome, and `system-prompt/assemble` replaces the whole
  assembly. A prompt sentence that asks the model to ignore a tool is not a
  policy. For a native root, `config.allow` filters declarations and calls.
- **Session truth and projections.** Is model-visible state reconstructable
  from committed session events? Do not append a new event type merely to hold
  plugin state: `Session.append()` cannot set `ignorable`, and unknown events
  can prevent a session from reopening. Derive state in a
  `ctx.sessionProjections` unit with a pure, synchronous `apply`; bump the
  state version when the fold changes. Do not poll `agent/status` or rescan
  the whole log on every request.
- **Extension-point contracts.** Does a waterfall listener call `next()` unless
  it deliberately owns the decision? Does it spread the decision it received
  so fields such as `startsRequestSeries` survive? Use the mode declared by the
  event, not a convenient dispatcher. `emit` isolates listener errors and a
  listener removed before its turn is skipped; do not depend on the old
  snapshot or cancellation behavior.
- **Loader and hot update.** Does a config edit behave as a remount, a
  volatile update, or no change at all? A patch matched by `id` replaces the
  complete config. Keep `!!js` only in configuration or `disabled` fields, and
  make module scope side-effect free so HMR can dispose and re-apply the
  plugin. A timer or watcher that survives reload is a defect, not a
  convenience.
- **Client boundary.** Does the Client use the host’s slots, theme tokens, and
  locale instead of writing DOM outside its component, importing Host
  implementation modules, or serving an iframe? A client bundle is a second
  face of the package; test its build, activation, and disposal in the page,
  not just its manifest.

Official reference:
[practices](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.4/packages/preset/agent-preset/skills/dsh-doc/references/practices.md),
[Loader patch dialect](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.4/packages/preset/agent-preset/skills/dsh-doc/references/composition-reference.md),
and [agent compositions](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.4/packages/preset/agent-preset/skills/dsh-doc/references/compositions.md).

## Evidence, not a badge

<a id="thirteen-fields"></a>
An evidence card is per practice, per plugin, with a baseline and an after
measurement. The audit is strict about the field names, so use exactly these
thirteen:

```json
{
  "LEV-1": {
    "status": "measured",
    "evidenceCard": {
      "subject": "@acme/dsh-hello@0.1.0",
      "host": "dsh 0.2.2-alpha.2 / cordis 4.0.6-alpha.1 / node 24.9.0 / linux-x64",
      "method": "count timers and listeners before and after dispose; 20 runs",
      "scope": "LEV-1 reversible effects — timer and watcher in apply()",
      "command": "node bench/effects.mjs",
      "result": "effects 3 → 0 after dispose; effect count 3 → 3 after restart",
      "negativeControl": "the same bench with the plugin disabled",
      "generatedAt": "2026-11-06",
      "expiresAt": "2027-05-06",
      "recordHash": "sha256:<64 lowercase hex over this card>",
      "claimLevel": "self-assessed",
      "issuer": "author",
      "selfAssessed": true
    }
  }
}
```

| Field | Validator | What to put there |
|---|---|---|
| `subject` | non-empty string | what was measured, `name@version` — not the repo name |
| `host` | non-empty string | DSH / Cordis / Node versions and the platform |
| `method` | non-empty string | how it was measured, including the run count or comparator |
| `scope` | non-empty string | which LEV practice and which part of the plugin |
| `command` | non-empty string | the exact command that produced the result |
| `result` | non-empty string | numbers, `before → after`; no adjectives |
| `negativeControl` | non-empty string | the same measurement with the plugin disabled |
| `generatedAt` | `YYYY-MM-DD` | the day it was run |
| `expiresAt` | `YYYY-MM-DD`, not before `generatedAt` | when the measurement stops being current (180 days is a reasonable cap) |
| `recordHash` | `sha256:` + 64 lowercase hex | sha256 over the card JSON without this field; the validator checks the shape, a reviewer recomputes it |
| `claimLevel` | `self-reported` \| `self-assessed` \| `host-reviewed` \| `independent` \| `reference` | be honest; anything stronger is not self-declared |
| `issuer` | non-empty string | who ran it (`author`, an org, a CI job) |
| `selfAssessed` | boolean | `true` only when the author ran and judged it |

How the audit treats a card:

- Missing or malformed field → the practice is `not-measured`; a `status` word
  alone is not evidence.
- `expiresAt` before `generatedAt` → invalid card, `not-measured`.
- `expiresAt` in the past (compared to today) → `stale`, and the whole BOOST
  result is `stale`; refresh the card.
- A `claimLevel` outside the five values → invalid card.
- All eight practices need a valid card for `measured`; one card is
  `1/8 practices have valid measured evidence cards`, not a pass.
- `status: "failed"` is `failed` whether or not a card exists.
- The card may also sit directly under `evidence` as an object, but
  `evidenceCard` is unambiguous; a string `evidence` is only a note.

If an effect cannot be measured (developer hours, maintenance cost, “fewer
pitfalls”), record it as a WARN or a note. Do not invent a number.

## Current limits

- The measured examples are fixture-level, provider-capture, or synthetic timer
  results, plus one real-provider re-run of LEV-6 (below). None of them is a
  production baseline.
- LEV-3, LEV-6, and LEV-7 have the strongest current evidence; the others have
  loader/context-level fixtures.
- BOOST is not a market gate and must not become a certification.

<a id="lev6-real-provider"></a>
## Real-provider evidence (LEV-6)

On 2026-11-07 the stable-prefix practice was re-run against the real DeepSeek
API (`deepseek-official` / `deepseek-flash`): five sessions per arm, two calls
per session, and the metric is the second call's
`cache_read_input_tokens / prompt_tokens`.

- **stable prefix (boost)**: 2048 / 2257 prompt tokens read from cache —
  **90.7%**, 5/5 sessions.
- **per-call nonce at the head (unboost)**: **0%** (0 / 2273–2276), 5/5.
- **per-call nonce at the tail (tail)**: 2048 / 2274–2276 — **90.0%**, 5/5.

All 15 sessions agreed, and the cache works in 2048-token blocks. The detail is
in [`33-DSH-BOOST` §2.2](https://github.com/PerryLink/dsh-standards/blob/main/33-DSH-BOOST%E5%8A%A0%E9%80%9F%E5%AE%9E%E8%B7%B5.md#lev6-real-provider);
the raw evidence is `00-live/adopter-audit-2026-11-06/impl/evidence-lev6-real/`
with the report `00-live/adopter-audit-2026-11-06/impl/G5-lev6-real.md`
(hub commit `de7e05a`).

Boundary: constructed arms; one package, one model, one host; user prompt only;
no latency measurement and no billing reconciliation. It shows that a stable
prefix does hit the provider cache and that volatile text at the head drops the
hit to zero — it is not a performance or cost claim, and it is not a
BOOST-versus-FLOW comparison.

<a id="security-boundary"></a>
## Security boundary

BOOST measures Cordis practice, not security. A reversible effect or a seam is
good engineering, and it reduces blast radius, but it is not a sandbox: the
plugin still shares the host process, the user, and the network. The static
`DSC-15`–`DSC-22` checks run in a separate `--scope security` (1.6.0+); outside
it they are capped to WARN in the separate `security` block. `DSC-15`/`16`/`17`
can block only under that scope, and `DSC-21` is WARN-only. They never change a
BOOST result and none of them proves a plugin safe. Runtime questions — actual
egress, file reads, prompt corruption — require a sandbox with a network policy
and capture, not an evidence card. Keep the security claim `not-run` instead of
borrowing BOOST evidence for it. See [security.md](security.md#scope).

## Run the audit

```sh
npx -p dsh-standards dsh-levels ./my-plugin \
  --boost-evidence boost.json --format json
```

Without evidence, the result is `not-measured`, not a pass. The card is
validated by
[`40-checker/scripts/level-audit.mjs`](https://github.com/PerryLink/dsh-standards/blob/main/40-checker/scripts/level-audit.mjs);
keep the raw logs next to the card so a reviewer can re-run `command` and
recompute `recordHash`.

## Author checklist

- Every timer/listener/connection has a disposer owned by the plugin.
- Required services are declared; optional services use `ctx.get()`.
- User-tunable fields are volatile, not hard-coded.
- Waterfall listeners either call `next()` or deliberately short-circuit.
- Tool/prompt prefixes are stable; volatile text is outside the prefix.
- Long work is cancellable and does not block a turn.
- Each claimed improvement has a command, environment, and raw artifact.
