<script setup lang="ts">
const selectedReport = ref('patients')
const dateRange = ref({ start: '2025-01-01', end: '2025-04-05' })
const exportFormat = ref('pdf')

const reportTypes = [
  { id: 'patients', label: 'Laporan Data Pasien', icon: 'users', desc: 'Export semua data pasien dengan filter' },
  { id: 'predictions', label: 'Laporan Prediksi Risiko', icon: 'trending-up', desc: 'Riwayat prediksi risiko kardiovaskular' },
  { id: 'xai', label: 'Laporan XAI Analysis', icon: 'brain', desc: 'Detail analisis SHAP/LIME per pasien' },
  { id: 'summary', label: 'Ringkasan Statistik', icon: 'bar-chart', desc: 'Statistik risiko pasien secara keseluruhan' },
]

const patientReports = ref([
  { id: 1, name: 'Ahmad Susanto', risk: 'Tinggi', lastVisit: '2025-04-01', predictions: 5 },
  { id: 2, name: 'Siti Rahayu', risk: 'Rendah', lastVisit: '2025-04-02', predictions: 3 },
  { id: 3, name: 'Budi Santoso', risk: 'Sedang', lastVisit: '2025-03-28', predictions: 4 },
])

const handleExport = (format: string) => {
  console.log(`Exporting ${selectedReport.value} as ${format}`)
  alert(`Mengekspor laporan ${format.toUpperCase()}...`)
}

const handlePrint = () => {
  window.print()
}
</script>

<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <h1 class="text-2xl font-bold text-slate-800">Laporan / Export</h1>
      <p class="text-slate-500 mt-1">Ekspor data, grafik, dan hasil prediksi ke PDF atau CSV</p>
    </div>

    <!-- Report Type Selection -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <div v-for="report in reportTypes" :key="report.id" 
           @click="selectedReport = report.id"
           class="bg-white rounded-xl p-5 border-2 cursor-pointer transition-all"
           :class="selectedReport === report.id ? 'border-emerald-500 shadow-lg shadow-emerald-500/20' : 'border-slate-200 hover:border-slate-300'">
        <div class="flex items-center gap-3 mb-3">
          <div class="w-10 h-10 rounded-lg flex items-center justify-center"
               :class="selectedReport === report.id ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-600'">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path v-if="report.icon === 'users'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/>
              <path v-else-if="report.icon === 'trending-up'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"/>
              <path v-else-if="report.icon === 'brain'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
              <path v-else-if="report.icon === 'bar-chart'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
            </svg>
          </div>
          <h3 class="font-semibold text-slate-800">{{ report.label }}</h3>
        </div>
        <p class="text-sm text-slate-500">{{ report.desc }}</p>
      </div>
    </div>

    <!-- Date Range & Options -->
    <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <div class="flex flex-wrap items-end gap-4">
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">Tanggal Mulai</label>
          <input type="date" v-model="dateRange.start" class="px-4 py-2 border border-slate-200 rounded-lg">
        </div>
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">Tanggal Akhir</label>
          <input type="date" v-model="dateRange.end" class="px-4 py-2 border border-slate-200 rounded-lg">
        </div>
        <div>
          <label class="block text-sm font-medium text-slate-700 mb-1">Format Export</label>
          <select v-model="exportFormat" class="px-4 py-2 border border-slate-200 rounded-lg">
            <option value="pdf">PDF</option>
            <option value="csv">CSV</option>
            <option value="xlsx">Excel (XLSX)</option>
          </select>
        </div>
        <div class="flex gap-2 ml-auto">
          <button @click="handlePrint" class="flex items-center gap-2 px-4 py-2 border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"/>
            </svg>
            Print
          </button>
          <button @click="handleExport('pdf')" class="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
            </svg>
            Export {{ exportFormat.toUpperCase() }}
          </button>
        </div>
      </div>
    </div>

    <!-- Preview Data -->
    <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <h2 class="text-lg font-semibold text-slate-800 mb-4">Preview Data</h2>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="text-left text-slate-500 border-b border-slate-200">
              <th class="pb-3 font-medium">No</th>
              <th class="pb-3 font-medium">Nama Pasien</th>
              <th class="pb-3 font-medium">Risiko</th>
              <th class="pb-3 font-medium">Terakhir Kunjungan</th>
              <th class="pb-3 font-medium">Jumlah Prediksi</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in patientReports" :key="item.id" class="border-b border-slate-100 hover:bg-slate-50">
              <td class="py-3 text-slate-600">{{ item.id }}</td>
              <td class="py-3 font-medium text-slate-800">{{ item.name }}</td>
              <td class="py-3">
                <span class="px-2 py-1 rounded-full text-xs font-medium"
                      :class="item.risk === 'Tinggi' ? 'bg-red-100 text-red-700' : item.risk === 'Sedang' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'">
                  {{ item.risk }}
                </span>
              </td>
              <td class="py-3 text-slate-600">{{ item.lastVisit }}</td>
              <td class="py-3 text-slate-600">{{ item.predictions }}x</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="text-xs text-slate-500 mt-4">* Menampilkan 3 dari 12 pasien. Untuk melihat semua data, lakukan export.</p>
    </div>

    <!-- Quick Stats -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div class="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl p-5 text-white">
        <p class="text-emerald-100 text-sm">Total Pasien</p>
        <p class="text-3xl font-bold mt-1">12</p>
      </div>
      <div class="bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl p-5 text-white">
        <p class="text-amber-100 text-sm">Total Prediksi</p>
        <p class="text-3xl font-bold mt-1">48</p>
      </div>
      <div class="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl p-5 text-white">
        <p class="text-blue-100 text-sm">Periode Laporan</p>
        <p class="text-3xl font-bold mt-1">Jan - Apr 2025</p>
      </div>
    </div>
  </div>
</template>