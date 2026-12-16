# Host deltas for plugin authors

This is the **version/upgrade axis**, not a fourth grade. The three tracks
(ENTRY, FLOW, BOOST) still answer different questions; this page records what
changed in the host between those tracks and what a plugin must re-verify.
The upstream documentation owns API behavior. Use this page for the short list
of author-facing changes and its links to the exact guide.

> **Current baseline (2026-12-16):** DSH `0.3.0-rc.3` (tag
> `dsh-v0.3.0-rc.3`, commit `181d6850`), Cordis `4.2.1` (vendored), Node
> `^24.22.3 || >=26.13.1`.

<a id="current-host"></a>
## Current host: `0.3.0-rc.3`

- **Cordis 4.2.1 is a version-only bump.** The vendored Cordis source has no
  diff from 4.2.0. Do not expect a new Cordis API because the version moved.
  The [Cordis API reference](https://github.com/deepseek-ai/deepseek-harness/tree/dsh-v0.3.0-rc.3/docs/cordis-api)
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
  [upstream chat-tools guide](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.3/docs/upgrade-guide/v0.3.0-rc.2/chat-tools/guide.md).
- **Computer Use is on by default on macOS and Windows.** A Web/Desktop profile
  that omits `ui-cua.enabled` now loads the native provider, window previews,
  and the CUA tools. Set `ui-cua.config.enabled: false` to keep it off. The
  [upstream guide](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.3/docs/upgrade-guide/v0.3.0-rc.2/cua-default-enabled/guide.md)
  shows the complete patch.
- **The `computer-use` skill is offered by default.** A native provider with a
  skill registry registers the built-in `computer-use` skill by default. In one
  registry layer a project skill still replaces it, while the built-in skill
  replaces same-name custom and user-directory skills; a same-name skill
  registered in an Agent preset’s own layer replaces it for that preset’s
  Agents. Set `offerSkill: false` on the provider row to restore the previous
  behavior. This is a **skill-name collision**, not a skill body edit. See the
  [upstream guide](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.3/docs/upgrade-guide/v0.3.0-rc.2/computer-use-skill/guide.md)
  and the [catalogue-size note](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.3/packages/computer-use/cua/README.md#model-experience)
  before claiming the default is free. The official rule text is large, and
  the catalogue entry is offered to every session when the provider is active.
- **Native tool registry has a name allowlist.** `@deepseek-ai/dsh-tool-registry-native`
  accepts optional `config.allow`; omitted means all visible tools, an empty
  list means none, and unlisted calls fail with `UNKNOWN_TOOL`. It filters both
  declarations and calls. See the
  [package reference](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.3/packages/core/tool-registry-native/README.md).
- **Blocking user questions accept a Host deadline.**
  `ctx.userQuestions.ask({ timeoutMs })` validates a positive millisecond value,
  allows the owner to inspect it with `watchTimeout` or hold it with
  `holdTimeout`, and rejects with `ASK_TIMED_OUT` when the Host deadline expires
  even if the answerer ignores cancellation. Invalid timer values fail with
  `BAD_TIMEOUT`. An absent answerer still fails immediately with `NO_PROVIDER`.
  See the
  [package reference](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.3/packages/interaction/user-questions/README.md).

The first three guides above are stored under an upstream `v0.3.0-rc.2/`
directory while their behavior ships in `0.3.0-rc.3`; the links use the rc.3
tree, where they exist.

### Re-verify on `0.3.0-rc.3`

1. If you ship a profile patch that replaces `preset-chat.config.plugins`,
   compare it with the shipped
   [`chat.patch.yml`](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.3/packages/bundle/web-app/presets/chat.patch.yml)
   and open a new session under Chat. A change to a declaration affects new
   Agents; existing sessions keep their recorded composition.
2. If you ship or expose a skill named `computer-use`, check the winning
   catalog entry on the real host and decide whether to set `offerSkill: false`
   or rename your skill. Do not test only through a same-name local file when
   the provider is active.
3. If you call `ctx.userQuestions`, test the answer path, the timeout path, and
   cancellation. The service now distinguishes `BAD_TIMEOUT`, `NO_PROVIDER`,
   and `ASK_TIMED_OUT`; a UI that only checks one of them is incomplete.
4. If you use the native tool registry, test an allowed and a denied tool.
   `allow` filters `get()` and `getAll()`; a policy that only hides a schema is
   not the same evidence.
5. Re-run the ENTRY check with
   `--host-version 0.3.0-rc.3`, then boot the real profile. A pass on rc.2 does
   not transfer to rc.3: the original host, composition, and runtime context
   are part of the evidence.

## Earlier `0.3.0` deltas

### `0.3.0-rc.2`

- Cordis stayed at `4.2.0`; there was no new Cordis kernel API.
- The Computer Use packages moved out of `packages/experimental/` into the
  built-in area. If you built native output from the old experimental tree,
  remove only confirmed build output and stale empty directories; a fresh
  checkout needs no cleanup. See the
  [upstream cleanup guide](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.3/docs/upgrade-guide/v0.3.0-rc.2/cua-native-cleanup/guide.md).

### `0.3.0-rc.1`

- `@deepseek-ai/dsh-cua-bundle` and its exported patch were retired. Computer
  Use is now the built-in `ui-cua` setting; replace explicit imports of the old
  patch with `@deepseek-ai/dsh-web-app/cua.patch.yml`, or use the Web
  composition. See the
  [upstream guide](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.3/docs/upgrade-guide/v0.3.0-rc.1/cua-bundle-retired/guide.md).

### `0.3.0-alpha.1`

- The `client-ui-rewind` package was removed. Client plugins that imported or
  mounted it need another rewind surface. This is a client-package removal,
  not an agent-preset change. See the
  [upstream guide](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.3/docs/upgrade-guide/v0.3.0-alpha.1/client-ui-rewind-removed/guide.md).

## The `0.2.3` line: the largest plugin-facing debt

The guide’s 0.3.0 baseline inherits these changes. They are not rc.3 changes,
but a package moving from the `0.2.2` line to `0.3.0` must account for them.

- **Declarative Agent config is gone.** `@deepseek-ai/dsh-agent-loop` no longer
  accepts `config.agents` (including `agents: []`) and no longer emits
  `agent-loop/config-start-failed`. Create and resume through
  `ctx.agents.create()` / `.resume()`; replace listeners with handling the
  returned promise. See the
  [declarative-agent-config guide](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.3/docs/upgrade-guide/v0.2.3-alpha.4/declarative-agent-config/guide.md)
  and the
  [agent-creation-registry guide](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.3/docs/upgrade-guide/v0.2.3-alpha.4/agent-creation-registry/guide.md).
- **Agent presets are declaration rows in bundle patches.** A preset is an
  `@deepseek-ai/dsh-agent-preset` row whose `plugins` list is an ordinary
  Cordis entry list. Existing Agents keep their revision; new Agents use the
  current definition. A service provider and its consumers must share one
  `cordis:group` isolation realm; a Host service belongs in the Host
  composition. See [compositions](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.3/packages/preset/agent-preset/skills/dsh-doc/references/compositions.md).
- **Tool executors became root tool registries.** `setExecutor()` is now
  `ctx.tools.setRoot()`, with `ToolRegistry` entries and `ctx.tools.getAll()` /
  `register` / policy behavior. `register(tool, { when })` and the old
  `resolve()` / `executable()` shapes were removed; per-Agent tool sets use an
  `AgentToolRegistry`. See the
  [tool-registry-roots guide](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.3/docs/upgrade-guide/v0.2.3-alpha.2/tool-registry-roots/guide.md).
- **Client packages are dynamic plugins.** The Web shell runs React 19, and
  client packages such as `ui-slots`, `ui-primitives`, and `ui-dockkit` are
  loaded as dynamic plugin rows. Use `<package>/client` for values and type
  augmentations, and test the built browser artifact, not only the manifest.
  See the
  [dynamic-plugin guide](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.3/docs/upgrade-guide/v0.2.3-alpha.2/client-packages-dynamic-plugins/guide.md)
  and the
  [React 19 guide](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.3/docs/upgrade-guide/v0.2.3-alpha.2/react-19-client-runtime/guide.md).
- **Session state and data moved.** `ArraySessionData` takes the `sessionData`
  service that owns it, and registered state moves through `ctx.sessionData`;
  old projection checkpoint APIs were removed. See the
  [session-data binding guide](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.3/docs/upgrade-guide/v0.2.3-alpha.4/session-data-service-binding/guide.md)
  and the
  [session-state guide](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.3/docs/upgrade-guide/v0.2.3-alpha.4/session-state-map/guide.md).
- **The Node floor is `^24.22.3 || >=26.13.1`.** The SDK, source checkout, and
  npm install paths all require it. See the
  [Node guide](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.3/docs/upgrade-guide/v0.2.3-alpha.1/node-24-22-3/guide.md).

## Version-axis rule

A plugin is not “0.3.0-compatible” because its semver range admits 0.3.0.
Record the host tag, Cordis version, platform, and runtime evidence; re-run
the checks on the host you target; and keep unverified claims
`not-run` / `not-measured`. The `0.2.2-rc.3` line notes in
[rc3-notes.md](rc3-notes.md) remain historical.
