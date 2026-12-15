import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { apply, splitFrontmatter } from '../index.js'

const root = dirname(dirname(fileURLToPath(import.meta.url)))
const read = (file) => readFileSync(join(root, file), 'utf8')
const READMES = ['README.md', 'README-en.md', 'README-es.md', 'README-pt.md', 'README-hi.md']
const CURRENT_VERSION_LINE = /(?:当前版本|Current version|Versión actual|Versão atual|वर्तमान संस्करण)\s*`([^`]+)`/u
const BASELINE_LINE = /Current baseline \(\d{4}-\d{2}-\d{2}\):\*\* DSH `([^`]+)`/u
const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/gu, '\\$&')

const pkg = JSON.parse(read('package.json'))

/** The single recorded host baseline; docs/levels.md is its only source. */
function baselineOf() {
  const match = read('docs/levels.md').match(BASELINE_LINE)
  assert.ok(match, 'docs/levels.md must declare a single Current baseline line')
  return match[1]
}

test('package is a 0.5.x guide, not the old CLI', () => {
  assert.equal(pkg.name, 'dsh-plugin-guide')
  assert.match(pkg.version, /^0\.5\./)
  assert.equal(pkg.bin, undefined)
  assert.equal(pkg.dependencies, undefined)
})

test('SKILL.md has the guide identity and routes to docs', () => {
  const text = readFileSync(join(root, 'SKILL.md'), 'utf8')
  const { description, body } = splitFrontmatter(text)
  assert.match(description ?? '', /ENTRY.*FLOW.*BOOST/s)
  assert.match(body, /docs\/levels\.md/)
  assert.match(body, /dsh-standards/)
  assert.match(body, /dsh-primer/)
})

test('three-layer docs exist and keep the non-grade boundary', () => {
  for (const file of ['levels.md', 'entry.md', 'flow.md', 'boost.md']) {
    assert.ok(existsSync(join(root, 'docs', file)), `missing docs/${file}`)
  }
  const levels = readFileSync(join(root, 'docs', 'levels.md'), 'utf8')
  assert.match(levels, /three tracks, not three grades/i)
  assert.match(levels, /not-run.*not.*pass/is)
  assert.match(levels, /no official, certified, verified, audited, secure, recommended, or ranked claim/i)
})

test('old CLI entry points are gone', () => {
  assert.equal(existsSync(join(root, 'bin', 'dsh-plugin-dev.js')), false)
  assert.equal(existsSync(join(root, 'dist')), false)
})

test('README current-version lines match package.json', () => {
  for (const file of READMES) {
    const text = read(file)
    const match = text.match(CURRENT_VERSION_LINE)
    assert.ok(match, `${file} must carry a current-version line`)
    assert.equal(match[1], pkg.version, `${file} current version must equal package.json#version`)
    assert.doesNotMatch(text, /0\.5\.8/, `${file} must not carry the stale 0.5.8 published-version claim`)
  }
})

test('README, SKILL, docs, and package share one host baseline', () => {
  const baseline = baselineOf()
  const levels = read('docs/levels.md')
  assert.match(levels, /Cordis `4\.2\.0-alpha\.3`/, 'the baseline records the Cordis line the host ships')
  assert.match(levels, /0\.2\.2-rc\.3/, 'the previous rc.3 baseline stays as history')
  assert.match(levels, /0\.2\.2-alpha\.3/, 'the older alpha.3 baseline stays as history')

  const skill = read('SKILL.md')
  assert.match(skill, new RegExp(`current host baseline is DSH \`${escapeRegExp(baseline)}\``, 'u'))

  for (const file of READMES) {
    const text = read(file)
    assert.ok(text.includes(`DSH \`${baseline}\``), `${file} must name the current baseline ${baseline}`)
    assert.ok(text.includes(`dsh-v${baseline}`), `${file} must name the verified host tag dsh-v${baseline}`)
  }

  for (const file of ['docs/rules.md', 'docs/recipes.md', 'docs/release-checklist.md']) {
    assert.match(
      read(file),
      new RegExp(`--host-version ${escapeRegExp(baseline)}`, 'u'),
      `${file} must pass --host-version ${baseline}`,
    )
  }

  assert.ok(pkg.dshWorkshop.compatibility.dshVersions.includes(baseline), 'dshVersions must include the current baseline')
  assert.ok(pkg.dshWorkshop.compatibility.dshVersions.includes('0.2.2-rc.3'), 'dshVersions keeps the historical rc.3 entry')
})

test('the tool recipe uses the current ToolDefinition shape', () => {
  const text = read('docs/recipes.md')
  // Tolerate any other fenced blocks: select the register example by content.
  const blocks = [...text.matchAll(/```(?:js|javascript|ts|typescript)\n([\s\S]*?)```/gu)].map((match) => match[1])
  const toolBlocks = blocks.filter((block) => block.includes('ctx.tools.register('))
  assert.ok(toolBlocks.length > 0, 'docs/recipes.md must contain a ctx.tools.register example')
  for (const block of toolBlocks) {
    assert.match(block, /\bparameters\s*:/u, 'the tool recipe must declare parameters')
    assert.match(block, /\boutput\s*:\s*\{/u, 'the tool recipe must declare output')
    assert.match(block, /\bexecute\s*\(/u, 'the tool recipe must declare execute(args, exec)')
    assert.doesNotMatch(block, /\basync\s+run\s*\(/u, 'the tool recipe must not use the removed run method')
    assert.doesNotMatch(block, /(?:^|\s)run\s*\(/u, 'the tool recipe must not register a run method')
  }
  assert.doesNotMatch(text, /async run\s*\(/u)
})

test('release docs keep the pinned checker and historical host notes', () => {
  const checklist = read('docs/release-checklist.md')
  assert.match(checklist, /"dsh": ">=0\.2\.2-0 <0\.3\.0 \|\| >=0\.2\.3-0 <0\.3\.0-0 \|\| >=0\.3\.0-0 <0\.4\.0-0"/)
  assert.match(checklist, /dsh-standards@1\.6\.12/)
  assert.doesNotMatch(checklist, /dsh-standards@1\.6\.11/)
  assert.match(checklist, /C-2 is judged only when the host version is known/)

  const entry = read('docs/entry.md')
  assert.match(entry, /16 \*\*reserved\*\*/)
  assert.match(entry, /31-DS-C/)

  const flow = read('docs/flow.md')
  assert.match(flow, /dsh-flow-collect/)
  assert.match(flow, /RUNTIME_JOURNEYS` cover \*\*J1, J2, J4, J6\*\*/)
  assert.match(flow, /dsh plugin --profile demo add \./)
  assert.doesNotMatch(flow, /still consumes the flat map/)

  assert.ok(existsSync(join(root, 'docs', 'rc3-notes.md')), 'missing docs/rc3-notes.md')
  const notes = read('docs/rc3-notes.md')
  for (const id of ['plugin-update-method', 'session-append-overloads', 'window-drag-regions']) {
    assert.match(notes, new RegExp(id), `rc3-notes must index ${id}`)
  }
})

test('package.json files[] only lists files that exist', () => {
  for (const entry of pkg.files) {
    if (entry.includes('*')) continue
    assert.ok(existsSync(join(root, entry)), `package.json files entry does not exist: ${entry}`)
  }
})

test('apply registers the guide skill with a directory resourceBase', () => {
  let registered
  const ctx = {
    effect(fn) {
      fn()
    },
    skills: {
      register(def) {
        registered = def
      },
    },
  }
  apply(ctx)
  assert.equal(registered.name, 'dsh-plugin-guide')
  assert.match(registered.content, /## The three layers/)
  assert.equal(registered.resourceBase.kind, 'directory')
  assert.equal(registered.resourceBase.path, root)
})
