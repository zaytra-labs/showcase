# Skills and framework versions

These skills are distributed separately from the `zaytra` package, so they can be newer or older
than the `zaytra` version installed in the project. Read the installed version first and check
details against it.

## Read the installed version

```bash
node -p "require('zaytra/package.json').version"
node -p "require('@zaytra/cli/package.json').version"
```

## When a detail does not match

Links under `https://zaytra.com/docs/` open the latest documentation. For a pinned project, insert
the installed version after `/docs/`, for example
`https://zaytra.com/docs/0.1.0-beta.8/platform/workflows/`. Use the version selector to check
availability. For an unpublished version or a discrepancy, check `AGENTS.md`, `specs/AGENTS.md`,
`specs/system/` and the types in `node_modules/zaytra/dist/` before relying on it.

Earlier `zaytra` versions wrote their own copy of these skills to `.claude/skills/zaytra-*`. If the
project has both copies, follow the one that agrees with the installed version.

## What always wins over a skill

- `AGENTS.md`, `CLAUDE.md` and `specs/AGENTS.md` of the project.
- The platform specs in `specs/system/canonical/` and the public docs in `specs/system/docs/`.
- The type declarations of the installed `zaytra` package.

When a skill disagrees with them, follow them and report the difference as a skills defect.
