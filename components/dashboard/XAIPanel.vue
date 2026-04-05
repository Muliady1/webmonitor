<script setup lang="ts">
defineProps<{
  data: { feature: string; impact: number }[]
  model?: string
}>()
</script>

<template>
  <div class="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
    <div class="flex items-center justify-between mb-4">
      <h3 class="text-lg font-semibold text-slate-800">Explainable AI (SHAP)</h3>
      <span v-if="model" class="text-xs bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-3 py-1.5 rounded-lg font-medium">{{ model }}</span>
    </div>
    <div class="space-y-4">
      <div v-for="(item, index) in data" :key="index">
        <div class="flex items-center justify-between mb-2">
          <span class="text-sm font-medium text-slate-700">{{ item.feature }}</span>
          <span class="text-sm font-bold text-emerald-600">{{ (item.impact * 100).toFixed(0) }}%</span>
        </div>
        <div class="h-2.5 bg-slate-100 rounded-full overflow-hidden">
          <div 
            class="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-500" 
            :style="{ width: (item.impact * 100) + '%' }"
          ></div>
        </div>
      </div>
    </div>
    <p class="text-xs text-slate-500 mt-4">Kontribusi fitur terhadap prediksi risiko</p>
  </div>
</template>