<script setup lang="ts">
const isSidebarOpen = ref(true)

</script>

<template>
  <div class="flex min-h-screen bg-slate-50">
    <Sidebar v-model:isOpen="isSidebarOpen" />
    <div class="flex-1 flex flex-col transition-all duration-300" :class="isSidebarOpen ? 'ml-64' : 'ml-20'">
      <Topbar />
      <main class="flex-1 p-6">
        <slot />
      </main>
    </div>
  </div>
</template>