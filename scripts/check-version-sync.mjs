// Version/document single-source check for dsh-plugin-guide.
// Fails when a README's "current version" disagrees with package.json, when the
// marketplace compatibility list or CI matrix omits the current host baseline,
// or when the plugin manifest drops its format version.
// Warnings (not failures) cover a README without a version line, CHANGELOG and
// engines.node drift, and duplicate compatibility entries.
import fs from 'node:fs'
import path from 'node:path'

const root = process.cwd()
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
const version = pkg.version
const failures = []
const warnings = []

// All README editions are published; every version line present must agree.
const READMES = ['README.md', 'README-zh-TW.md', 'README-en.md', 'README-fr.md', 'README-ru.md', 'README-es.md', 'README-pt.md', 'README-de.md', 'README-ja.md', 'README-hi.md']
const REQUIRED = new Set(['README.md', 'README-en.md'])
const CURRENT_VERSION = /(?:当前版本|當前版本|Current version|Version actuelle|Текущая версия|Versión actual|Versão atual|Aktuelle Version|現在のバージョン|वर्तमान संस्करण)[^\d`]{0,24}`?\s*v?(\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?)/iu

for (const file of READMES) {
  if (!fs.existsSync(path.join(root, file))) {
    warnings.push(`${file}: not found, skipped`)
    continue
  }
  const text = fs.readFileSync(path.join(root, file), 'utf8')
  const match = text.match(CURRENT_VERSION)
  if (match === null) {
    warnings.push(`${file}: no "current version" line found`)
  } else if (match[1] !== version) {
    failures.push(`${file}: says ${match[1]}, package.json says ${version}`)
  }
}

if (pkg.dsh?.manifestVersion !== 1) {
  failures.push(`dsh.manifestVersion must be 1, got ${JSON.stringify(pkg.dsh?.manifestVersion)}`)
}

const dshVersions = pkg.dshWorkshop?.compatibility?.dshVersions
if (!Array.isArray(dshVersions)) {
  warnings.push('dshWorkshop.compatibility.dshVersions is missing')
} else {
  for (const required of ['0.2.2-rc.5', '0.2.3-alpha.4', '0.3.0-rc.2', '0.3.0-rc.4', '0.4.0-alpha.1', '0.4.0-rc.1']) {
    if (!dshVersions.includes(required)) failures.push(`dshVersions is missing ${required}`)
  }
  if (new Set(dshVersions).size !== dshVersions.length) {
    warnings.push('dshVersions contains duplicates')
  }

  const levels = fs.existsSync(path.join(root, 'docs/levels.md'))
    ? fs.readFileSync(path.join(root, 'docs/levels.md'), 'utf8')
    : ''
  const baseline = /Current baseline \(\d{4}-\d{2}-\d{2}\):\*\* DSH `([^`]+)`/u.exec(levels)?.[1]
  if (baseline === undefined) {
    failures.push('docs/levels.md has no parseable Current baseline line')
  } else {
    if (!dshVersions.includes(baseline)) failures.push(`dshVersions is missing the current baseline ${baseline}`)
    const workflowPath = path.join(root, '.github/workflows/verify.yml')
    if (!fs.existsSync(workflowPath)) {
      warnings.push('.github/workflows/verify.yml is missing, so CI host coverage is unverified')
    } else {
      const workflow = fs.readFileSync(workflowPath, 'utf8')
      if (!workflow.includes(`'${baseline}'`)) failures.push(`verify.yml compatibility matrix is missing the current baseline ${baseline}`)
    }
  }
}

const dshEngine = pkg.engines?.dsh
if (typeof dshEngine !== 'string' || dshEngine.trim() === '') {
  failures.push('engines.dsh is missing')
}

const nodeEngine = pkg.engines?.node
const ACCEPTED_NODE_ENGINES = new Set(['^24.22.3 || >=26.13.1', '>=24.9.0 <25 || >=26.13.1'])
if (!ACCEPTED_NODE_ENGINES.has(nodeEngine)) {
  warnings.push(`engines.node is "${nodeEngine ?? '<missing>'}"; expected "^24.22.3 || >=26.13.1" (host floor) or ">=24.9.0 <25 || >=26.13.1" (broad plugin compatibility)`)
}

if (fs.existsSync(path.join(root, 'CHANGELOG.md'))) {
  const changelog = fs.readFileSync(path.join(root, 'CHANGELOG.md'), 'utf8')
  if (!changelog.includes(version) && !changelog.includes('[Unreleased]')) {
    warnings.push(`CHANGELOG.md has neither ${version} nor [Unreleased]`)
  }
}

for (const warning of warnings) console.warn(`warn  ${warning}`)
for (const failure of failures) console.error(`FAIL  ${failure}`)
if (failures.length > 0) {
  console.error(`\nversion sync: ${failures.length} failure(s), ${warnings.length} warning(s)`)
  process.exit(1)
}
console.log(`version sync: ok (${version}), ${warnings.length} warning(s)`)
