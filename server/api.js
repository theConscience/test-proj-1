import { createRequire } from 'module'
import { fileURLToPath } from 'url'
import path from 'path'
import fs from 'fs'
import chokidar from 'chokidar'

const require = createRequire(import.meta.url)
const jsonServer = require('json-server')

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// ==== Пути к файлам БД ====
const DB_FILE = path.join(__dirname, 'db.json')
const FAVORITES_FILE = path.join(__dirname, 'favorites.json')

// ==== Сидеры (функции-дефолты) ====
import makeDefaultDB from './db.js'            // твоя функция
import makeDefaultFavorites from './favorites.js' // новая функция-сидер для избранного

// ==== Создание сервера ====
const server = jsonServer.create()
const middlewares = jsonServer.defaults({
  static: path.join(__dirname, '../public'),
})
server.use(jsonServer.bodyParser)

// ===== ДИНЗАГРУЗКА db.json =====
function ensureFile(filePath, initialDataString) {
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, initialDataString)
  }
}

ensureFile(DB_FILE, JSON.stringify(makeDefaultDB(), null, 2))
ensureFile(FAVORITES_FILE, JSON.stringify(makeDefaultFavorites(), null, 2))

function loadDB() {
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf-8')
    const parsed = JSON.parse(raw)
    console.log(`📂 Loaded ${Object.keys(parsed).length} collections from db.json`)
    return parsed
  } catch (err) {
    console.error('❌ Failed to load db.json:', err.message)
    return { cards: [] }
  }
}

let dbData = loadDB()
let router = jsonServer.router(dbData)

// live-reload при изменении db.json
chokidar.watch(DB_FILE).on('change', () => {
  console.log('♻️  db.json changed, reloading...')
  dbData = loadDB()
  router.db.assign(dbData)
  console.log('✅ Database reloaded.')
})

// ====== КЕШ SVG ======
const logoCache = new Map()
const CACHE_TTL = 30 * 60 * 1000

function getLogoInfo(logoPath) {
  try {
    const stats = fs.statSync(logoPath)
    const mtime = stats.mtimeMs
    const cached = logoCache.get(logoPath)

    if (cached && cached.mtime === mtime) return cached

    const info = { isDynamic: false, mtime }
    const svg = fs.readFileSync(logoPath, 'utf-8')
    if (svg.includes('fill="currentColor"')) {
      info.isDynamic = true
      info.inlineSvg = svg
    }
    logoCache.set(logoPath, info)
    return info
  } catch {
    return { isDynamic: false }
  }
}

setInterval(() => {
  const now = Date.now()
  for (const [key, val] of logoCache.entries()) {
    if (now - val.mtime > CACHE_TTL) logoCache.delete(key)
  }
  console.log(`🧹 Cache cleanup done. Size: ${logoCache.size}`)
}, CACHE_TTL)

// ===== FAVORITES: чтение/запись =====
function readFavorites() {
  try {
    if (fs.existsSync(FAVORITES_FILE)) {
      return JSON.parse(fs.readFileSync(FAVORITES_FILE, 'utf-8'))
    }
  } catch (e) {
    console.error('⚠️ Failed to read favorites.json:', e.message)
  }
  return []
}

function writeFavorites(data) {
  try {
    fs.writeFileSync(FAVORITES_FILE, JSON.stringify(data, null, 2))
  } catch (e) {
    console.error('⚠️ Failed to write favorites.json:', e.message)
  }
}

let favorites = new Set(readFavorites())

// ===== /api/favorites =====
server.get('/api/favorites', (req, res) => {
  res.json(Array.from(favorites))
})

server.post('/api/favorites', (req, res) => {
  try {
    const { id, favorite } = req.body || {}
    if (typeof id !== 'number') {
      return res.status(400).json({ error: 'Invalid ID' })
    }
    if (favorite) favorites.add(id)
    else favorites.delete(id)
    writeFavorites(Array.from(favorites))
    res.json({ ok: true, favorites: Array.from(favorites) })
  } catch (e) {
    console.error('❌ Error updating favorites:', e)
    res.status(400).json({ error: 'Invalid JSON' })
  }
})

// ====== Сидер через HTTP ======
// POST /api/seed { target: "db"|"favorites", mode?: "replace"|"merge" }
server.post('/api/seed', (req, res) => {
  const { target, mode = 'replace' } = req.body || {}
  try {
    if (target === 'db') {
      const nextDB = makeDefaultDB()
      if (mode === 'replace') {
        fs.writeFileSync(DB_FILE, JSON.stringify(nextDB, null, 2))
      } else {
        const current = loadDB()
        const merged = { ...current, ...nextDB }
        fs.writeFileSync(DB_FILE, JSON.stringify(merged, null, 2))
      }
      // пересобрать роутер
      dbData = loadDB()
      router.db.assign(dbData)
      return res.json({ ok: true, target: 'db' })
    }
    if (target === 'favorites') {
      const nextFav = makeDefaultFavorites()
      if (mode === 'replace') {
        writeFavorites(nextFav)
        favorites = new Set(nextFav)
      } else {
        const cur = new Set(readFavorites())
        nextFav.forEach(id => cur.add(id))
        writeFavorites(Array.from(cur))
        favorites = new Set(cur)
      }
      return res.json({ ok: true, target: 'favorites' })
    }
    return res.status(400).json({ error: 'target must be "db" or "favorites"' })
  } catch (e) {
    console.error('❌ Seed failed:', e)
    return res.status(500).json({ error: 'Seed failed' })
  }
})

