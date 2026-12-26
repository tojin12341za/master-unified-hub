# Architecture — Master Unified Hub

`master-unified-hub` serves as the central architectural portal, submodule assembly point, and repository index for [`tojin12341za`](https://github.com/tojin12341za), integrating documentation and metadata without duplicating hundreds of upstream forks inside a single giant git history.

## System Topology

```mermaid
flowchart TD
    M["tojin12341za/Master-\n(The Graph Docs — main @ f69aaea)"]
    PR1["PR #1: imgbot\n(129 optimized images — MERGED)"]
    PR2["PR #2: feat/integrate-atom-io\n(external/atom-io — MERGED)"]
    A["tojin12341za/atom.io\n(master @ 8bb4db5)"]
    GH["GitHub Account Repos\n(179 repos across 6 domains)"]

    PR1 -->|"squash-merged"| M
    A -->|"external/atom-io/"| PR2
    PR2 -->|"squash-merged"| M

    subgraph Hub["tojin12341za/master-unified-hub"]
        ROOT["README.md & ARCHITECTURE.md"]
        APPS_M["apps/master-docs\n(git submodule)"]
        APPS_A["apps/atom-io\n(git submodule)"]
        CAT["catalog/repositories.json & .md"]
        SYNC["catalog/sync-catalog.mjs"]
        DOCS["docs/atom-io/"]
        REF["references/master-graph-docs.md"]
        CI[".github/workflows/verify.yml"]
    end

    M -->|"submodule"| APPS_M
    A -->|"submodule"| APPS_A
    M -->|"documented in"| REF
    A -->|"archived in"| DOCS
    GH -->|"indexed via gh api"| SYNC
    SYNC --> CAT
    CAT --> CI
```

## Design Principles

1. **Preserve Upstream Sync**: Forked repositories stay independent and mounted via `.gitmodules` (for active workspace repos) so they can sync with upstream without monorepo bloat or merge conflicts.
2. **Non-Destructive Integration**: In `Master-`, archived content from `atom.io` lives under `external/atom-io/` outside `website/` and `packages/`, avoiding side effects on Next.js routes, `pnpm-workspace.yaml`, or `website-integrity.yml`.
3. **Isolated Workspace Root**: `pnpm-workspace.yaml` excludes `apps/*` so the nested monorepo inside `apps/master-docs` keeps its own lockfile and workspace resolution intact.
4. **Reproducible Catalog**: `catalog/sync-catalog.mjs` regenerates both machine-readable (`repositories.json`) and human-readable (`repositories.md`) indexes from the GitHub API using zero external npm dependencies.
5. **Automated Verification**: `.github/workflows/verify.yml` runs `node catalog/verify.mjs` on every push and pull request.
