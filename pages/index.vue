<script setup lang="ts">
import StatCard from '~/components/dashboard/StatCard.vue'
import RiskChart from '~/components/dashboard/RiskChart.vue'
import XAIPanel from '~/components/dashboard/XAIPanel.vue'

const stats = [
  { title: 'Total Pasien', value: 128, subtitle: '5 baru hari ini', icon: 'users', color: 'blue' as const, trend: '↑ 5 baru hari ini' },
  { title: 'High Risk', value: 35, subtitle: '27% dari total', icon: 'warning', color: 'red' as const },
  { title: 'Medium Risk', value: 42, subtitle: '33% dari total', icon: 'info', color: 'amber' as const },
  { title: 'Low Risk', value: 51, subtitle: '40% dari total', icon: 'check', color: 'green' as const },
  { title: 'Prediksi Hari Ini', value: 12, subtitle: 'Latest: 20:30', icon: 'chart', color: 'purple' as const },
]

const riskData = [
  { name: 'High', value: 35, color: 'bg-gradient-to-t from-red-500 to-red-400' },
  { name: 'Medium', value: 42, color: 'bg-gradient-to-t from-amber-500 to-amber-400' },
  { name: 'Low', value: 51, color: 'bg-gradient-to-t from-green-500 to-green-400' },
]

const shapData = [
  { feature: 'Tekanan Darah', impact: 0.45 },
  { feature: 'Kolesterol', impact: 0.32 },
  { feature: 'BMI', impact: 0.18 },
  { feature: 'Usia', impact: 0.12 },
  { feature: 'Merokok', impact: 0.08 },
]

const recentPredictions = [
  { id: 1, name: 'Ahmad Susanto', risk: 'High', date: '20:30', age: 58 },
  { id: 2, name: 'Siti Rahayu', risk: 'Low', date: '19:45', age: 42 },
  { id: 3, name: 'Budi Santoso', risk: 'Medium', date: '18:20', age: 65 },
  { id: 4, name: 'Dewi Lestari', risk: 'Low', date: '17:15', age: 38 },
]

const getRiskColor = (risk: string) => {
  const colors: Record<string, string> = {
    'High': 'bg-red-100 text-red-700',
    'Medium': 'bg-amber-100 text-amber-700',
    'Low': 'bg-green-100 text-green-700'
  }
  return colors[risk] || 'bg-gray-100 text-gray-700'
}
</script>

<template>
  <div class="space-y-6">
    <!-- Level 1: Risk Summary Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
      <StatCard v-for="stat in stats" v-bind="stat" :key="stat.title" />
    </div>

    <!-- Level 1: Charts -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <RiskChart :data="riskData" />
      
      <div class="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <h3 class="text-lg font-semibold text-slate-800 mb-4">Tekanan Darah & Kolesterol</h3>
        <div class="grid grid-cols-5 gap-2 text-center text-xs">
          <div class="col-span-1"></div>
          <div class="font-medium text-slate-600">Normal</div>
          <div class="font-medium text-slate-600">Pre-HTN</div>
          <div class="font-medium text-slate-600">HTN 1</div>
          <div class="font-medium text-slate-600">HTN 2</div>
          
          <div class="font-medium text-slate-600 text-right pr-2">Normal</div>
          <div class="bg-green-500/20 p-3 rounded-lg">12</div>
          <div class="bg-green-400/20 p-3 rounded-lg">8</div>
          <div class="bg-yellow-400/20 p-3 rounded-lg">5</div>
          <div class="bg-red-400/20 p-3 rounded-lg">2</div>
          
          <div class="font-medium text-slate-600 text-right pr-2">Borderline</div>
          <div class="bg-green-400/20 p-3 rounded-lg">6</div>
          <div class="bg-yellow-400/20 p-3 rounded-lg">9</div>
          <div class="bg-orange-400/20 p-3 rounded-lg">7</div>
          <div class="bg-red-400/20 p-3 rounded-lg">3</div>
          
          <div class="font-medium text-slate-600 text-right pr-2">Tinggi</div>
          <div class="bg-yellow-400/20 p-3 rounded-lg">3</div>
          <div class="bg-orange-400/20 p-3 rounded-lg">5</div>
          <div class="bg-red-400/20 p-3 rounded-lg">8</div>
          <div class="bg-red-600/20 p-3 rounded-lg">4</div>
        </div>
        <div class="flex justify-center gap-6 mt-4 text-xs">
          <span class="flex items-center gap-1"><span class="w-3 h-3 bg-green-500/30 rounded"></span> Rendah</span>
          <span class="flex items-center gap-1"><span class="w-3 h-3 bg-yellow-500/30 rounded"></span> Sedang</span>
          <span class="flex items-center gap-1"><span class="w-3 h-3 bg-red-500/30 rounded"></span> Tinggi</span>
        </div>
      </div>
    </div>

    <!-- Level 2 & 3 -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- Level 2: Patient Table -->
      <div class="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
        <div class="flex items-center justify-between mb-4">
          <h3 class="text-lg font-semibold text-slate-800">Prediksi Terbaru</h3>
          <NuxtLink to="/patients" class="text-sm text-emerald-600 hover:text-emerald-800 font-medium">Lihat Semua →</NuxtLink>
        </div>
        <div class="overflow-x-auto">
          <table class="w-full text-sm">
            <thead>
              <tr class="text-left text-slate-500 border-b border-slate-200">
                <th class="pb-3 font-medium">Nama</th>
                <th class="pb-3 font-medium">Umur</th>
                <th class="pb-3 font-medium">Risiko</th>
                <th class="pb-3 font-medium">Waktu</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="pred in recentPredictions" :key="pred.id" class="border-b border-slate-100 hover:bg-slate-50">
                <td class="py-3 font-medium text-slate-800">{{ pred.name }}</td>
                <td class="py-3 text-slate-600">{{ pred.age }} th</td>
                <td class="py-3">
                  <span class="px-2.5 py-1 rounded-full text-xs font-medium" :class="getRiskColor(pred.risk)">
                    {{ pred.risk }}
                  </span>
                </td>
                <td class="py-3 text-slate-500">{{ pred.date }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Level 3: XAI Panel -->
      <XAIPanel :data="shapData" model="XGBoost" />
    </div>
  </div>
</template>