// ====== Инъекция favorite и SVG в ответ /api/cards* ======
server.use((req, res, next) => {
  if (req.method === 'GET' && req.url.startsWith('/api/cards')) {
    const send = res.send.bind(res)
    res.send = (body) => {
      try {
        const data = JSON.parse(body)

        const normalizeLogo = (card) => {
          const hasLight = !!card.logoUrlLight
          const hasDark = !!card.logoUrlDark
          if (!hasLight && !hasDark && card.logoUrl) {
            const svgPath = path.join(__dirname, '../public', card.logoUrl)
            const info = getLogoInfo(svgPath)
            if (info.isDynamic) {
              card.logoSvg = info.inlineSvg
            }
          }
          return card
        }

        const inject = (card) => ({
          ...normalizeLogo(card),
          favorite: favorites.has(card.id),
        })

        // поддержка фильтра по избранному: ?favorite=true|false
        const wantFav = req.query?.favorite
        const filterByFav = (arr) => {
          if (wantFav === undefined) return arr
          const val = String(wantFav) === 'true'
          return arr.filter(c => favorites.has(c.id) === val)
        }

        let transformed
        if (Array.isArray(data)) transformed = filterByFav(data).map(inject)
        else transformed = inject(data)

        send(JSON.stringify(transformed))
      } catch (err) {
        console.error('❌ Transform error:', err)
        send(body)
      }
    }
  }
  next()
})


// ==== Монтируем json-server роутер под /api ====
// json-server сам даёт: /api/cards, /api/cards?q=, &category=, &rating_gte=, &location=,
// пагинация: &_page=1&_limit=20
server.use(middlewares)


// ====== Кастомный поиск и фильтрация для /api/cards ======
import Fuse from 'fuse.js'

server.get('/api/cards', (req, res) => {
  try {
    let cards = dbData.cards || []

    // --- 🔍 Fuzzy search ---
    const q = (req.query.q || '').trim()
    if (q) {
      const fuse = new Fuse(cards, {
        keys: ['title', 'category', 'location'],
        threshold: 0.4, // чем меньше — тем точнее
      })
      cards = fuse.search(q).map(r => r.item)
    }

    // --- 🎯 Фильтры ---
    if (req.query.category)
      cards = cards.filter(c => c.category.toLowerCase() === req.query.category.toLowerCase())

    if (req.query.location)
      cards = cards.filter(c => c.location.toLowerCase().includes(req.query.location.toLowerCase()))

    if (req.query.rating_gte)
      cards = cards.filter(c => Number(c.rating) >= Number(req.query.rating_gte))

    if (req.query.rating_lte)
      cards = cards.filter(c => Number(c.rating) <= Number(req.query.rating_lte))

    if (req.query.favorite !== undefined) {
      const wantFav = String(req.query.favorite) === 'true'
      cards = cards.filter(c => favorites.has(c.id) === wantFav)
    }

    // --- ⚙️ Сортировка ---
    if (req.query._sort) {
      const field = req.query._sort
      const order = req.query._order === 'desc' ? -1 : 1
      cards.sort((a, b) => {
        if (a[field] < b[field]) return -1 * order
        if (a[field] > b[field]) return 1 * order
        return 0
      })
    }

    // --- 📄 Пагинация ---
    const page = parseInt(req.query._page || '1')
    const limit = parseInt(req.query._limit || cards.length)
    const start = (page - 1) * limit
    const paged = cards.slice(start, start + limit)

    // --- 💛 Инъекция favorites + SVG ---
    const enrichCard = (card) => {
      const svgPath = card.logoUrl ? path.join(__dirname, '../public', card.logoUrl) : null
      const info = svgPath ? getLogoInfo(svgPath) : { isDynamic: false }
      return {
        ...card,
        favorite: favorites.has(card.id),
        ...(info.isDynamic ? { logoSvg: info.inlineSvg } : {}),
      }
    }

    const result = paged.map(enrichCard)
    res.json(result)
  } catch (err) {
    console.error('❌ Custom /api/cards failed:', err)
    res.status(500).json({ error: 'Internal Server Error' })
  }
})

server.use('/api', router)

// ==== CORS (на всякий случай, если дергаешь не через proxy) ====
server.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
  if (req.method === 'OPTIONS') return res.end()
  next()
})

const PORT = 4000
server.listen(PORT, () => {
  console.log(`✅ Mock server @ http://localhost:${PORT}`)
  console.log(`   REST base:      http://localhost:${PORT}/api`)
  console.log(`   Cards example:  http://localhost:${PORT}/api/cards?_page=1&_limit=10&q=ufa&rating_gte=4`)
})
process.on('SIGINT', () => {
  console.log('\n🛑 Mock server stopped.')
  process.exit()
})
