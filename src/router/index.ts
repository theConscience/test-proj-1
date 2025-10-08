// import { createRouter, createWebHistory } from 'vue-router'
// import HomeView from '../views/HomeView.vue'

// const router = createRouter({
//   history: createWebHistory(import.meta.env.BASE_URL),
//   routes: [
//     {
//       path: '/',
//       name: 'home',
//       component: HomeView,
//     },
//     {
//       path: '/about',
//       name: 'about',
//       // route level code-splitting
//       // this generates a separate chunk (About.[hash].js) for this route
//       // which is lazy-loaded when the route is visited.
//       component: () => import('../views/AboutView.vue'),
//     },
//     {
//       path: '/ui-library',
//       name: 'ui-library',
//       component: () => import('../views/UiLibraryView.vue')
//     }
//   ],
// })

// export default router

import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import CardGrid from '@/components/CardGrid.vue'

const routes: RouteRecordRaw[] = [
  { path: '/', name: 'home', component: CardGrid },
  { path: '/card/:id', name: 'card', component: () => import('@/components/MediaCard.vue'), props: r => ({ id: Number(r.params.id), title: 'Item ' + r.params.id, category: 'Категория', rating: 4.2 }) }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
