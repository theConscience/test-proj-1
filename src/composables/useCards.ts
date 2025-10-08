import { storeToRefs } from 'pinia'
import { useCardsStore } from '@/stores/cards'

export function useCards() {
  const store = useCardsStore()
  const { list: cards, loading, error } = storeToRefs(store)

  // ленивый старт
  if (!cards.value.length && !loading.value) {
    store.fetchCards().catch(() => {})
  }

  return { cards, loading, error, refresh: store.fetchCards }
}

// // import { ref } from 'vue'
// // import { Card } from '@/types/card'

// // export function useCards() {
// //   const cards = ref<Card[]>([])
// //   const loading = ref(true)

// //   async function fetchCards() {
// //     try {
// //       const res = await fetch('http://localhost:4000/cards')
// //       if (!res.ok) throw new Error('Server unavailable')
// //       cards.value = await res.json()
// //     } catch (err) {
// //       console.warn('⚠️ Using local fallback:', err)
// //       const local = await import('@/data/cards.json')
// //       cards.value = local.default
// //     } finally {
// //       loading.value = false
// //     }
// //   }

// //   fetchCards()
// //   return { cards, loading }
// // }

// import { ref } from 'vue'
// import { CardSchema, type Card } from '@/types/card'

// export function useCards() {
//   const cards = ref<Card[]>([])
//   const loading = ref(true)

//   async function fetchCards() {
//     try {
//       const res = await fetch('http://localhost:4000/cards')
//       if (!res.ok) throw new Error('Server unavailable')

//       const data = await res.json()
//       const parsed = []

//       // ✅ Проверяем каждую карточку через Zod
//       for (const item of data) {
//         const result = CardSchema.safeParse(item)
//         if (result.success) {
//           parsed.push(result.data)
//         } else {
//           console.warn('⚠️ Invalid card skipped:', result.error.format())
//         }
//       }

//       cards.value = parsed
//     } catch (err) {
//       console.warn('⚠️ Using local fallback:', err)

//       // ✅ fallback на локальный JSON
//       const local = await import('@/data/cards.json')
//       const parsed = []

//       for (const item of local.default) {
//         const result = CardSchema.safeParse(item)
//         if (result.success) {
//           parsed.push(result.data)
//         } else {
//           console.warn('⚠️ Invalid local card skipped:', result.error.format())
//         }
//       }

//       cards.value = parsed
//     } finally {
//       loading.value = false
//     }
//   }

//   fetchCards()

//   return { cards, loading }
// }

// // import { CardSchema, type Card } from '@/types/card'

// // export async function fetchCardsFromApi(): Promise<Card[]> {
// //   try {
// //     const res = await fetch('http://localhost:4000/cards')
// //     if (!res.ok) throw new Error('Server unavailable')

// //     const json = await res.json()
// //     return CardSchema.array().parse(json)
// //   } catch (err) {
// //     console.warn('⚠️ Using local fallback:', err)
// //     const local = await import('@/data/cards.json')
// //     return CardSchema.array().parse(local.default)
// //   }
// // }
