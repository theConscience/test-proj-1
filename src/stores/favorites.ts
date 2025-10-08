import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useFavoritesStore = defineStore('favorites', () => {
  const favorites = ref<Set<number>>(new Set())

  async function loadFavorites() {
    // Заглушка: при желании подключай реальный API.
    try {
      const res = await fetch('/api/favorites') // или mock
      if (!res.ok) throw new Error('Failed to fetch favorites')
      const data: number[] = await res.json()
      favorites.value = new Set(data)
    } catch (e) {
      // молча игнорируем для демо
      // console.error(e)
    }
  }

  async function toggleFavorite(id: number) {
    if (favorites.value.has(id)) {
      favorites.value.delete(id)
    } else {
      favorites.value.add(id)
    }
    // fire-and-forget
    try {
      await fetch('/api/favorites', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, favorite: favorites.value.has(id) })
      })
    } catch {}
  }

  function isFavorite(id: number) {
    return favorites.value.has(id)
  }

  return { favorites, loadFavorites, toggleFavorite, isFavorite }
})


// export const useFavoritesStore = defineStore('favorites', {
//   state: () => ({
//     ids: new Set<number>()
//   }),

//   getters: {
//     isFavorite: (state) => (id: number) => state.ids.has(id)
//   },

//   actions: {
//     toggleFavorite(id: number) {
//       if (this.ids.has(id)) this.ids.delete(id)
//       else this.ids.add(id)
//     }
//   }
// })
