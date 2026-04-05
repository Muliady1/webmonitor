<script setup lang="ts">
defineProps<{
  stats: {
    total: number
    tinggi: number
    sedang: number
    rendah: number
  }
}>()
</script>

<template>
  <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
    <div class="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-slate-100">
      <p class="text-xs sm:text-sm text-slate-500">Total</p>
      <p class="text-xl sm:text-2xl font-bold text-slate-800">{{ stats.total }}</p>
    </div>
    <div class="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-slate-100">
      <p class="text-xs sm:text-sm text-slate-500">High Risk</p>
      <p class="text-xl sm:text-2xl font-bold text-red-500">{{ stats.tinggi }}</p>
    </div>
    <div class="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-slate-100">
      <p class="text-xs sm:text-sm text-slate-500">Medium Risk</p>
      <p class="text-xl sm:text-2xl font-bold text-amber-500">{{ stats.sedang }}</p>
    </div>
    <div class="bg-white rounded-xl p-3 sm:p-4 shadow-sm border border-slate-100">
      <p class="text-xs sm:text-sm text-slate-500">Low Risk</p>
      <p class="text-xl sm:text-2xl font-bold text-green-500">{{ stats.rendah }}</p>
    </div>
  </div>
</template>