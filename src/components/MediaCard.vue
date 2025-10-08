<script setup lang="ts">
import sanitizeHtml from 'sanitize-html'
import { computed, ref } from 'vue'
import { useFavoritesStore } from '@/stores/favorites'
import { useThemeStore } from '@/stores/theme'
import type { CardProps } from '@/types/card'

const theme = useThemeStore()
const isDark = computed(() => theme.isDark)

const props = withDefaults(defineProps<CardProps>(), {
  detailsBtnText: 'Подробнее'
})

const store = useFavoritesStore()
const isFav = computed(() => store.isFavorite(props.id))

const animating = ref(false)

function toggle() {
  animating.value = true
  store.toggleFavorite(props.id)
  setTimeout(() => (animating.value = false), 300)
}

const safeSvg = computed(() => {
  if (!props.logoSvg || typeof window === 'undefined') return null

  let svg = props.logoSvg
  if (!svg.includes('viewBox')) {
    svg = svg.replace(
      '<svg',
      '<svg viewBox="0 0 200 60" preserveAspectRatio="xMidYMid meet"'
    )
  }

  return sanitizeHtml(props.logoSvg, {
    allowedTags: ['svg', 'path', 'text', 'g', 'defs',],
    allowedAttributes: {
      '*': [
        'fill',
        'd',
        'viewBox',
        'xmlns',
        'x',
        'y',
        'width',
        'height',
        'preserveAspectRatio'
      ]
    },
  })
})
</script>

<template>
  <article class="card hover:scale-[1.01]">
    <header class="card__header">
      <div v-if="safeSvg" v-html="safeSvg" class="card__logo"></div>

      <img
        v-else-if="logoUrlDark && logoUrlLight"
        :src="isDark ? logoUrlDark : logoUrlLight"
        alt="logo"
        class="card__logo-img"
      />
      <img
        v-else-if="logoUrl"
        :src="logoUrl"
        alt="logo"
        class="card__logo-img"
      />
      <div v-else class="card__logo-placeholder">No Logo</div>

      <button
        type="button"
        aria-label="toggle favorite"
        :aria-pressed="isFav"
        @click="toggle"
        class="card__fav-btn"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="card__fav-icon"
          :class="{
            'fill-current opacity-100 scale-110 animate-fav-pulse': isFav && animating,
            'fill-current opacity-100': isFav && !animating,
            'fill-none opacity-70 animate-ping-once': !isFav && animating,
            'fill-none opacity-70': !isFav && !animating
          }"
        >
          <path
            d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5
               2 5.42 4.42 3 7.5 3c1.74 0 3.41 0.81 4.5 2.09
               C13.09 3.81 14.76 3 16.5 3
               19.58 3 22 5.42 22 8.5
               c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          />
        </svg>
      </button>
    </header>

    <section class="card__body">
      <h3 class="card__title">{{ title }}</h3>
      <p class="card__subtitle">{{ category }} · {{ location }}</p>
      <div class="card__rating">
        <span class="card__rating-star">★</span>
        <span>{{ rating.toFixed(1) }}</span>
      </div>
    </section>

    <footer class="card__footer">
      <a href="#" class="card__link hover:underline">{{ detailsBtnText }}</a>
    </footer>
  </article>
</template>


<style scoped>
@reference "tailwindcss/theme";
@reference "tailwindcss/utilities";

.card {
  @apply relative flex flex-col justify-between w-[227px] h-[328px]
         rounded-lg border border-bg-border bg-bg-base text-text-primary
         transition-all duration-300
         hover:shadow-card-hover hover:border-state-accent;
         /* shadow-card  */
}

.card::after {
  content: "";
  @apply absolute inset-0 rounded-lg transition-opacity duration-200;
  box-shadow: 0 0 0 2px var(--accent);
  opacity: 0;
  pointer-events: none;
}
.card:hover::after {
  opacity: 0.4;
}

/* HEADER */
.card__header {
  @apply relative flex items-center justify-center h-[188px] rounded-t-lg
         bg-bg-primary transition-colors duration-200;
  border-bottom: 1px solid var(--bg-card-border);
}
.card__logo {
  @apply flex items-center justify-center relative;
  @apply text-black dark:text-white fill-current;
  @apply [&>svg]:block [&>svg]:m-auto [&>svg]:h-auto [&>svg]:max-h-[120px] [&>svg]:max-w-none;
}
.card__logo-img {
  @apply h-10 w-auto object-contain;
}
.card__logo-placeholder {
  @apply text-text-tertiary text-sm;
}

/* FAVORITE BUTTON */
.card__fav-btn {
  @apply absolute top-[10px] right-[10px] w-8 h-8 flex items-center justify-center
         rounded-full bg-state-control shadow-fav transition-all
         hover:bg-state-control--hover hover:shadow-fav--hover
         hover:scale-110 active:scale-95 cursor-pointer;
}
.card__fav-icon {
  @apply w-5 h-5 text-state-accent transition-all duration-300 ease-in-out
  translate-y-[1px];
}

/* BODY */
.card__body {
  @apply flex flex-col gap-[2px] px-3 pt-2 pb-3 text-left font-sans;
}
.card__title {
  /* @apply text-[14px] font-medium leading-tight text-text-primary; */
  @apply font-sans font-medium text-base leading-6 text-text-primary mb-1;
}
.card__subtitle {
  /* @apply text-[13px] text-text-secondary; */
  @apply font-sans font-normal text-sm leading-[18px] text-text-secondary mb-2;
}
.card__rating {
  /* @apply flex items-center gap-1 text-sm; */
  @apply font-sans font-normal text-sm leading-[18px] text-text-secondary
         pb-3 border-b border-bg-border border-opacity-50 flex items-center gap-1;
}
.card__rating-star {
  @apply text-yellow-500 text-base leading-none;
}

/* FOOTER */
.card__footer {
  @apply border-bg-border border-opacity-50 dark:border-opacity-30 px-3 pb-3;
}
.card__link {
  @apply font-sans font-medium text-base leading-[18px]
         text-state-accent hover:text-state-accent--hover
         transition-colors duration-200 cursor-pointer;

 /* @apply block text-[14px] font-medium text-state-accent
  * hover:text-state-accent--hover; */
}

.card__link:hover {
  @apply text-state-accent--hover translate-y-[-1px];
}
</style>
