# dsh-plugin-guide — repository instructions

Read first: this file is the contract for any agent or human editing this repository.
Stable rules only — do not add drifting counts or dated measurements here.

## Layout

Top-level directories: docs/, locale/, scripts/, tests/
Key files: package.json, cordis.patch.yml, AGENTS.md, README.md

Runtime entry: index.js. Tests live under tests/. Docs are Markdown and are
published as the packaged skill's resources.

## Commands

Run from the repository root; every command below is declared in package.json.

```
npm install --no-audit --no-fund
npm run test
npm run check
```

## Gate

`npm run check` is the aggregate gate: tests plus version/document synchronization.
It must be green before a release. The published package is built without a
compiler; `npm pack --dry-run` is the remaining artifact check.

## Invariants

- The package registers one on-demand skill and no tools, commands, client
  slots, or web server prefix. Expanding that runtime surface is a product
  decision, not incidental.
- The host baseline, package version, READMEs, compatibility list, and CI host
  matrix update together; tests and the version check guard that agreement.
- The guide never claims a verdict, certification, score, ranking, security
  audit, or official status.

## Family data

- This repository is an installed guide bundle and ecosystem infrastructure; it
  is not a checker, a build CLI, or an API reference.
- Published files come from `package.json#files`; tests and CI fixtures stay out
  of the tarball.

## Facts

- API signatures and behavior belong to the installed DSH documentation and the
  first-party `dsh-doc` skill. Link to the exact upstream tag instead of
  hand-copying them.
- Host-version claims are dated evidence, not facts about the next release.
  Update `docs/levels.md`, the README baseline, and the CI matrix together.

## Language and comments

- Code, identifiers, comments, logs, commit messages and PR text: English.
- Domain rule content, Chinese-language docs and README.zh files may stay in Chinese.
- No repeating comments, no commented-out code; keep only non-obvious rationale.

## Temporary files

Write temporary files only under ./.tmp (gitignored) and delete them after use.

## Release

Tag `v<package.json version>` and let `.github/workflows/publish.yml` publish to
npm; keep `CHANGELOG.md` current and set the GitHub Release notes from it. The
tag name and `package.json#version` must be identical.

Publication uses npm Trusted Publishing (OIDC), not a stored token. The npm
package must trust this repository and the `publish.yml` workflow; a missing
relationship surfaces as an npm OIDC token-exchange 404. Verify with
`npm trust list dsh-plugin-guide`; configure with
`npm trust github dsh-plugin-guide --file publish.yml --repo PerryLink/dsh-plugin-guide --allow-publish`.

## Editing this file

Keep this file short and stable. Add rules only when they are verified against this checkout.
Update the Commands section when package.json scripts change.
