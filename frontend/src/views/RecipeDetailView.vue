<template>
  <div class="page-container">
    <div class="page-inner">
      <button class="btn-ghost mb-6 cursor-pointer" @click="$router.push('/')">← Kembali</button>

      <div v-if="state.isLoading" class="flex justify-center py-16">
        <div class="spinner"></div>
      </div>

      <template v-else-if="state.selectedRecipe">
        <article class="mb-8">
          <img v-if="state.selectedRecipe.gambar_url"
            :src="state.selectedRecipe.gambar_url"
            :alt="state.selectedRecipe.nama"
            class="w-full h-56 sm:h-72 object-cover rounded-xl mb-6 bg-bg-s"
            loading="eager" fetchpriority="high" decoding="async" />

          <h1 class="page-title mb-2">{{ state.selectedRecipe.nama }}</h1>
          <p class="text-sm text-tx-2 leading-relaxed mb-4"
            v-if="state.selectedRecipe.deskripsi">{{ state.selectedRecipe.deskripsi }}</p>

          <div class="meta-row pb-6 border-b border-bd">
            <span class="meta-accent">{{ state.selectedRecipe.kategori }}</span>
            <span>·</span>
            <span>{{ state.selectedRecipe.tingkat_kesulitan }}</span>
            <template v-if="state.selectedRecipe.waktu_masak">
              <span>·</span><span>{{ state.selectedRecipe.waktu_masak }}</span>
            </template>
            <template v-if="state.selectedRecipe.porsi">
              <span>·</span><span>{{ state.selectedRecipe.porsi }}</span>
            </template>
          </div>
        </article>

        <RecipeAccordion title="Bahan-Bahan" :items="state.selectedRecipe.bahan" type="bahan" />
        <RecipeAccordion title="Langkah-Langkah" :items="state.selectedRecipe.langkah" type="langkah" />
      </template>

      <div v-else class="empty-state">
        <p>Resep tidak ditemukan.</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useResepStore } from '../stores/resepStore'
import RecipeAccordion from '../components/RecipeAccordion.vue'

const route = useRoute()
const { state, loadRecipeDetail } = useResepStore()
onMounted(() => { loadRecipeDetail(route.params.id) })
watch(() => route.params.id, (newId) => { if (newId) loadRecipeDetail(newId) })
</script>
