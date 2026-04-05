<script setup lang="ts">
import XAIPanel from '~/components/dashboard/XAIPanel.vue'

interface Patient {
  id: string
  name: string
  age: number
  gender: string
  address: string
  phone: string
  bpjs: string
  registrationDate: string
  lastVisit: string
}

interface MedicalHistory {
  condition: string
  since: string
  status: string
}

interface VitalSign {
  date: string
  value: string | number
}

defineProps<{
  patient: Patient
  medicalHistory: MedicalHistory[]
  vitalSigns: {
    bloodPressure: VitalSign[]
    cholesterol: VitalSign[]
    bloodSugar: VitalSign[]
  }
  currentRisk: {
    level: string
    percentage: number
  }
  xaiFeatures: {
    feature: string
    impact: number
    value: string
    status: string
  }[]
  predictionHistory: {
    id: number
    date: string
    risk: string
    score: number
    doctor: string
  }[]
  lastPredictionDate?: string
}>()

const emit = defineEmits<{
  'new-prediction': []
  'export-pdf': []
  'edit-profile': [id: string]
  'back-to-list': []
  'scenario-simulation': []
}>()

const getRiskColor = (risk: string) => {
  const colors: Record<string, string> = {
    'Tinggi': 'bg-red-100 text-red-700 border-red-200',
    'Sedang': 'bg-amber-100 text-amber-700 border-amber-200',
    'Rendah': 'bg-green-100 text-green-700 border-green-200'
  }
  return colors[risk] || 'bg-gray-100 text-gray-700'
}

const getRiskCardColor = (risk: string) => {
  const colors: Record<string, string> = {
    'Tinggi': 'from-red-500 to-red-600',
    'Sedang': 'from-amber-500 to-amber-600',
    'Rendah': 'from-green-500 to-green-600'
  }
  return colors[risk] || 'from-gray-500 to-gray-600'
}

const riskTrendData = [
  { date: '2025-01', score: 68 },
  { date: '2025-02', score: 55 },
  { date: '2025-03', score: 72 },
  { date: '2025-04', score: 78 },
]
</script>

