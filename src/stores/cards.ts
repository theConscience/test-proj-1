import { defineStore } from 'pinia'
import type { Card } from '@/types/card'
import { fetchCardsFromApi } from '@/api/cards'

export const useCardsStore = defineStore('cards', {
  state: () => ({
    list: [] as Card[],
    loading: false,
    error: null as string | null,
  }),

  actions: {
    async fetchCards(force = false) {
      if (this.list.length && !force) return // кеш
      this.loading = true
      this.error = null
      try {
        this.list = await fetchCardsFromApi()
      } catch (err: any) {
        this.error = err?.message ?? 'Ошибка загрузки карточек'
      } finally {
        this.loading = false
      }
    },
  },
})
