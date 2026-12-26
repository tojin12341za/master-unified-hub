# Master Unified Hub

Central architecture hub, assembled Git submodules, integrated documentation archive, and complete GitHub repository catalog for [`tojin12341za`](https://github.com/tojin12341za).

## Assembled Components

| Path | Source | Status |
| :--- | :--- | :--- |
| [`apps/master-docs`](./apps/master-docs) | [`tojin12341za/Master-`](https://github.com/tojin12341za/Master-) (Git submodule) | Includes PR #1 (`imgbot`) + PR #2 (`external/atom-io`) on `main` |
| [`apps/atom-io`](./apps/atom-io) | [`tojin12341za/atom.io`](https://github.com/tojin12341za/atom.io) (Git submodule) | `master` (`8bb4db5`) |
| [`docs/atom-io/`](./docs/atom-io) | Archived copy + [`SOURCE.md`](./docs/atom-io/SOURCE.md) | Integrated |
| [`references/master-graph-docs.md`](./references/master-graph-docs.md) | `Master-` architecture & dev guide | Updated |
| [`catalog/repositories.md`](./catalog/repositories.md) | Live GitHub API catalog ([`repositories.json`](./catalog/repositories.json)) | **179** repositories across **6** domains |
| [`ARCHITECTURE.md`](./ARCHITECTURE.md) | Full topology diagram & design principles | Updated |

## Integration Status (2026-12-26)

| Item | Repository | Status |
| :--- | :--- | :--- |
| PR #1 `[ImgBot] Optimize images` (129 image files) | [`tojin12341za/Master-`](https://github.com/tojin12341za/Master-) | Squash-merged into `main` |
| PR #2 `feat: integrate atom.io archive under external/atom-io` | [`tojin12341za/Master-/pull/2`](https://github.com/tojin12341za/Master-/pull/2) | Squash-merged into `main` (`f69aaea`) |
| Submodule assembly (`apps/master-docs`, `apps/atom-io`) | [`tojin12341za/master-unified-hub`](https://github.com/tojin12341za/master-unified-hub) | Wired via `.gitmodules` & verified |

## Getting Started

```bash
# Clone with assembled submodules
git clone --recurse-submodules https://github.com/tojin12341za/master-unified-hub.git
cd master-unified-hub

# Validate structure, submodules, and catalog integrity
node catalog/verify.mjs

# Re-sync repository catalog from GitHub API
node catalog/sync-catalog.mjs
```

> **Note on CI**: `.github/workflows/verify.yml` runs `node catalog/verify.mjs` on push/PR. Remote GitHub Actions runners will remain blocked until the account billing lock on GitHub is resolved.
