# Reference: `tojin12341za/Master-` (The Graph Docs)

- **Repository**: [https://github.com/tojin12341za/Master-](https://github.com/tojin12341za/Master-) (fork of `graphprotocol/docs`)
- **Submodule Path**: [`../apps/master-docs`](../apps/master-docs)
- **Default branch**: `main` (HEAD `f69aaea`)
- **Stack**: Next.js, `pnpm@10.33.4`, Turborepo, TypeScript, Tailwind CSS, ESLint, Prettier, Remark
- **Workspaces**:
  - `website/` — documentation site (`website/src/pages/en`, `[locale]`)
  - `packages/og-image` — OpenGraph image generator
  - `packages/remark-lint-restrict-elements` — custom Remark lint rule
- **Integrated Archive**: `external/atom-io/` (`README.md` + `SOURCE.md` from `tojin12341za/atom.io`)
- **Infrastructure**: `Dockerfile`, `nginx.conf`, `.k8s/` (`base`, `staging`, `production`), `.terraform/`
- **CI/CD Workflows**:
  - `ci-cd-production.yml`
  - `ci-cd-staging.yml`
  - `ci-cd-pull-request.yml`
  - `opengraph.yml`
  - `website-integrity.yml`

## Integration Status

- **PR #1** (`[ImgBot] Optimize images`, 129 image files): squash-merged into `main` on 2026-12-26.
- **PR #2** (`feat: integrate atom.io archive under external/atom-io`): squash-merged into `main` (`f69aaea`) on 2026-12-26 after passing CodeRabbit check.

## Local Development

```bash
cd apps/master-docs
pnpm install
pnpm dev
```
