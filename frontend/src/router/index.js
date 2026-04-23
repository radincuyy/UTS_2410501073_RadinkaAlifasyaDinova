import { createRouter, createWebHistory } from 'vue-router'

// Route-based code splitting — lazy load non-critical routes
// Only HomeView is eager-loaded (most likely landing page)
import HomeView from '../views/HomeView.vue'
const RecipeDetailView = () => import('../views/RecipeDetailView.vue')
const AddRecipeView = () => import('../views/AddRecipeView.vue')

const routes = [
  { path: '/', name: 'home', component: HomeView },
  { path: '/resep/:id', name: 'detail', component: RecipeDetailView, props: true },
  { path: '/tambah', name: 'tambah', component: AddRecipeView },
  { path: '/:pathMatch(.*)*', name: 'not-found', redirect: '/' }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  // Scroll to top on route change
  scrollBehavior() {
    return { top: 0 }
  }
})

export default router
