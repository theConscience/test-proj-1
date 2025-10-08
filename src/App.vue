<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
// import CardGrid from '@/components/CardGrid.vue'
import { useFavoritesStore } from '@/stores/favorites'
import { useThemeStore } from '@/stores/theme'

const route = useRoute()
const favorites = useFavoritesStore()
const theme = useThemeStore()

onMounted(() => {
  theme.init()
  favorites.loadFavorites()
})
</script>

<template>
  <div class="min-h-screen bg-white dark:bg-black text-black dark:text-white transition">
    <header class="flex items-center justify-between p-4">
      <div class="text-sm opacity-70">
        route: <b>{{ route.name }}</b> — <span class="font-mono">{{ route.path }}</span>
      </div>
      <button @click="theme.toggle()" class="px-4 py-2 rounded bg-gray-200 dark:bg-gray-700 text-sm">
        {{ theme.isDark ? '🌙 Dark' : '☀️ Light' }}
      </button>
    </header>

    <main class="p-6">
      <router-view v-slot="{ Component }">
        <component :is="Component" />
      </router-view>
    </main>
  </div>
</template>

