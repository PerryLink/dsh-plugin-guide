# Host deltas for plugin authors

This is the **version/upgrade axis**, not a fourth grade. The three tracks
(ENTRY, FLOW, BOOST) still answer different questions; this page records what
changed in the host between those tracks and what a plugin must re-verify.
The upstream documentation owns API behavior. Use this page for the short list
of author-facing changes and its links to the exact guide.

> **Current baseline (2026-12-26):** DSH `0.4.0-rc.1` (tag
> `dsh-v0.4.0-rc.1`, commit `a27af8b`), Cordis `4.2.1` (vendored), Node
> `^24.22.3 || >=26.13.1`.

<a id="current-host"></a>
## Current host: `0.4.0-rc.1`

- **Published `2026-12-26T16:14:27Z` as `dsh-v0.4.0-rc.1` (`a27af8b`).** See the
  [release notes](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.4.0-rc.1),
  [diff from `0.3.0-rc.5`](https://github.com/deepseek-ai/deepseek-harness/compare/dsh-v0.3.0-rc.5...dsh-v0.4.0-rc.1),
  and [upgrade guide index](https://github.com/deepseek-ai/deepseek-harness/tree/master/docs/upgrade-guide).
- **`MessageSourceMap` moved to `@deepseek-ai/dsh-llm/types`.** Plugins that
  augment `MessageSourceMap` should declare dual module augmentation on both
  `@deepseek-ai/dsh-llm` and `@deepseek-ai/dsh-llm/types` so TypeScript builds
  stay compatible across `0.3.x` and `0.4.0-rc.1`.
- **`AgentLoop.create` replaced by `ctx.agents.create`.** Callers creating or
  resuming agents programmatically must use `ctx.agents.create()` / `.resume()`.
- **Cordis 4.x Fiber lifecycle & reactive service binding.** Use
  `ctx.fiber?.signal` (and `AbortSignal.any(...)` fusion for tool/IO calls),
  named `ctx.effect(fn, label)` disposers, `ctx.inject(['service'], ...)` for
  optional late-mounted services, and `isConcurrencySafe` on read-only tools.
- **`sessionSearch` and `tools/pre-execute` waterfall contracts.** Read-only
  search and pre-execution hooks can integrate with the `0.4.0-rc.1` session
  search service and waterfall contracts cleanly.

<a id="re-verify"></a>
### Re-verify on `0.4.0-rc.1`

1. Re-run the ENTRY check with `--host-version 0.4.0-rc.1` and confirm
   `engines.dsh` admits `0.4.0-rc.1` (for example `>=0.3.0-rc.4 <0.5.0-0`),
   then boot the real profile.
2. If you augment `MessageSourceMap`, verify TypeScript compilation against
   `@deepseek-ai/dsh-llm/types` as well as `@deepseek-ai/dsh-llm`.
3. If your plugin registers optional-service bridges or long-running tools,
   verify unload safety (`ctx.fiber?.signal?.aborted`) and late-mount service
   injection (`ctx.inject`).

## Earlier `0.3.0` deltas

### `0.3.0-rc.4`

- **There is no new upgrade guide in 0.3.0-rc.4.** The rc.3 → rc.4 delta is the
  release bump plus `8cf7820f06 fix(bash): backport optional runtime descriptions`,
  `to DSH 0.3.0`. No plugin API was removed, renamed, or made mandatory, and no
  new guide directory was added upstream.
- **`bash` accepts an omitted `description` at execution and presentation time.**
  The model-facing tool schema still lists `description` as required (the
  `bash` tool returns `parameters.required = ['description', 'command']`), and
  `tool-pwsh` still requires it. Execution now accepts a call that omits
  `description` or orders its arguments differently; only a blank supplied
  description is rejected. `presentCall`/terminal cards omit the description
  when absent, and the client shell-card model treats an omitted description
  as a one-shot `bash` call only when its recorded `cwd` identifies it. Code
  that reads, renders, or synthesizes `bash` arguments must not assume
  `description` is present.
- **Cordis stays at 4.2.1 with no new API.** rc.3 already moved the vendored
  Cordis from 4.2.0 to 4.2.1 as a version-only bump; rc.4 does not change it.
  The [Cordis API reference](https://github.com/deepseek-ai/deepseek-harness/tree/dsh-v0.3.0-rc.4/docs/cordis-api)
  and the [kernel review questions](boost.md#cordis-42-review-questions) remain
  the places to check signatures and semantics.

<a id="re-verify"></a>
### Re-verify on `0.3.0-rc.4`

1. If you parse, render, or synthesize `bash` calls, exercise both shapes: a
   call with `description`, and one without it. Confirm the model schema still
   lists `description` as required while execution and the running/completed
   card accept its absence. `pwsh` is unchanged.
2. Re-run the ENTRY check with `--host-version 0.3.0-rc.4`, then boot the real
   profile. A pass on rc.3 does not transfer to rc.4: the host tag, recorded
   composition, and runtime context are part of the evidence.
3. If you ship a profile patch that replaces `preset-chat.config.plugins`,
   compare it with the shipped
   [`chat.patch.yml`](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.4/packages/bundle/web-app/presets/chat.patch.yml)
   and open a new session under Chat. A change to a declaration affects new
   Agents; existing sessions keep their recorded composition.
4. If you ship or expose a skill named `computer-use`, check the winning
   catalog entry on the real host and decide whether to set `offerSkill: false`
   or rename your skill. Do not test only through a same-name local file when
   the provider is active.
5. If you call `ctx.userQuestions`, test the answer path, the timeout path, and
   cancellation. The service distinguishes `BAD_TIMEOUT`, `NO_PROVIDER`, and
   `ASK_TIMED_OUT`; a UI that only checks one of them is incomplete.
6. If you use the native tool registry, test an allowed and a denied tool.
   `allow` filters `get()` and `getAll()`; a policy that only hides a schema is
   not the same evidence.

## Earlier `0.3.0` deltas

### `0.3.0-rc.3`

- **Cordis 4.2.1 is a version-only bump.** The vendored Cordis source has no
  diff from 4.2.0. Do not expect a new Cordis API because the version moved.
  The [Cordis API reference](https://github.com/deepseek-ai/deepseek-harness/tree/dsh-v0.3.0-rc.4/docs/cordis-api)
  and the [kernel review questions](boost.md#cordis-42-review-questions) remain
  the places to check signatures and semantics.
- **Chat preset now exposes only Web tools.** On Web, Desktop, and the
  `sdk-preset` profile, the built-in `chat` preset offers only `web_search` and
  `web_fetch` when they are available. Calls to other tool names fail with
  `UNKNOWN_TOOL`. Chat also omits the routine working-directory context line.
  If you patch `preset-chat.config.plugins`, your replacement keeps its own
  list; to match the shipped behavior, keep the optional working-directory
  context row and the native registry with
  `allow: [web_search, web_fetch]`. See the
  [upstream chat-tools guide](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.4/docs/upgrade-guide/v0.3.0-rc.2/chat-tools/guide.md).
- **Computer Use is on by default on macOS and Windows.** A Web/Desktop profile
  that omits `ui-cua.enabled` now loads the native provider, window previews,
  and the CUA tools. Set `config.enabled: false` on the `ui-cua` row to keep it
  off. The
  [upstream guide](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.4/docs/upgrade-guide/v0.3.0-rc.2/cua-default-enabled/guide.md)
  shows the complete patch.
- **The `computer-use` skill is offered by default.** A native provider with a
  skill registry registers the built-in `computer-use` skill by default. In one
  registry layer a project skill still replaces it, while the built-in skill
  replaces same-name custom and user-directory skills; a same-name skill
  registered in an Agent preset’s own layer replaces it for that preset’s
  Agents. Set `offerSkill: false` on the provider row to restore the previous
  behavior. This is a **skill-name collision**, not a skill body edit. See the
  [upstream guide](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.4/docs/upgrade-guide/v0.3.0-rc.2/computer-use-skill/guide.md)
  and the [catalogue-size note](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.4/packages/computer-use/cua/README.md#model-experience)
  before claiming the default is free. The official rule text is large, and
  the catalogue entry is offered to every session when the provider is active.
- **Native tool registry has a name allowlist.** `@deepseek-ai/dsh-tool-registry-native`
  accepts optional `config.allow`; omitted means all visible tools, an empty
  list means none, and unlisted calls fail with `UNKNOWN_TOOL`. It filters both
  declarations and calls. See the
  [package reference](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.4/packages/core/tool-registry-native/README.md).
- **Blocking user questions accept a Host deadline.**
  `ctx.userQuestions.ask({ timeoutMs })` validates a positive millisecond value,
  allows the owner to inspect it with `watchTimeout` or hold it with
  `holdTimeout`, and rejects with `ASK_TIMED_OUT` when the Host deadline expires
  even if the answerer ignores cancellation. Invalid timer values fail with
  `BAD_TIMEOUT`. An absent answerer still fails immediately with `NO_PROVIDER`.
  See the
  [package reference](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.4/packages/interaction/user-questions/README.md).
- **CUA approvals can expire, and a first-use notice is not an approval.** When
  the `ui-cua` client is mounted, CUA application and system-input approvals and
  the one-time `cua-first-use` notice use `approvalTimeoutMs` (default `30000`;
  `false` disables expiry). A timed-out approval rejects with `ASK_TIMED_OUT`
  and grants nothing. The `cua-first-use` question carries no `intent`, so
  observers that classify approvals by `intent.kind === 'approval'` should not
  record it as a decision. Profiles without `ui-cua` (for example `cua-mcp`)
  still wait indefinitely.
- **Client slots and services moved around Computer Use.** `plugins.item.control`
  (keyed; occupied by `ui-cua`) and `app-cast.overlay` are new; the new
  `ctx.appCastOverlays` service hosts overlay sources; `plugins.item` gains
  `cua` `ComputerUseSettings` (`ui-cua`); and `plugins.bundle.activation` /
  `plugins.bundle.config` no longer claim the retired key
  `@deepseek-ai/dsh-cua-bundle`. Existing `plugins.item` and `plugins.row.config`
  registrations are unaffected unless they reuse the `ui-cua` id/key.

The first three guides above are stored under an upstream `v0.3.0-rc.2/`
directory while their behavior ships in `0.3.0-rc.3`; the links use the rc.4
tree, where they exist.

### `0.3.0-rc.2`

- Cordis stayed at `4.2.0`; there was no new Cordis kernel API.
- The Computer Use packages moved out of `packages/experimental/` into the
  built-in area. If you built native output from the old experimental tree,
  remove only confirmed build output and stale empty directories; a fresh
  checkout needs no cleanup. See the
  [upstream cleanup guide](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.4/docs/upgrade-guide/v0.3.0-rc.2/cua-native-cleanup/guide.md).

### `0.3.0-rc.1`

- `@deepseek-ai/dsh-cua-bundle` and its exported patch were retired. Computer
  Use is now the built-in `ui-cua` setting; replace explicit imports of the old
  patch with `@deepseek-ai/dsh-web-app/cua.patch.yml`, or use the Web
  composition. See the
  [upstream guide](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.4/docs/upgrade-guide/v0.3.0-rc.1/cua-bundle-retired/guide.md).

### `0.3.0-alpha.1`

- The `client-ui-rewind` package was removed. Client plugins that imported or
  mounted it need another rewind surface. This is a client-package removal,
  not an agent-preset change. See the
  [upstream guide](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.4/docs/upgrade-guide/v0.3.0-alpha.1/client-ui-rewind-removed/guide.md).

## The `0.2.3` line: the largest plugin-facing debt

The guide’s 0.3.0 baseline inherits these changes. They are not rc.4 changes,
but a package moving from the `0.2.2` line to `0.3.0` must account for them.

- **Declarative Agent config is ignored, not rejected.** `@deepseek-ai/dsh-agent-loop`
  ignores `config.agents` at startup: an empty or falsy value is silent, and any
  other truthy value logs one warning per load. It no longer emits
  `agent-loop/config-start-failed`, and the options have no effect. Create and
  resume through `ctx.agents.create()` / `.resume()`; replace listeners with
  handling the returned promise. See the
  [declarative-agent-config guide](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.4/docs/upgrade-guide/v0.2.3-alpha.4/declarative-agent-config/guide.md)
  and the
  [agent-creation-registry guide](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.4/docs/upgrade-guide/v0.2.3-alpha.4/agent-creation-registry/guide.md).
- **Agent presets are declaration rows in bundle patches.** A preset is an
  `@deepseek-ai/dsh-agent-preset` row whose `plugins` list is an ordinary
  Cordis entry list. Existing Agents keep their revision; new Agents use the
  current definition. A service provider and its consumers must share one
  `cordis:group` isolation realm; a Host service belongs in the Host
  composition. See [compositions](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.4/packages/preset/agent-preset/skills/dsh-doc/references/compositions.md).
- **Tool executors became root tool registries.** `setExecutor()` is now
  `ctx.tools.setRoot()`, with `ToolRegistry` entries and `ctx.tools.getAll()` /
  `register` / policy behavior. `register(tool, { when })` and the old
  `resolve()` / `executable()` shapes were removed; per-Agent tool sets use an
  `AgentToolRegistry`. See the
  [tool-registry-roots guide](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.4/docs/upgrade-guide/v0.2.3-alpha.2/tool-registry-roots/guide.md).
- **Client packages are dynamic plugins.** The Web shell runs React 19, and
  client packages such as `ui-slots`, `ui-primitives`, and `ui-dockkit` are
  loaded as dynamic plugin rows. Use `<package>/client` for values and type
  augmentations, and test the built browser artifact, not only the manifest.
  See the
  [dynamic-plugin guide](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.4/docs/upgrade-guide/v0.2.3-alpha.2/client-packages-dynamic-plugins/guide.md)
  and the
  [React 19 guide](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.4/docs/upgrade-guide/v0.2.3-alpha.2/react-19-client-runtime/guide.md).
- **Session state and data moved.** `ArraySessionData` takes the `sessionData`
  service that owns it, and registered state moves through `ctx.sessionData`;
  old projection checkpoint APIs were removed. See the
  [session-data binding guide](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.4/docs/upgrade-guide/v0.2.3-alpha.4/session-data-service-binding/guide.md)
  and the
  [session-state guide](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.4/docs/upgrade-guide/v0.2.3-alpha.4/session-state-map/guide.md).
- **The Node floor is `^24.22.3 || >=26.13.1`.** The SDK, source checkout, and
  npm install paths all require it. See the
  [Node guide](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.4/docs/upgrade-guide/v0.2.3-alpha.1/node-24-22-3/guide.md).

## Version-axis rule

A plugin is not “0.3.0-compatible” because its semver range admits 0.3.0.
Record the host tag, Cordis version, platform, and runtime evidence; re-run
the checks on the host you target; and keep unverified claims
`not-run` / `not-measured`. The `0.2.2-rc.3` line notes in
[rc3-notes.md](rc3-notes.md) remain historical.
