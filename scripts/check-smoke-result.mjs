// Validate the marker written by tests/compat-smoke during a real host boot.
import fs from 'node:fs'

const file = process.env.GUIDE_SMOKE_OUT
if (!file) {
  console.error('GUIDE_SMOKE_OUT is not set')
  process.exit(1)
}

let result
try {
  result = JSON.parse(fs.readFileSync(file, 'utf8'))
} catch (error) {
  console.error(`guide-skill smoke: cannot read ${file}: ${error.message}`)
  process.exit(1)
}

const expected = {
  ok: true,
  listed: true,
  got: true,
  descriptionHasIdentity: true,
  bodyHasLevels: true,
  resourceKind: 'directory',
}
const mismatches = Object.entries(expected)
  .filter(([key, value]) => result[key] !== value)
  .map(([key, value]) => `${key}: expected ${JSON.stringify(value)}, got ${JSON.stringify(result[key])}`)

if (mismatches.length > 0) {
  console.error(`guide-skill smoke: invalid marker\n${mismatches.join('\n')}\n${JSON.stringify(result, null, 2)}`)
  process.exit(1)
}

console.log(`guide skill resolved through the real host: ${result.description}`)
