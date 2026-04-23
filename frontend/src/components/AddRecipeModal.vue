<template>
  <div class="modal-bg fixed inset-0 bg-black/40 flex items-center justify-center z-200 p-4"
    :class="{ open: show }">
    <div class="modal-box bg-bg border border-bd rounded-lg w-full max-w-xl max-h-[85vh] overflow-y-auto">

      <!-- Header -->
      <div class="flex items-center justify-between px-6 py-4 border-b border-bd">
        <h2 class="text-base font-semibold text-tx">Tambah Resep Baru</h2>
        <button class="btn-icon w-7 h-7" @click="$emit('close')">✕</button>
      </div>

      <!-- Form -->
      <div class="p-6">
        <form @submit.prevent="handleSubmit">
          <div class="form-group">
            <label class="form-label">Nama Resep *</label>
            <input class="form-input" v-model="form.nama" placeholder="Contoh: Nasi Goreng Spesial" />
            <div class="form-error" v-if="errors.nama">{{ errors.nama }}</div>
          </div>

          <div class="grid grid-cols-2 gap-3 max-sm:grid-cols-1">
            <div class="form-group">
              <label class="form-label">Kategori *</label>
              <select class="form-select" v-model="form.kategori">
                <option value="">Pilih Kategori</option>
                <option v-for="k in kategoriOptions" :key="k" :value="k">{{ k }}</option>
              </select>
              <div class="form-error" v-if="errors.kategori">{{ errors.kategori }}</div>
            </div>
            <div class="form-group">
              <label class="form-label">Tingkat Kesulitan *</label>
              <select class="form-select" v-model="form.tingkat_kesulitan">
                <option value="">Pilih Tingkat</option>
                <option value="Mudah">Mudah</option>
                <option value="Sedang">Sedang</option>
                <option value="Sulit">Sulit</option>
              </select>
              <div class="form-error" v-if="errors.tingkat_kesulitan">{{ errors.tingkat_kesulitan }}</div>
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">Deskripsi</label>
            <textarea class="form-textarea" v-model="form.deskripsi"
              placeholder="Deskripsi singkat resep..." rows="3"></textarea>
          </div>

          <div class="grid grid-cols-2 gap-3 max-sm:grid-cols-1">
            <div class="form-group">
              <label class="form-label">Waktu Masak</label>
              <input class="form-input" v-model="form.waktu_masak" placeholder="Contoh: 30 menit" />
            </div>
            <div class="form-group">
              <label class="form-label">Porsi</label>
              <input class="form-input" v-model="form.porsi" placeholder="Contoh: 4 porsi" />
            </div>
          </div>

          <div class="form-group">
            <label class="form-label">URL Gambar</label>
            <input class="form-input" v-model="form.gambar_url" placeholder="https://contoh.com/gambar.jpg" />
            <img v-if="form.gambar_url" :src="form.gambar_url"
              class="mt-2 w-full h-32 object-cover rounded-lg bg-bg-s"
              @error="$event.target.style.display='none'" />
          </div>

          <DynamicFieldList v-model="form.bahan" label="Bahan-Bahan *"
            placeholder="Contoh: 2 siung bawang putih" addLabel="Tambah Bahan" fieldType="input" />
          <div class="form-error" v-if="errors.bahan">{{ errors.bahan }}</div>

          <DynamicFieldList v-model="form.langkah" label="Langkah-Langkah *"
            placeholder="Jelaskan langkah memasak..." addLabel="Tambah Langkah" fieldType="textarea" />
          <div class="form-error" v-if="errors.langkah">{{ errors.langkah }}</div>

          <div class="flex gap-2 justify-end mt-6 pt-4 border-t border-bd">
            <button type="button" class="btn-secondary" @click="$emit('close')">Batal</button>
            <button type="submit" class="btn-primary" :disabled="isSubmitting">
              {{ isSubmitting ? 'Menyimpan...' : 'Simpan Resep' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>

  <ConfirmDialog
    :show="showConfirm"
    title="Simpan Resep?"
    message="Pastikan data yang Anda masukkan sudah benar sebelum menyimpan."
    @confirm="confirmSubmit"
    @cancel="showConfirm = false"
  />
</template>

<script setup>
import { reactive, ref, watch } from 'vue'
import { useResepStore } from '../stores/resepStore'
import DynamicFieldList from './DynamicFieldList.vue'
import ConfirmDialog from './ConfirmDialog.vue'

const props = defineProps({ show: { type: Boolean, default: false } })
const emit = defineEmits(['close', 'success'])
const { addRecipe, addToast } = useResepStore()
const kategoriOptions = ['Makanan Berat', 'Makanan Ringan', 'Minuman', 'Dessert', 'Sambal & Bumbu']
const initialForm = () => ({ nama: '', kategori: '', tingkat_kesulitan: '', deskripsi: '', waktu_masak: '', porsi: '', gambar_url: '', bahan: [''], langkah: [''] })
const form = reactive(initialForm())
const errors = reactive({})
const showConfirm = ref(false)
const isSubmitting = ref(false)

watch(() => props.show, (val) => {
  if (val) { Object.assign(form, initialForm()); Object.keys(errors).forEach(k => delete errors[k]) }
})

watch(() => form.nama, (v) => { if (v.trim()) delete errors.nama })
watch(() => form.kategori, (v) => { if (v) delete errors.kategori })
watch(() => form.tingkat_kesulitan, (v) => { if (v) delete errors.tingkat_kesulitan })
watch(() => form.bahan, (v) => { if (v.some(b => b.trim())) delete errors.bahan }, { deep: true })
watch(() => form.langkah, (v) => { if (v.some(l => l.trim())) delete errors.langkah }, { deep: true })

function validate() {
  Object.keys(errors).forEach(k => delete errors[k])
  let valid = true
  if (!form.nama.trim()) { errors.nama = 'Nama resep wajib diisi'; valid = false }
  if (!form.kategori) { errors.kategori = 'Kategori wajib dipilih'; valid = false }
  if (!form.tingkat_kesulitan) { errors.tingkat_kesulitan = 'Tingkat kesulitan wajib dipilih'; valid = false }
  if (form.bahan.filter(b => b.trim()).length === 0) { errors.bahan = 'Minimal harus ada 1 bahan'; valid = false }
  if (form.langkah.filter(l => l.trim()).length === 0) { errors.langkah = 'Minimal harus ada 1 langkah'; valid = false }
  return valid
}

function handleSubmit() { if (!validate()) return; showConfirm.value = true }

async function confirmSubmit() {
  showConfirm.value = false
  isSubmitting.value = true
  try {
    const payload = {
      nama: form.nama.trim(), kategori: form.kategori, tingkat_kesulitan: form.tingkat_kesulitan,
      deskripsi: form.deskripsi.trim(), waktu_masak: form.waktu_masak.trim(), porsi: form.porsi.trim(),
      gambar_url: form.gambar_url.trim(),
      bahan: form.bahan.filter(b => b.trim()).map(b => ({ nama_bahan: b.trim(), jumlah: '' })),
      langkah: form.langkah.filter(l => l.trim()).map(l => ({ instruksi: l.trim() }))
    }
    await addRecipe(payload)
    addToast('Resep berhasil ditambahkan!', 'success')
    emit('success'); emit('close')
  } catch (err) {
    addToast(err.errors ? err.errors.join(', ') : 'Gagal menambahkan resep', 'error')
  } finally { isSubmitting.value = false }
}
</script>
