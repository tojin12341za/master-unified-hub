# Reference: `tojin12341za/Master-` (The Graph Docs)

- **Repository**: [https://github.com/tojin12341za/Master-](https://github.com/tojin12341za/Master-) (fork of `graphprotocol/docs`)
- **Default branch**: `main`
- **Stack**: Next.js, `pnpm@10.33.4`, Turborepo, TypeScript, Tailwind CSS, ESLint, Prettier, Remark
- **Workspaces**:
  - `website/` — documentation site (`website/src/pages/en`, `[locale]`)
  - `packages/og-image` — OpenGraph image generator
  - `packages/remark-lint-restrict-elements` — custom Remark lint rule
- **Infrastructure**: `Dockerfile`, `nginx.conf`, `.k8s/` (`base`, `staging`, `production`), `.terraform/`
- **CI/CD Workflows**:
  - `ci-cd-production.yml`
  - `ci-cd-staging.yml`
  - `ci-cd-pull-request.yml`
  - `opengraph.yml`
  - `website-integrity.yml`

## Integration Status

- **PR #1** (`[ImgBot] Optimize images`, 129 image files): squash-merged into `main` on 2026-12-26.
- **PR #2** (`feat: integrate atom.io archive under external/atom-io`): [https://github.com/tojin12341za/Master-/pull/2](https://github.com/tojin12341za/Master-/pull/2)

## Local Development

```bash
git clone https://github.com/tojin12341za/Master-.git
cd Master-
pnpm install
pnpm dev
```
