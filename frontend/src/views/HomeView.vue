<template>
  <div class="page-container">
    <div class="page-inner">
      <div class="mb-6">
        <h1 class="page-title">Resep Nusantara</h1>
        <p class="page-subtitle">Koleksi resep masakan tradisional Indonesia</p>
      </div>

      <FilterBar
        :kategori="state.filterKategori"
        :kesulitan="state.filterKesulitan"
        @update:kategori="val => setFilter('kategori', val)"
        @update:kesulitan="val => setFilter('kesulitan', val)"
        @reset="resetFilters"
      />

      <div v-if="state.isLoading" class="flex justify-center py-16">
        <div class="spinner"></div>
      </div>

      <template v-else-if="state.recipes.length > 0">
        <div class="divide-y divide-bd">
          <RecipeCard
            v-for="(recipe, i) in state.recipes"
            :key="recipe.id"
            :recipe="recipe"
            :index="i"
            @select="goToDetail"
          />
        </div>
        <PaginationBar :currentPage="state.currentPage" :totalPages="state.totalPages" @page="setPage" />
      </template>

      <div v-else class="empty-state">
        <p>Tidak ada resep ditemukan. Coba ubah filter.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useResepStore } from '../stores/resepStore'
import FilterBar from '../components/FilterBar.vue'
import RecipeCard from '../components/RecipeCard.vue'
import PaginationBar from '../components/PaginationBar.vue'

const router = useRouter()
const { state, loadRecipes, setFilter, resetFilters, setPage } = useResepStore()
onMounted(() => { loadRecipes() })
function goToDetail(id) { router.push(`/resep/${id}`) }
</script>
