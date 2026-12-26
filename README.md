# Master Unified Hub

Central architecture hub, integrated documentation archive, and complete GitHub repository catalog for [`tojin12341za`](https://github.com/tojin12341za).

## What Is Integrated Here

- **Architecture & Topology**: [`ARCHITECTURE.md`](./ARCHITECTURE.md)
- **Full Repository Catalog**: [`catalog/repositories.md`](./catalog/repositories.md) (data: [`catalog/repositories.json`](./catalog/repositories.json))
- **The Graph Docs Reference**: [`references/master-graph-docs.md`](./references/master-graph-docs.md) → [`tojin12341za/Master-`](https://github.com/tojin12341za/Master-)
- **Atom.io Archive**: [`docs/atom-io/README.md`](./docs/atom-io/README.md) (attribution: [`docs/atom-io/SOURCE.md`](./docs/atom-io/SOURCE.md))

## Integration Status (2026-12-26)

| Item | Repository | Status |
| :--- | :--- | :--- |
| PR #1 `[ImgBot] Optimize images` (129 image files) | [`tojin12341za/Master-`](https://github.com/tojin12341za/Master-) | Squash-merged into `main` |
| PR #2 `feat: integrate atom.io archive under external/atom-io` | [`tojin12341za/Master-/pull/2`](https://github.com/tojin12341za/Master-/pull/2) | Open pull request |
| Unified Hub & Repository Catalog | [`tojin12341za/master-unified-hub`](https://github.com/tojin12341za/master-unified-hub) | Initialized & verified |

## Commands

Requires Node.js 20+ (and `gh` CLI when syncing from GitHub):

```bash
# Validate required files and catalog integrity
node catalog/verify.mjs

# Re-sync repository catalog from GitHub API
node catalog/sync-catalog.mjs
```
