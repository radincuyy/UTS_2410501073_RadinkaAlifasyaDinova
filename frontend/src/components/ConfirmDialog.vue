<template>
  <div v-if="show" class="modal-bg open fixed inset-0 bg-black/40 flex items-center justify-center z-300 p-4"
    @click.self="$emit('cancel')">
    <div class="modal-box bg-bg border border-bd rounded-lg p-6 max-w-sm w-full">
      <h3 class="text-base font-semibold text-tx mb-2">{{ title }}</h3>
      <p class="text-sm text-tx-2 mb-5 leading-relaxed">{{ message }}</p>
      <div class="flex gap-2 justify-end">
        <button class="btn-secondary" @click="$emit('cancel')">Batal</button>
        <button class="btn-primary" @click="$emit('confirm')">Lanjutkan</button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  show: { type: Boolean, default: false },
  title: { type: String, default: 'Konfirmasi' },
  message: { type: String, default: 'Apakah Anda yakin?' }
})
defineEmits(['confirm', 'cancel'])
</script>
