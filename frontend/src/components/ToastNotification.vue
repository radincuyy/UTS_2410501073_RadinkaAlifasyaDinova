<template>
  <div class="fixed top-0 left-0 right-0 z-400 flex flex-col">
    <div v-for="toast in toasts" :key="toast.id"
      class="animate-slide-down border-b text-sm font-medium px-5 py-3 text-center text-white"
      :class="toast.type === 'success' ? 'bg-ok border-ok' : 'bg-err border-err'">
      {{ toast.message }}
    </div>
  </div>
</template>

<script setup>
defineProps({ toasts: { type: Array, default: () => [] } })
</script>
