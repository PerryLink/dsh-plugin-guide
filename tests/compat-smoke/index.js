// CI-only probe: boot a real DSH host, then ask its skill registry for the
// guide. It is installed after the guide bundle in the compatibility profile,
// so the guide row mounts first. The marker is read by the workflow; the host's
// own exit status is not the verdict.
import { writeFileSync } from 'node:fs'
import { setTimeout as delay } from 'node:timers/promises'

export const name = 'dsh-plugin-guide-compat-smoke'
export const inject = ['skills']

/**
 * @param ctx - host context with the skills service.
 */
export async function apply(ctx) {
  const out = process.env.GUIDE_SMOKE_OUT
  if (!out) throw new Error('GUIDE_SMOKE_OUT is required for the compatibility probe')

  let summary
  let skill
  for (let attempt = 0; attempt < 20 && !skill; attempt += 1) {
    summary = (await ctx.skills.list()).find(candidate => candidate.name === 'dsh-plugin-guide')
    skill = await ctx.skills.get('dsh-plugin-guide')
    if (!skill) await delay(100)
  }

  const result = {
    ok: Boolean(summary && skill),
    listed: Boolean(summary),
    got: Boolean(skill),
    description: skill?.description ?? null,
    descriptionHasIdentity: Boolean(skill?.description?.includes('ENTRY / FLOW / BOOST')),
    bodyHasLevels: Boolean(skill?.content?.includes('## The three layers')),
    resourceKind: skill?.resourceBase?.kind ?? null,
    resourcePath: skill?.resourceBase?.path ?? null,
  }
  writeFileSync(out, `${JSON.stringify(result, null, 2)}\n`)
  if (
    !result.ok
    || !result.descriptionHasIdentity
    || !result.bodyHasLevels
    || result.resourceKind !== 'directory'
  ) {
    throw new Error(`guide skill did not resolve through the host registry: ${JSON.stringify(result)}`)
  }
}
