import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const read = (file) => readFileSync(join(root, file), 'utf8')
const routes = JSON.parse(read('docs/routes.json'))
const docs = readdirSync(join(root, 'docs')).filter(file => file.endsWith('.md')).sort()

test('route map is complete, unique, and points only at guide pages', () => {
  assert.equal(routes.schema, 'dsh-plugin-guide/routes/1')
  assert.ok(Array.isArray(routes.routes) && routes.routes.length > 0)

  const seenIds = new Set()
  const seenPaths = new Set()
  for (const route of routes.routes) {
    assert.match(route.id, /^[a-z0-9-]+$/u)
    assert.ok(!seenIds.has(route.id), `duplicate route id ${route.id}`)
    seenIds.add(route.id)

    assert.ok(route.title?.trim(), `${route.id} needs a title`)
    assert.ok(route.path?.startsWith('docs/') && route.path.endsWith('.md'), `${route.id} path must be a docs page`)
    assert.ok(existsSync(join(root, route.path)), `${route.id} points at a missing page`)
    assert.ok(!seenPaths.has(route.path), `duplicate route path ${route.path}`)
    seenPaths.add(route.path)

    assert.ok(Array.isArray(route.questions) && route.questions.length >= 2, `${route.id} needs at least two questions`)
    for (const question of route.questions) assert.ok(question.trim(), `${route.id} has an empty question`)
  }

  assert.deepEqual(
    routes.routes.map(route => route.path).sort(),
    docs.map(file => `docs/${file}`),
    'every docs/*.md page must have exactly one route',
  )
})

test('every route is reachable from the skill or the levels map', () => {
  assert.match(read('SKILL.md'), /docs\/routes\.json/u, 'SKILL.md must expose the machine-readable route map')
  const entrypoints = `${read('SKILL.md')}\n${read('docs/levels.md')}`
  for (const route of routes.routes) {
    const file = route.path.slice('docs/'.length)
    assert.match(
      entrypoints,
      new RegExp(file.replace(/[.*+?^${}()|[\]\\]/gu, '\\$&'), 'u'),
      `${route.path} is not linked from SKILL.md or docs/levels.md`,
    )
  }
})
