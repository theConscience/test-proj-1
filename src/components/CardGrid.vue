<script setup lang="ts">
import MediaCard from '@/components/MediaCard.vue'
import SkeletonCard from '@/components/SkeletonCard.vue'
import { useCards } from '@/composables/useCards'

const { cards, loading, error, refresh } = useCards()
</script>

<template>
  <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
    <SkeletonCard v-if="loading" v-for="i in 3" :key="i" />
    <template v-else>
      <p v-if="error" class="text-red-500 text-sm col-span-full">
        {{ error }} <button class="underline" @click="refresh(true)">повторить</button>
      </p>
      <MediaCard v-for="c in cards" :key="c.id" v-bind="c" />
    </template>
  </div>
</template>