<template>
  <div class="space-y-6">
    <!-- Sub-Topbar: Patient Info & Actions -->
    <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-4">
          <button @click="$emit('back-to-list')" class="p-2 hover:bg-slate-100 rounded-lg transition-colors">
            <svg class="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
            </svg>
          </button>
          <div>
            <h1 class="text-xl font-bold text-slate-800">{{ patient.name }}</h1>
            <p class="text-sm text-slate-500">ID: {{ patient.id }} • {{ patient.gender }} • {{ patient.age }} tahun</p>
          </div>
        </div>
        <div class="flex items-center gap-3">
          <div v-if="lastPredictionDate" class="text-sm text-slate-500">
            Prediksi terakhir: {{ lastPredictionDate }}
          </div>
          <button @click="$emit('export-pdf')" class="flex items-center gap-2 px-4 py-2 border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 transition-colors">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"/>
            </svg>
            Export Hasil
          </button>
        </div>
      </div>
    </div>

    <!-- Risk Prediction Panel -->
    <div class="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div :class="['bg-gradient-to-r p-6', getRiskCardColor(currentRisk.level)]">
        <div class="flex items-center justify-between">
          <div class="text-white">
            <p class="text-emerald-100 text-sm">Prediksi Risiko Kardiovaskular</p>
            <div class="flex items-baseline gap-3 mt-1">
              <span class="text-4xl font-bold">{{ currentRisk.percentage }}%</span>
              <span class="text-xl text-emerald-100">Probabilitas</span>
            </div>
            <span class="inline-block mt-2 px-3 py-1 bg-white/20 rounded-full text-sm font-medium">
              Risiko {{ currentRisk.level }}
            </span>
          </div>
          <button @click="$emit('scenario-simulation')" class="flex items-center gap-2 px-5 py-2.5 bg-white text-slate-700 rounded-xl hover:bg-slate-50 transition-all shadow-lg font-medium">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
            </svg>
            Scenario Simulation
          </button>
        </div>
      </div>
      
      <!-- Risk Trend Chart -->
      <div class="p-6 border-t border-slate-100">
        <h3 class="text-sm font-medium text-slate-600 mb-4">Tren Risiko Pasien</h3>
        <div class="flex items-end gap-2 h-24">
          <div v-for="(item, index) in riskTrendData" :key="index" class="flex-1 flex flex-col items-center gap-1">
            <div class="w-full bg-slate-100 rounded-t" :style="{ height: `${item.score}%`, backgroundColor: item.score >= 70 ? '#ef4444' : item.score >= 50 ? '#f59e0b' : '#22c55e' }"></div>
            <span class="text-xs text-slate-500">{{ item.date }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Action Buttons -->
    <div class="flex gap-4">
      <button @click="$emit('new-prediction')" class="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl hover:from-emerald-600 hover:to-teal-600 transition-all shadow-lg shadow-emerald-500/30 font-medium">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
        </svg>
        Prediksi Baru
      </button>
      <button @click="$emit('edit-profile', patient.id)" class="flex items-center gap-2 px-5 py-2.5 border border-slate-200 text-slate-600 rounded-xl hover:bg-slate-50 transition-colors font-medium">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
        </svg>
        Edit Profil
      </button>
    </div>

    <!-- Main Content Grid -->
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <!-- Left: Profile & Medical Info -->
      <div class="lg:col-span-2 space-y-6">
        <!-- Patient Info -->
        <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 class="text-lg font-semibold text-slate-800 mb-4">Informasi Pasien</h2>
          <div class="grid grid-cols-2 gap-4">
            <div class="p-4 bg-slate-50 rounded-lg">
              <p class="text-xs text-slate-500">Alamat</p>
              <p class="text-sm font-medium text-slate-800">{{ patient.address }}</p>
            </div>
            <div class="p-4 bg-slate-50 rounded-lg">
              <p class="text-xs text-slate-500">Registrasi</p>
              <p class="text-sm font-medium text-slate-800">{{ patient.registrationDate }}</p>
            </div>
          </div>
        </div>

        <!-- Medical History -->
        <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 class="text-lg font-semibold text-slate-800 mb-4">Riwayat Medis</h2>
          <div class="space-y-3">
            <div v-for="(item, index) in medicalHistory" :key="index" class="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center text-red-600">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
                  </svg>
                </div>
                <div>
                  <p class="font-medium text-slate-800">{{ item.condition }}</p>
                  <p class="text-xs text-slate-500"> Sejak {{ item.since }}</p>
                </div>
              </div>
              <span class="px-3 py-1 bg-red-100 text-red-700 text-xs font-medium rounded-full">
                {{ item.status }}
              </span>
            </div>
          </div>
        </div>

        <!-- Vital Signs Charts -->
        <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 class="text-lg font-semibold text-slate-800 mb-4">Tanda Vital</h2>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <p class="text-sm font-medium text-slate-600 mb-2">Tekanan Darah</p>
              <div class="flex items-end gap-1 h-24">
                <div v-for="(item, index) in vitalSigns.bloodPressure" :key="index" class="flex-1 bg-red-400 rounded-t" :style="{ height: '60px' }"></div>
              </div>
            </div>
            <div>
              <p class="text-sm font-medium text-slate-600 mb-2">Kolesterol</p>
              <div class="flex items-end gap-1 h-24">
                <div v-for="(item, index) in vitalSigns.cholesterol" :key="index" class="flex-1 bg-amber-400 rounded-t" :style="{ height: '80px' }"></div>
              </div>
            </div>
            <div>
              <p class="text-sm font-medium text-slate-600 mb-2">Gula Darah</p>
              <div class="flex items-end gap-1 h-24">
                <div v-for="(item, index) in vitalSigns.bloodSugar" :key="index" class="flex-1 bg-purple-400 rounded-t" :style="{ height: '70px' }"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Prediction History -->
        <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 class="text-lg font-semibold text-slate-800 mb-4">Riwayat Prediksi</h2>
          <div class="overflow-x-auto">
            <table class="w-full text-sm">
              <thead>
                <tr class="text-left text-slate-500 border-b border-slate-200">
                  <th class="pb-3 font-medium">Tanggal</th>
                  <th class="pb-3 font-medium">Risiko</th>
                  <th class="pb-3 font-medium">Skor</th>
                  <th class="pb-3 font-medium">Dokter</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="item in predictionHistory" :key="item.id" class="border-b border-slate-100 hover:bg-slate-50">
                  <td class="py-3 text-slate-700">{{ item.date }}</td>
                  <td class="py-3">
                    <span class="px-2 py-1 rounded-full text-xs font-medium" :class="getRiskColor(item.risk)">
                      {{ item.risk }}
                    </span>
                  </td>
                  <td class="py-3 font-medium text-slate-800">{{ item.score }}%</td>
                  <td class="py-3 text-slate-600">{{ item.doctor }}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Right: Risk & XAI -->
      <div class="space-y-6">
        <!-- Current Risk -->
        <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 class="text-lg font-semibold text-slate-800 mb-4">Risiko Saat Ini</h2>
          <div class="text-center py-4">
            <div class="relative w-32 h-32 mx-auto mb-4">
              <svg class="w-32 h-32 transform -rotate-90">
                <circle cx="64" cy="64" r="56" stroke="#e2e8f0" stroke-width="12" fill="none" />
                <circle 
                  cx="64" cy="64" r="56" 
                  :stroke="currentRisk.level === 'Tinggi' ? '#ef4444' : currentRisk.level === 'Sedang' ? '#f59e0b' : '#22c55e'" 
                  stroke-width="12" 
                  fill="none" 
                  stroke-dasharray="351.86"
                  :stroke-dashoffset="351.86 - (351.86 * currentRisk.percentage / 100)"
                  stroke-linecap="round"
                />
              </svg>
              <div class="absolute inset-0 flex items-center justify-center">
                <span class="text-3xl font-bold" :class="currentRisk.level === 'Tinggi' ? 'text-red-500' : currentRisk.level === 'Sedang' ? 'text-amber-500' : 'text-green-500'">
                  {{ currentRisk.percentage }}%
                </span>
              </div>
            </div>
            <span class="px-4 py-2 rounded-full text-sm font-semibold" :class="getRiskColor(currentRisk.level)">
              Risiko {{ currentRisk.level }}
            </span>
          </div>
        </div>

        <!-- XAI Panel -->
        <XAIPanel :data="xaiFeatures" model="XGBoost" />
      </div>
    </div>
  </div>
</template>