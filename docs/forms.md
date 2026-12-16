# Extension forms: the same questions, different evidence

“Plugin” is only one installable form in DSH. A **form is not a level**: the
same ENTRY / FLOW / BOOST questions apply, but each form can produce different
evidence, and some cannot produce a runtime verdict in the current checker.
Write `not-run` or `NA` where the evidence does not exist.

| Form | What it contributes | Evidence that can exist | Canonical reference |
|---|---|---|---|
| Host plugin | Host-side `apply`/service, tools, prompt sections, or other registrations | Import, activation, declared services/effects, unload, restart | [Host plugins](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.3/packages/preset/agent-preset/skills/dsh-doc/references/host-plugin.md) |
| Patch-only bundle | Ordered Cordis rows, including presets and configuration-only packages | Patch parses, rows compose, target rows activate or stay disabled for a stated reason | [Bundle reference](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.3/packages/preset/agent-preset/skills/dsh-doc/references/host-plugin.md) |
| Skill package | On-demand instructions plus optional relative resources; this guide is one | Real skill catalogue entry, `ctx.skills.get()` resolves a complete body, `resourceBase` resolves, no unintended name collision | [Skills](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.3/docs/subsystems/skills.md) |
| Agent preset | A session-scoped composition of tools, prompt sections, policies, and skills | Declaration activates, roster/session can select it, new Agents receive it, service isolation is deliberate, existing Agents keep their revision | [Compositions](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.3/packages/preset/agent-preset/skills/dsh-doc/references/compositions.md) |
| Client UI plugin | Browser-visible slot or page contribution | Client export resolves, module registration reaches the page, slot renders with the host theme and locale, disposal works | [UI plugins](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.3/packages/preset/agent-preset/skills/dsh-doc/references/ui-plugin.md) |
| MCP configuration bundle | A connection to an MCP server and its tool surface | Server connects with the configured credentials, tools appear where intended, failures are diagnosable, secrets stay in the credentials seam | [MCP bundles](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.3/packages/preset/agent-preset/skills/dsh-doc/references/mcp-bundle.md) |
| LLM adapter | A model-provider implementation registered on `ctx.llm` | Adapter registers, request/stream behavior, error mapping, credentials and endpoint disclosure | [LLM adapters](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.3.0-rc.3/docs/user/develop/practice/llm-adapter.md) |

## Form-specific traps

- **Skill:** a registered skill is not a useful skill. Check the catalogue
  description, the complete body, the token footprint, and whether a built-in
  or higher-priority layer wins the same name. The current `computer-use`
  default makes this a real collision, not a hypothetical one
  ([host delta](host-delta.md#current-host)).
- **Agent preset:** activation is eagerly checked, but each Agent retains the
  revision it started with. A fresh session is required to observe a changed
  definition. A preset is a composition boundary, not a security sandbox.
- **Client UI:** a static `exports["./client"]` and root row only prove the
  package shape. Rendering, theme/locale inheritance, React 19 behavior, and
  slot cleanup need browser evidence.
- **MCP:** a successful connection is not proof that every advertised tool is
  safe or correctly scoped. Review the server’s tool surface, credential
  boundary, egress, and failure/retry behavior.
- **Patch-only bundle:** do not invent a runtime verdict. Prove the patch and
  row composition; if a shipped row must start, record the actual host boot.

## Choose the weakest form that delivers the result

- Instructions the model should load on demand: **skill**, not a permanent
  context block.
- A new model-callable capability: **host plugin** with a tool, or an **MCP**
  server when the capability already lives outside the process.
- A different composition for one session: **agent preset**, not a new Host
  plugin that mutates global state.
- User-visible controls or pages: **client UI plugin** rendered through slots,
  not a Host-served iframe or direct DOM replacement.
- Configuration with no code: **profile patch**, not a new npm package.

For evidence language and the limits of each verdict, use
[levels.md](levels.md), [flow.md](flow.md), and [boost.md](boost.md). The
official API and implementation details belong to the first-party
[`dsh-doc`](https://github.com/deepseek-ai/deepseek-harness/tree/dsh-v0.3.0-rc.3/packages/preset/agent-preset/skills/dsh-doc)
skill and its installed documentation.
