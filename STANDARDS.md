# Standards status

- This package is a **guide**, not a standard. It does not produce a verdict.
- The execution umbrella is
  [`dsh-standards`](https://github.com/PerryLink/dsh-standards): ENTRY/FLOW
  checks, level audit, and the canonical spec files.
- The low-level rule text is
  [`dsh-plugin-spec`](https://github.com/PerryLink/dsh-plugin-spec).
- The legacy build skill/CLI is
  [`dsh-primer`](https://github.com/PerryLink/dsh-primer).

`package.json` declares `dsh.standards` as:

- **entry:** `recognized` with `evidence: true` — the static ENTRY check;
- **flow:** `not-run` — no full J1–J8 evidence;
- **boost:** `not-measured` — no thirteen-field evidence card.

This is a conservative self-declaration, not an independent certification,
runtime pass, or score. The same ENTRY check is pinned and re-run by
`.github/workflows/verify.yml`; the CI compatibility job separately boots the
current host and resolves this package's skill.

This package is non-official and has no certification, accreditation, security
audit, ranking, or market gate.
