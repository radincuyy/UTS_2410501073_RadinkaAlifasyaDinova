<template>
  <div class="flex gap-3 items-end flex-wrap py-4 border-b border-bd mb-6">
    <div class="flex flex-col gap-1">
      <label class="form-label">Kategori</label>
      <select class="form-select min-w-[160px]"
        :value="kategori" @change="$emit('update:kategori', $event.target.value)">
        <option value="">Semua</option>
        <option v-for="k in kategoriList" :key="k" :value="k">{{ k }}</option>
      </select>
    </div>
    <div class="flex flex-col gap-1">
      <label class="form-label">Kesulitan</label>
      <select class="form-select min-w-[140px]"
        :value="kesulitan" @change="$emit('update:kesulitan', $event.target.value)">
        <option value="">Semua</option>
        <option value="Mudah">Mudah</option>
        <option value="Sedang">Sedang</option>
        <option value="Sulit">Sulit</option>
      </select>
    </div>
    <button v-if="kategori || kesulitan" class="btn-ghost" @click="$emit('reset')">Reset</button>
  </div>
</template>

<script setup>
defineProps({
  kategori: { type: String, default: '' },
  kesulitan: { type: String, default: '' },
  kategoriList: { type: Array, default: () => ['Makanan Berat','Makanan Ringan','Minuman','Dessert','Sambal & Bumbu'] }
})
defineEmits(['update:kategori', 'update:kesulitan', 'reset'])
</script>
