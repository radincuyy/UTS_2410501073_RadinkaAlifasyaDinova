<template>
  <nav class="sticky top-0 z-50 border-b border-bd bg-bg transition-colors duration-300">
    <div class="page-inner flex items-center justify-between h-14">
      <router-link to="/" class="text-base font-bold tracking-tight text-tx no-underline">
        Resep Nusantara
      </router-link>
      <div class="flex items-center gap-1">
        <router-link to="/" class="nav-link">Beranda</router-link>
        <router-link to="/tambah" class="nav-link-accent">+ Tambah</router-link>
        <button @click="toggle" class="btn-icon ml-2 w-8 h-8"
          :title="theme === 'light' ? 'Dark mode' : 'Light mode'">
          {{ theme === 'light' ? '☾' : '☀' }}
        </button>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useTheme } from '../stores/themeStore'
const { theme, toggle } = useTheme()
</script>
