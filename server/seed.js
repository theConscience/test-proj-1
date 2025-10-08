import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import makeDefaultDB from './db.js'
import makeDefaultFavorites from './favorites.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const DB_FILE = path.join(__dirname, 'db.json')
const FAVORITES_FILE = path.join(__dirname, 'favorites.json')

const arg = process.argv[2] || 'all' // all | db | favorites
const mode = process.argv[3] || 'replace' // replace | merge

function mergeWriteJson(file, nextObj) {
  if (mode === 'replace' || !fs.existsSync(file)) {
    fs.writeFileSync(file, JSON.stringify(nextObj, null, 2))
    return
  }
  const current = JSON.parse(fs.readFileSync(file, 'utf-8'))
  const merged = Array.isArray(current)
    ? Array.from(new Set([...(current ?? []), ...(nextObj ?? [])]))
    : { ...current, ...nextObj }
  fs.writeFileSync(file, JSON.stringify(merged, null, 2))
}

if (arg === 'all' || arg === 'db') {
  mergeWriteJson(DB_FILE, makeDefaultDB())
  console.log('✅ db.json seeded')
}
if (arg === 'all' || arg === 'favorites') {
  mergeWriteJson(FAVORITES_FILE, makeDefaultFavorites())
  console.log('✅ favorites.json seeded')
}
