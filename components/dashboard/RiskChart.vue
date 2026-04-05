<script setup lang="ts">
defineProps<{
  data: { name: string; value: number; color: string }[]
}>()
</script>

<template>
  <div class="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
    <h3 class="text-lg font-semibold text-slate-800 mb-4">Distribusi Risiko Kardiovaskular</h3>
    <div class="flex items-center justify-center h-48">
      <div class="flex items-end gap-8 h-full pb-4">
        <div v-for="item in data" :key="item.name" class="flex flex-col items-center">
          <div 
            class="w-16 rounded-t-lg transition-all duration-500"
            :class="item.color"
            :style="{ height: (item.value * 4) + 'px' }"
          ></div>
          <span class="text-xs text-slate-500 mt-3">{{ item.name }}</span>
          <span class="text-sm font-bold" :class="item.color.replace('from-', 'text-').replace(' to-', '-').split(' ')[1]">{{ item.value }}</span>
        </div>
      </div>
    </div>
  </div>
</template>