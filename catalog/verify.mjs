import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, '..')

const requiredFiles = [
  'README.md',
  'ARCHITECTURE.md',
  '.gitmodules',
  'package.json',
  'pnpm-workspace.yaml',
  'turbo.json',
  'catalog/repositories.json',
  'catalog/repositories.md',
  'catalog/sync-catalog.mjs',
  'docs/atom-io/README.md',
  'docs/atom-io/SOURCE.md',
  'references/master-graph-docs.md',
]

for (const rel of requiredFiles) {
  assert.ok(existsSync(join(root, rel)), `Missing required file: ${rel}`)
}

const gitmodules = readFileSync(join(root, '.gitmodules'), 'utf8')
assert.ok(gitmodules.includes('path = apps/master-docs'), 'Missing submodule path apps/master-docs')
assert.ok(gitmodules.includes('tojin12341za/Master-.git'), 'Missing submodule URL for Master-')
assert.ok(gitmodules.includes('path = apps/atom-io'), 'Missing submodule path apps/atom-io')
assert.ok(gitmodules.includes('tojin12341za/atom.io.git'), 'Missing submodule URL for atom.io')

const catalog = JSON.parse(readFileSync(join(__dirname, 'repositories.json'), 'utf8'))
assert.equal(catalog.owner, 'tojin12341za')
assert.ok(Array.isArray(catalog.repositories) && catalog.repositories.length > 0, 'Catalog must not be empty')
assert.equal(catalog.total_repositories, catalog.repositories.length)

const names = new Set()
for (const repo of catalog.repositories) {
  assert.ok(repo.name && repo.url && repo.domain, `Invalid repo entry: ${JSON.stringify(repo)}`)
  assert.ok(!names.has(repo.name), `Duplicate repo entry: ${repo.name}`)
  names.add(repo.name)
}

const domainSum = catalog.domains.reduce((acc, d) => acc + d.count, 0)
assert.equal(domainSum, catalog.total_repositories, 'Domain counts must sum to total_repositories')

const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
assert.equal(pkg.name, 'master-unified-hub')

console.log(
  `Verification passed: ${catalog.total_repositories} unique repositories across ${catalog.domains.length} domains, 2 submodules verified.`,
)
