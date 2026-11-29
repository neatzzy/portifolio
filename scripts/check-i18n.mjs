import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const errors = []

const flatKeys = (obj, prefix = '') => Object.entries(obj).flatMap(([k, v]) =>
  v && typeof v === 'object' && !Array.isArray(v) ? flatKeys(v, prefix + k + '.') : [prefix + k])

const files = dir => readdirSync(join(root, dir), { recursive: true, withFileTypes: true })
  .filter(e => e.isFile())
  .map(e => join(e.parentPath, e.name).slice(join(root, dir).length + 1))

const diff = (label, a, b, nameA, nameB) => {
  const onlyA = a.filter(x => !b.includes(x))
  const onlyB = b.filter(x => !a.includes(x))
  if (onlyA.length) errors.push(`${label}: only in ${nameA}: ${onlyA.join(', ')}`)
  if (onlyB.length) errors.push(`${label}: only in ${nameB}: ${onlyB.join(', ')}`)
}

const locale = code => flatKeys(JSON.parse(readFileSync(join(root, 'i18n/locales', code + '.json'), 'utf8')))
diff('i18n keys', locale('pt'), locale('en'), 'pt.json', 'en.json')
diff('content files', files('content/pt'), files('content/en'), 'content/pt', 'content/en')

if (errors.length) {
  console.error('i18n check failed:\n' + errors.map(e => '  - ' + e).join('\n'))
  process.exit(1)
}
console.log('i18n check passed')
