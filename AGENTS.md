# dsh-plugin-guide — repository instructions

Read first: this file is the contract for any agent or human editing this repository.
Stable rules only — do not add drifting counts or dated measurements here.

## Layout

Top-level directories: docs/, locale/, scripts/, tests/
Key files: package.json, cordis.patch.yml, AGENTS.md, README.md

Source lives under src/ (or the entry declared in package.json exports); tests live under test/ or tests/.

## Commands

Run from the repository root; every command below is declared in package.json.

```
npm ci
npm run test
# no aggregate check yet: add a check script (DSH-CRAFT CR-05)
```

## Gate

No aggregate gate is defined yet. Add a `check` script that runs the documented build/typecheck/test/lint chain (DSH-CRAFT CR-05); until then this repository is not C1-compliant. Do not claim a green gate.

## Invariants

- One source of truth: roster/catalog data is generated, never hand-edited.
- Counts in docs and installers derive from the generator; parity gates must stay green.
- Non-plugin repositories do not fake a plugin manifest.
- Shared tooling lives in one place; repositories consume it, never copy the logic.

## Family data

- This repository is infrastructure, not an end-user plugin.
- Roster/catalog data is generated; the generator and its check run in the same change.

## Language and comments

- Code, identifiers, comments, logs, commit messages and PR text: English.
- Domain rule content, Chinese-language docs and README.zh files may stay in Chinese.
- No repeating comments, no commented-out code; keep only non-obvious rationale.

## Temporary files

Write temporary files only under ./.tmp (gitignored) and delete them after use.

## Release

Tag v0.5.12 and let .github/workflows/publish.yml publish to npm; keep CHANGELOG.md current and set the GitHub Release notes from it.

## Editing this file

Keep this file short and stable. Add rules only when they are verified against this checkout.
Update the Commands section when package.json scripts change.
