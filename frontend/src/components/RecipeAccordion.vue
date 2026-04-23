<template>
  <div class="border-b border-bd mb-2">
    <button class="flex items-center justify-between w-full py-3 bg-transparent text-tx text-sm font-semibold
      cursor-pointer border-none text-left hover:text-ac transition-colors"
      @click="toggle">
      <span>{{ title }}</span>
      <span class="acc-chevron text-xs text-tx-3" :class="{ open: isOpen }">▼</span>
    </button>
    <div class="acc-body" :class="{ open: isOpen }">
      <div>
        <template v-if="type === 'bahan'">
          <div v-for="item in items" :key="item.id"
            class="flex justify-between py-2 text-sm border-b border-bd last:border-b-0">
            <span class="text-tx">{{ item.nama_bahan }}</span>
            <span class="text-ac font-medium tabular-nums">{{ item.jumlah }}</span>
          </div>
        </template>
        <template v-else-if="type === 'langkah'">
          <div v-for="item in items" :key="item.id"
            class="flex gap-3 py-2.5 border-b border-bd last:border-b-0">
            <span class="text-ac font-bold text-sm tabular-nums shrink-0 w-6 text-right">{{ item.nomor_langkah }}.</span>
            <span class="text-tx-2 text-sm leading-relaxed">{{ item.instruksi }}</span>
          </div>
        </template>
        <div class="h-2"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
defineProps({
  title: { type: String, required: true },
  items: { type: Array, required: true },
  type: { type: String, default: 'bahan' }
})
const isOpen = ref(false)
function toggle() { isOpen.value = !isOpen.value }
</script>
