<script setup lang="ts">
defineProps<{
  riskFilter?: string
}>()

const emit = defineEmits<{
  'add-patient': []
  'export-pdf': []
  'export-csv': []
  'update:riskFilter': [value: string]
}>()
</script>

<template>
  <div class="bg-white rounded-xl p-4 shadow-sm border border-slate-100">
    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <!-- Title -->
      <div>
        <h1 class="text-xl sm:text-2xl font-bold text-slate-800">Data Pasien</h1>
        <p class="text-sm text-slate-500 hidden sm:block">Kelola data pasien dan lihat riwayat prediksi</p>
      </div>

      <!-- Actions -->
      <div class="flex flex-wrap items-center gap-2">
        <!-- Quick Risk Filter -->
        <select 
          :value="riskFilter || 'all'"
          @change="emit('update:riskFilter', ($event.target as HTMLSelectElement).value)"
          class="px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-xs sm:text-sm font-medium"
        >
          <option value="all">Semua Risiko</option>
          <option value="Tinggi">🔴 Tinggi</option>
          <option value="Sedang">🟡 Sedang</option>
          <option value="Rendah">🟢 Rendah</option>
        </select>

        <!-- Export Buttons -->
        <button 
          @click="emit('export-pdf')"
          class="flex items-center gap-1.5 px-3 py-2 border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 transition-colors font-medium text-xs sm:text-sm"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"/>
          </svg>
          <span class="hidden sm:inline">PDF</span>
        </button>
        <button 
          @click="emit('export-csv')"
          class="flex items-center gap-1.5 px-3 py-2 border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 transition-colors font-medium text-xs sm:text-sm"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
          </svg>
          <span class="hidden sm:inline">CSV</span>
        </button>

        <!-- Add Patient Button -->
        <button 
          @click="emit('add-patient')"
          class="flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg hover:from-emerald-600 hover:to-teal-600 transition-all shadow-md font-medium text-xs sm:text-sm"
        >
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
          </svg>
          <span class="hidden sm:inline">Tambah</span>
        </button>
      </div>
    </div>
  </div>
</template>