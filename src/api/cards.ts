import { CardSchema, type Card } from '@/types/card'

export async function fetchCardsFromApi(): Promise<Card[]> {
  try {
    // const res = await fetch('http://localhost:4000/cards')
    const res = await fetch('/api/cards?_sort=rating&_order=asc')
    if (!res.ok) throw new Error('Server unavailable')
    const json: unknown = await res.json()

    // строгая валидация массива карточек
    const arr = Array.isArray(json) ? json : []
    const parsed: Card[] = []
    for (const it of arr) {
      const r = CardSchema.safeParse(it)
      if (r.success) parsed.push(r.data)
      else console.warn('⚠️ Skipped invalid card:', r.error.format())
    }
    return parsed
  } catch (e) {
    console.warn('⚠️ API failed, using local fallback:', e)
    const local = await import('@/data/cards.json')
    const parsed: Card[] = []
    for (const it of local.default as unknown[]) {
      const r = CardSchema.safeParse(it)
      if (r.success) parsed.push(r.data)
      else console.warn('⚠️ Skipped invalid local card:', r.error.format())
    }
    return parsed
  }
}
