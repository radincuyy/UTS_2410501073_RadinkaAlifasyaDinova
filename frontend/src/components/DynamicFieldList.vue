<template>
  <div class="form-group">
    <label class="form-label mb-2">{{ label }}</label>
    <div class="flex flex-col gap-2">
      <div v-for="(item, i) in modelValue" :key="i"
        class="flex gap-2 items-start animate-fade-up" :style="{ animationDelay: `${i * 40}ms` }">
        <input v-if="fieldType === 'input'" class="form-input flex-1"
          :placeholder="placeholder" :value="item" @input="update(i, $event.target.value)" />
        <textarea v-else class="form-textarea flex-1"
          :placeholder="placeholder" :value="item" @input="update(i, $event.target.value)" rows="2"></textarea>
        <button v-if="modelValue.length > 1" type="button"
          class="btn-icon w-8 h-8 shrink-0 hover:text-err hover:bg-bg-el"
          @click="remove(i)">✕</button>
      </div>
    </div>
    <button type="button" class="btn-ghost mt-2" @click="add">+ {{ addLabel }}</button>
  </div>
</template>

<script setup>
const props = defineProps({
  modelValue: { type: Array, required: true },
  label: { type: String, default: '' },
  placeholder: { type: String, default: '' },
  addLabel: { type: String, default: 'Tambah' },
  fieldType: { type: String, default: 'input' }
})
const emit = defineEmits(['update:modelValue'])
function update(i, v) { const a = [...props.modelValue]; a[i] = v; emit('update:modelValue', a) }
function add() { emit('update:modelValue', [...props.modelValue, '']) }
function remove(i) { emit('update:modelValue', props.modelValue.filter((_, j) => j !== i)) }
</script>
