import { reactive, watch } from 'vue'
import { fetchResep, fetchResepById, createResep as apiCreateResep } from '../services/api'

const state = reactive({
  recipes: [],
  totalRecipes: 0,
  currentPage: 1,
  perPage: 6,
  totalPages: 1,
  filterKategori: '',
  filterKesulitan: '',
  isLoading: false,
  selectedRecipe: null,
  toasts: []
})

let toastId = 0

async function loadRecipes() {
  state.isLoading = true
  try {
    const result = await fetchResep({
      kategori: state.filterKategori,
      tingkat_kesulitan: state.filterKesulitan,
      page: state.currentPage,
      limit: state.perPage
    })
    state.recipes = result.data
    state.totalRecipes = result.pagination.totalItems
    state.totalPages = result.pagination.totalPages
  } catch (e) {
    console.error(e)
    addToast('Gagal memuat data resep', 'error')
  } finally {
    state.isLoading = false
  }
}

async function loadRecipeDetail(id) {
  state.isLoading = true
  try {
    const result = await fetchResepById(id)
    state.selectedRecipe = result.data
  } catch (e) {
    console.error(e)
    addToast('Resep tidak ditemukan', 'error')
  } finally {
    state.isLoading = false
  }
}

function setFilter(type, value) {
  if (type === 'kategori') state.filterKategori = value
  if (type === 'kesulitan') state.filterKesulitan = value
  state.currentPage = 1
}

function resetFilters() {
  state.filterKategori = ''
  state.filterKesulitan = ''
  state.currentPage = 1
}

function setPage(page) {
  if (page >= 1 && page <= state.totalPages) {
    state.currentPage = page
  }
}

async function addRecipe(data) {
  const result = await apiCreateResep(data)
  await loadRecipes()
  return result
}

function addToast(message, type = 'success') {
  const id = ++toastId
  state.toasts.push({ id, message, type })
  setTimeout(() => {
    state.toasts = state.toasts.filter(t => t.id !== id)
  }, 3500)
}

function removeToast(id) {
  state.toasts = state.toasts.filter(t => t.id !== id)
}

// Single watcher: auto-fetch when any filter or page changes (avoids double calls on reset)
watch(
  () => [state.filterKategori, state.filterKesulitan, state.currentPage],
  () => loadRecipes()
)

export function useResepStore() {
  return {
    state,
    loadRecipes,
    loadRecipeDetail,
    setFilter,
    resetFilters,
    setPage,
    addRecipe,
    addToast,
    removeToast
  }
}
