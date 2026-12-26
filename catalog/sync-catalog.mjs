import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const OWNER = 'tojin12341za'

const DOMAIN_RULES = [
  {
    key: 'graph-web3',
    label: 'The Graph & Web3 Indexing',
    match: /(^|[-_])(master-|indexer|graph-|contracts|docs-master|ipfs|bips|bsc|solana|bnb-chain|ethereum|common-ts|dev-docs|agregore|uphold|bitway)/i,
  },
  {
    key: 'ai-agents',
    label: 'AI, Agents & LLM',
    match: /(agent|copilot|zelph|thinkreview|pancakeswap-ai|deepsearch|bettafish|mirofish|sglang|gh-aw|mcp|cookbook|gemini|timesfm|zvec|tensorflow|n8n|bytebot|kaggle|parallax|cursor)/i,
  },
  {
    key: 'atom-devtools',
    label: 'Atom & Developer Tools',
    match: /(^atom|teletype|flight-manual|electron|cli$|vscode|refined-github|github-dark-theme|enhanced-github|github-|gojs|powertoys|command-line|linguist|live-css|wox|issuehub|progit|git)/i,
  },
  {
    key: 'cloud-infra',
    label: 'Cloud, Infra & Frameworks',
    match: /(google-cloud|cloud-sql|spring-framework|ydb|microsoft|nodejs-docs|python-docs|starter-workflows|dependabot|upload-artifact|maven|setup-node|create-react-app|express|appium|screenmeet|rooting|form-fill|docs-examples|examples|samples|jx$)/i,
  },
  {
    key: 'crypto-trading',
    label: 'Crypto, Trading & Security',
    match: /(btc|binance|opentrader|electrum|findeth|keyhunt|seed-phrase|wayback|money-printer|bc\.game)/i,
  },
]

function classifyRepo(repo) {
  const haystack = `${repo.name} ${repo.description ?? ''}`
  for (const rule of DOMAIN_RULES) {
    if (rule.match.test(repo.name)) {
      return rule
    }
  }
  for (const rule of DOMAIN_RULES) {
    if (rule.match.test(haystack)) {
      return rule
    }
  }
  return { key: 'other', label: 'Other & Experimental' }
}

function escapeCell(value) {
  return String(value ?? '')
    .replace(/\|/g, '\\|')
    .replace(/\r?\n/g, ' ')
    .trim()
}

function loadRepos() {
  const inputIdx = process.argv.indexOf('--input')
  if (inputIdx !== -1 && process.argv[inputIdx + 1]) {
    const raw = readFileSync(process.argv[inputIdx + 1], 'utf8')
    return JSON.parse(raw)
  }

  const out = execFileSync(
    'gh',
    ['api', '--paginate', `users/${OWNER}/repos?per_page=100&sort=pushed`],
    { encoding: 'utf8', maxBuffer: 50 * 1024 * 1024 },
  )
  // gh api --paginate concatenates JSON arrays; parse via jq if needed or split safely
  const normalized = out.trim().replace(/\]\s*\[/g, ',')
  return JSON.parse(normalized)
}

const rawRepos = loadRepos()
const seen = new Set()
const repos = rawRepos
  .filter((r) => {
    if (!r?.name || seen.has(r.name)) return false
    seen.add(r.name)
    return true
  })
  .map((r) => {
    const domain = classifyRepo(r)
    return {
      name: r.name,
      full_name: r.full_name ?? `${OWNER}/${r.name}`,
      url: r.html_url ?? `https://github.com/${OWNER}/${r.name}`,
      description: (r.description ?? '').trim(),
      language: r.language ?? null,
      default_branch: r.default_branch ?? 'main',
      fork: Boolean(r.fork),
      private: Boolean(r.private),
      archived: Boolean(r.archived),
      pushed_at: r.pushed_at ?? null,
      domain: domain.key,
      domain_label: domain.label,
    }
  })
  .sort((a, b) => (b.pushed_at ?? '').localeCompare(a.pushed_at ?? ''))

const groups = new Map()
for (const repo of repos) {
  if (!groups.has(repo.domain)) {
    groups.set(repo.domain, { key: repo.domain, label: repo.domain_label, repos: [] })
  }
  groups.get(repo.domain).repos.push(repo)
}

const orderedKeys = [...DOMAIN_RULES.map((r) => r.key), 'other']
const summary = orderedKeys
  .filter((k) => groups.has(k))
  .map((k) => ({
    key: k,
    label: groups.get(k).label,
    count: groups.get(k).repos.length,
  }))

const catalog = {
  owner: OWNER,
  generated_at: new Date().toISOString(),
  total_repositories: repos.length,
  domains: summary,
  repositories: repos,
}

writeFileSync(join(__dirname, 'repositories.json'), `${JSON.stringify(catalog, null, 2)}\n`, 'utf8')

const mdLines = [
  `# Repository Catalog — \`${OWNER}\``,
  '',
  `Total repositories indexed: **${repos.length}**`,
  '',
  `> Regenerate with \`node catalog/sync-catalog.mjs\` (or \`pnpm catalog:sync\`).`,
  '',
  '## Domain Summary',
  '',
  '| Domain | Count |',
  '| :--- | ---: |',
  ...summary.map((d) => `| [${d.label}](#${d.key}) | ${d.count} |`),
  '',
]

for (const key of orderedKeys) {
  const group = groups.get(key)
  if (!group) continue
  mdLines.push(`<a id="${group.key}"></a>`)
  mdLines.push(`## ${group.label} (${group.repos.length})`)
  mdLines.push('')
  mdLines.push('| Repository | Type | Language | Default Branch | Last Push | Description |')
  mdLines.push('| :--- | :--- | :--- | :--- | :--- | :--- |')
  for (const repo of group.repos) {
    const type = repo.fork ? 'fork' : 'source'
    const lang = repo.language ?? '—'
    const pushed = repo.pushed_at ? repo.pushed_at.slice(0, 10) : '—'
    const desc = escapeCell(repo.description).slice(0, 120) || '—'
    mdLines.push(
      `| [${escapeCell(repo.name)}](${repo.url}) | ${type} | ${escapeCell(lang)} | \`${escapeCell(repo.default_branch)}\` | ${pushed} | ${desc} |`,
    )
  }
  mdLines.push('')
}

writeFileSync(join(__dirname, 'repositories.md'), mdLines.join('\n'), 'utf8')
console.log(`Synced ${repos.length} repositories across ${summary.length} domains.`)
