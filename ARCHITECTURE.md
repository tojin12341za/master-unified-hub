# Architecture — Master Unified Hub

`master-unified-hub` serves as the central architectural portal and repository index for [`tojin12341za`](https://github.com/tojin12341za), integrating documentation and metadata without duplicating hundreds of upstream forks inside a single giant git history.

## System Topology

```mermaid
flowchart TD
    M["tojin12341za/Master-\n(The Graph Docs — Next.js / Turborepo)"]
    PR1["PR #1: imgbot\n(129 optimized images — MERGED)"]
    PR2["PR #2: feat/integrate-atom-io\n(OPEN)"]
    A["tojin12341za/atom.io\n(README.md — commit 8bb4db5)"]
    GH["GitHub Account Repos\n(Web3 / AI / Atom / Cloud / Crypto)"]

    PR1 -->|"squash-merged"| M
    A -->|"external/atom-io/"| PR2
    PR2 --> M

    subgraph Hub["tojin12341za/master-unified-hub"]
        ROOT["README.md & ARCHITECTURE.md"]
        CAT["catalog/repositories.json & .md"]
        SYNC["catalog/sync-catalog.mjs"]
        DOCS["docs/atom-io/"]
        REF["references/master-graph-docs.md"]
        CI[".github/workflows/verify.yml"]
    end

    M -->|"documented in"| REF
    A -->|"archived in"| DOCS
    GH -->|"indexed via gh api"| SYNC
    SYNC --> CAT
    CAT --> CI
```

## Design Principles

1. **Preserve Upstream Sync**: Forked repositories stay independent so they can sync with upstream without monorepo bloat or merge conflicts.
2. **Non-Destructive Integration**: In `Master-`, archived content from `atom.io` lives under `external/atom-io/` outside `website/` and `packages/`, avoiding side effects on Next.js routes, `pnpm-workspace.yaml`, or `website-integrity.yml`.
3. **Reproducible Catalog**: `catalog/sync-catalog.mjs` regenerates both machine-readable (`repositories.json`) and human-readable (`repositories.md`) indexes from the GitHub API using zero external npm dependencies.
4. **Automated Verification**: `.github/workflows/verify.yml` runs `node catalog/verify.mjs` on every push and pull request.
