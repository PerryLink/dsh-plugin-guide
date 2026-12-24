# Release checklist

A short, copy-pasteable pre-publish pass for a DSH plugin. It is a self-check,
not a certification, review, or ranking. Run it before `npm publish` and again
before submitting to a catalog.

## 1. Manifest

- [ ] top-level `engines.dsh` names the DSH line you support. The current
      baseline is `0.4.0-alpha.1`; this sample covers the `0.2.2`, `0.2.3` and
      `0.3.0` lines with one range:
      `"engines": { "dsh": ">=0.2.2-0 <0.4.0-0" }`.
      The host uses `semver.satisfies(..., { includePrerelease: true })`, so
      the old three-arm workaround is unnecessary. A bare `^0.2.2` still
      excludes `0.2.2` prereleases, and `>=0.2.2-0 <0.3.0` excludes the final
      `0.3.0`. Since 0.2.1-alpha.4 the host reads `engines.dsh` alone when it is
      present; without it, the host falls back to the `@deepseek-ai/dsh*` peer
      dependency ranges. See [host-range semantics](entry.md#host-range).
- [ ] `peerDependencies["@deepseek-ai/dsh"]` still matches the same line, for
      tooling that reads peers rather than `engines.dsh`.
- [ ] `dsh.manifestVersion`, `dsh.bundle.patch`, and — when used —
      `dsh.capabilities` / `dsh.labels` are present. Declare only the
      capabilities the code actually uses; an empty array means "uses none".
- [ ] `dsh.standards` declares only tracks you can reproduce. Keep unrun tracks
      `not-run` / `not-measured`; `recognized` or `static` is not runtime, and
      an evidence flag is not an independent certification. This guide's own
      package records `entry: recognized` and leaves FLOW/BOOST unmeasured.
- [ ] `repository`, `homepage`, and the `dsh-plugin` GitHub topic are set, so a
      catalog can attribute the package to a repository.

## 2. Package contents

```sh
npm pack --dry-run
```

Read the file list: the entry point(s), the patch file, `package.json`, the
license, and the README must be there. Remove anything that is not part of the
published package (fixtures, local profiles, secrets, build caches).

## 3. Static ENTRY check

The `0.4.0-alpha.1` host requires Node `^24.22.3 || >=26.13.1`.

```sh
npx -y dsh-standards@1.7.0 check . --scope entry --entry-claim static --no-exec \
  --host-version 0.4.0-alpha.1
```

**C-2 is judged only when the host version is known.** `check` does not probe
the PATH `dsh` on its own, so without `--host-version` (or `DSH_HOST_VERSION`)
the report records `DSC-02` as `NA` — compatibility not judged — and still
exits `0`. That is **not** a pass: a range that the host rejects is not caught
until the install smoke in step 4. Pass the host you actually target; for the
current baseline that is `0.4.0-alpha.1` (tag `dsh-v0.4.0-alpha.1`, 2026-12-24).
The pin `1.7.0` carries the judged `sessions:write` ID and accepts the reserved capability IDs
([`31-DS-C` §8.1](https://github.com/PerryLink/dsh-standards/blob/main/31-DS-C%E6%9D%A1%E6%AC%BE.md),
[`60` §2.2](https://github.com/PerryLink/dsh-standards/blob/main/60-%E6%9D%83%E9%99%90%E4%B8%8E%E6%A0%87%E6%B3%A8%E8%A7%84%E8%8C%83.md)).

Read the report in this order:

1. `blocking` / FAIL items — fix these first;
2. `hygiene` WARN items — judgment calls, not automatic failures;
3. `partial` / `not checked` / `NA` — the static pass did not cover them. A
   `DSC-02 NA` means C-2 was not judged, not that the range passed.

`--no-exec` means the checker never runs the plugin. The report covers the
ENTRY layer only: it says nothing about FLOW (does it behave well at runtime)
or BOOST (does it make the host faster), and it is not a security audit.

## 4. Install smoke

Static checks cannot tell you whether the host loads the package. Link the
checkout into a throwaway profile and start the host once:

```sh
dsh plugin --profile demo add .
dsh --profile demo
```

Confirm the plugin appears/loads, then remove the temporary profile. This is a
runtime observation, not something the static report can certify. When the
plugin is already published, repeat against the tarball from the registry
instead of the checkout. If the package contributes a skill, also verify the
real skill catalogue entry and the loaded body through the host’s `skills`
service; an installed row alone is only composition evidence. The current
host’s plugin-facing changes are in [host-delta.md](host-delta.md).

## 5. Optional CI

The action is advisory by default; it posts no required check unless you ask
for `fail-on`. Keep the token read-only.

```yaml
name: entry-check
on: [pull_request]
permissions:
  contents: read
jobs:
  entry:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: PerryLink/dsh-check-action@v1
        with:
          path: .
          comment: false
          fail-on: none
```

## 6. What this checklist does not do

- it does not install or execute the package during the static step;
- it does not audit security, permissions, or supply-chain provenance;
- it does not rank, score, certify, or endorse the plugin;
- a clean static report is not a runtime result, and a runtime pass is not a
  security review.

For the full clause text and evidence rules, see
[`entry.md`](entry.md) and the
[`31-DSH-ENTRY`](https://github.com/PerryLink/dsh-standards/blob/main/31-DSH-ENTRY%E5%85%A5%E9%97%A8%E8%A7%84%E8%8C%83.md)
specification.
