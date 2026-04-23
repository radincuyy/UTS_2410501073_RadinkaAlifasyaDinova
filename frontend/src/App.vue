<template>
  <Navbar />
  <ToastNotification :toasts="state.toasts" />
  <router-view v-slot="{ Component }">
    <transition name="page" mode="out-in">
      <component :is="Component" />
    </transition>
  </router-view>
</template>

<script setup>
import Navbar from './components/Navbar.vue'
import ToastNotification from './components/ToastNotification.vue'
import { useResepStore } from './stores/resepStore'

const { state } = useResepStore()
</script>
