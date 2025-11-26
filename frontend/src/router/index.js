import { createRouter, createWebHistory } from 'vue-router'
import Dashboard from '../pages/Dashboard.vue'

const routes = [
  { path: '/', component: Dashboard },
  { path: '/detail/:id', component: () => import('../pages/DetailUsada.vue') },
  // ✅ Tambahkan route baru untuk model forest tree
  { path: '/relasi', component: () => import('../pages/RelasiUsada.vue') }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
