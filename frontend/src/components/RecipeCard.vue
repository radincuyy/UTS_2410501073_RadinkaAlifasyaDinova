<template>
  <div class="py-4 cursor-pointer hover:bg-bg-s transition-colors duration-150 animate-fade-up"
    :style="{ animationDelay: `${index * 60}ms` }"
    @click="$emit('select', recipe.id)">
    <div class="flex items-start gap-4">
      <img v-if="recipe.gambar_url" :src="recipe.gambar_url" :alt="recipe.nama"
        class="w-20 h-20 rounded-lg object-cover shrink-0 bg-bg-s" loading="lazy" decoding="async" width="80" height="80" />
      <div v-else class="w-20 h-20 rounded-lg shrink-0 flex items-center justify-center text-2xl bg-bg-s">🍽</div>

      <div class="min-w-0 flex-1">
        <h3 class="text-base font-semibold text-tx mb-1 leading-snug">{{ recipe.nama }}</h3>
        <p class="text-sm text-tx-2 leading-relaxed mb-2 max-w-[65ch]" v-if="recipe.deskripsi">
          {{ recipe.deskripsi.length > 100 ? recipe.deskripsi.slice(0, 100) + '…' : recipe.deskripsi }}
        </p>
        <div class="meta-row">
          <span class="meta-accent">{{ recipe.kategori }}</span>
          <span>·</span>
          <span>{{ recipe.tingkat_kesulitan }}</span>
          <template v-if="recipe.waktu_masak"><span>·</span><span>{{ recipe.waktu_masak }}</span></template>
          <template v-if="recipe.porsi"><span>·</span><span>{{ recipe.porsi }}</span></template>
        </div>
      </div>
      <span class="text-sm text-tx-3 mt-1 shrink-0">→</span>
    </div>
  </div>
</template>

<script setup>
defineProps({
  recipe: { type: Object, required: true },
  index: { type: Number, default: 0 }
})
defineEmits(['select'])
</script>
