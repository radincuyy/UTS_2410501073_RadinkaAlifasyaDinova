<template>
  <div v-if="totalPages > 1" class="flex items-center gap-4 py-6 text-sm">
    <button class="btn-ghost disabled:opacity-30"
      :disabled="currentPage <= 1" @click="$emit('page', currentPage - 1)">← Sebelumnya</button>
    <span class="text-tx-3">{{ currentPage }} / {{ totalPages }}</span>
    <button class="btn-ghost disabled:opacity-30"
      :disabled="currentPage >= totalPages" @click="$emit('page', currentPage + 1)">Selanjutnya →</button>
  </div>
</template>

<script setup>
defineProps({
  currentPage: { type: Number, default: 1 },
  totalPages: { type: Number, default: 1 }
})
defineEmits(['page'])
</script>
