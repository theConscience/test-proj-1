import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

// 🚀 Node ESM-совместимые аналоги __dirname / __filename
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

function readSvg(name) {
  const filePath = path.join(__dirname, '../public/logos', name)
  let svg = fs.readFileSync(filePath, 'utf8')

  // заменяем фиксированные цвета на currentColor → SVG адаптируется к теме
  svg = svg.replace(/fill="(.*?)"/g, 'fill="currentColor"')
  return svg
}

const db = {
  cards: [
    {
      id: 1,
      title: 'Alfaware',
      category: 'Fintech',
      rating: 4.8,
      logoSvg: readSvg('alfaware.svg'),
    },
    {
      id: 2,
      title: 'Other Company',
      category: 'IT',
      rating: 4.3,
      logoSvg: readSvg('other.svg'),
    },
  ],
}

// сохраняем JSON рядом с сервером
const outputPath = path.join(__dirname, 'db.json')
fs.writeFileSync(outputPath, JSON.stringify(db, null, 2), 'utf8')

console.log('✅ db.json with embedded SVGs created at', outputPath)
