import { defineStore } from 'pinia'

export const useThemeStore = defineStore('theme', {
  state: () => ({
    isDark: false,
    initialized: false
  }),

  actions: {
    init() {
      if (typeof window === 'undefined') return // SSR-safe

      // при наличии сохранённой темы — применить её
      const saved = localStorage.getItem('theme')
      if (saved === 'dark') this.isDark = true
      else if (saved === 'light') this.isDark = false
      else {
        // если не сохранено — смотрим системную тему
        this.isDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      }

      document.documentElement.classList.toggle('dark', this.isDark)
      this.initialized = true
    },

    toggle() {
      this.isDark = !this.isDark
      document.documentElement.classList.toggle('dark', this.isDark)
      localStorage.setItem('theme', this.isDark ? 'dark' : 'light')
    }
  }
})
