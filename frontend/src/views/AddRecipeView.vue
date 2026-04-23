<template>
  <div class="page-container">
    <div class="page-inner">
      <div class="mb-6">
        <h1 class="page-title">Tambah Resep</h1>
        <p class="page-subtitle">Bagikan resep masakan tradisional Anda</p>
      </div>
      <button class="btn-primary" @click="showModal = true">+ Buka Form</button>
      <AddRecipeModal :show="showModal" @close="showModal = false" @success="onSuccess" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import AddRecipeModal from '../components/AddRecipeModal.vue'
const showModal = ref(true)
const router = useRouter()
function onSuccess() { router.push('/') }
</script>
