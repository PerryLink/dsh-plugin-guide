# Composition and coexistence

Composition is a property of a **profile and a session**, not a fourth level.
The ENTRY / FLOW / BOOST tracks still apply, but a package that works alone can
fail after it is stacked with a shipped preset, another bundle, or a user
override. This page records the composition questions worth testing.

## The moving parts

- A profile is an ordered stack of bundle patches, the profile’s own patch
  file, and optional overlays. A patch matching a row `id` **replaces the
  complete config**; it does not merge keys.
- A bundle supplies rows and code. A bundle’s row loads the package its bundle
  declares under `dependencies` or `optionalDependencies`; for such a row, a
  copy installed at the top of the profile no longer silently replaces it. To
  take over a shipped row, disable it and insert a row that names the package
  or file you control.
- An agent preset is a declaration row whose child `plugins` list composes an
  Agent. Its revision is eagerly validated, existing Agents keep their
  revision, and new Agents use the current definition.
- Scope controls which registrations and events an Agent sees; `isolate`
  controls which service instance it resolves. A preset service provider and
  its consumers must share the relevant `cordis:group` isolation realm, while
  a service shared by Host plugins belongs in the Host composition.
- Skill names compete within a registry layer. Project skill outranks a
  built-in in the same layer; built-in outranks custom/user entries; a preset’s
  own layer can override it for that preset’s Agents.

## Failure modes to test

| Failure | What it looks like | Proof you need |
|---|---|---|
| Partial-config replacement | A preset works, but the user override drops a row the shipped preset added | Diff the patch against the shipped declaration and open a new session |
| Stale package copy | A profile-installed copy did not change what a bundle row runs | `--dump-config`, then exercise the row; do not infer from `node_modules` alone |
| Realm mismatch | A preset provider exists, but consumers see the Host service or nothing | A live test under the selected preset, including one Host consumer and one preset consumer |
| Session revision | Existing Agents keep old behavior while new Agents show the new definition | Test both a fresh session and a resumed session |
| Skill-name collision | A built-in or project skill shadows a package’s skill | Check the real catalogue winner and the loaded body; do not test a mock registry only |
| Tool-surface drift | A tool is hidden only in a prompt, while schema lookup or execution still sees it | Test through the selected root: allowed call, denied call, and schema/listing behavior |
| Uninstall residue | Removing one package leaves rows, services, timers, listeners, or a disabled sibling behind | Dump the config and inspect the live host before/after removal |
| Upgrade coupling | Upgrading one bundle changes rows used by another | Exercise both after a restart or HMR and compare evidence with the previous host |

For a current example, `0.3.0-rc.3` (still present in `0.3.0-rc.4`) adds an optional working-directory row and a
native registry with `allow: [web_search, web_fetch]` to the Chat preset. A
profile patch that replaces `preset-chat.config.plugins` without those rows
keeps its own behaviour; that is valid, but it is not the shipped Chat. See the
[Chat tools guide](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.4/docs/upgrade-guide/v0.3.0-rc.2/chat-tools/guide.md).

## Suite test recipe

1. Compose a clean profile with the shipped bundles, then install only the
   package under test. Record host tag, Cordis version, Node, platform, and the
   composed rows.
2. Add one or two realistic siblings or presets that use the same services,
   tools, or events. Exercise the package in a new session and, when presets
   are involved, in an existing session.
3. Apply the user override shape the README documents. Confirm that the
   complete config survives a patch replacement and that unrelated rows are
   unchanged.
4. Upgrade one side, then remove one side. Check data retention, row cleanup,
   and the other side’s operation. Use a fresh process after uninstall; an
   effect test in a unit harness is not a profile proof.
5. Save the commands, logs, config dumps, and assertions with the same
   `dsh-flow-evidence/2` discipline as single-plugin runs. A suite result is
   evidence, not a score or a certification.

This is the **coexistence** question behind the guide’s FLOW layer. A clean
single-plugin result is not transferable to a different profile, sibling set,
or host version.
