<script setup lang="ts">
interface Patient {
  id: string
  name: string
  age: number
  gender: string
}

const patient = ref<Patient>({
  id: 'P-001',
  name: 'Ahmad Susanto',
  age: 58,
  gender: 'Laki-laki'
})

const lastPredictionDate = '2025-04-01'

const currentRisk = ref({
  level: 'Tinggi',
  percentage: 78
})

const riskTrendData = [
  { date: '2025-01', score: 68 },
  { date: '2025-02', score: 55 },
  { date: '2025-03', score: 72 },
  { date: '2025-04', score: 78 },
]

const xaiFeatures = ref([
  { feature: 'Tekanan Darah Sistolik', impact: 0.42, value: '135 mmHg', status: 'Tinggi', direction: 'up' },
  { feature: 'Kolesterol Total', impact: 0.28, value: '210 mg/dL', status: 'Borderline', direction: 'up' },
  { feature: 'BMI', impact: 0.15, value: '27.8', status: 'Overweight', direction: 'up' },
  { feature: 'Usia', impact: 0.1, value: '58 tahun', status: 'Risiko', direction: 'up' },
  { feature: 'Durasi Diabetes', impact: 0.05, value: '4 tahun', status: 'Sedang', direction: 'neutral' },
])

const showScenarioPanel = ref(false)
const simulationParams = ref({
  systolicBP: 135,
  diastolicBP: 85,
  bmi: 27.8,
  cholesterol: 210,
  bloodSugar: 158
})

const simulatedRisk = computed(() => {
  let score = 78
  if (simulationParams.value.systolicBP < 130) score -= 10
  if (simulationParams.value.systolicBP >= 140) score += 8
  if (simulationParams.value.bmi < 25) score -= 5
  if (simulationParams.value.cholesterol < 200) score -= 7
  if (simulationParams.value.bloodSugar < 140) score -= 6
  return Math.max(10, Math.min(95, score))
})

const simulatedRiskLevel = computed(() => {
  if (simulatedRisk.value >= 70) return 'Tinggi'
  if (simulatedRisk.value >= 50) return 'Sedang'
  return 'Rendah'
})

const simulationInsight = computed(() => {
  if (simulationParams.value.systolicBP < 125) {
    return 'Menurunkan tekanan darah 10 mmHg → risiko turun dari 78% menjadi 68% (Risiko Sedang)'
  }
  if (simulationParams.value.bmi >= 30) {
    return 'Perubahan BMI signifikan meningkatkan risiko kardiovaskular'
  }
  if (simulationParams.value.cholesterol < 190) {
    return 'Penurunan kolesterol total dapat mengurangi risiko hingga 7%'
  }
  return 'Parameter berada dalam rentang normal, risiko relatif stabil'
})

const clinicalTimeline = ref([
  { date: '2025-01', risk: 68, bp: '140/90', cholesterol: 245, sugar: 180 },
  { date: '2025-02', risk: 55, bp: '145/95', cholesterol: 238, sugar: 175 },
  { date: '2025-03', risk: 72, bp: '138/88', cholesterol: 220, sugar: 165 },
  { date: '2025-04', risk: 78, bp: '135/85', cholesterol: 210, sugar: 158 },
])

const selectedFeature = ref<string | null>(null)

const getRiskCardColor = (risk: string) => {
  const colors: Record<string, string> = {
    'Tinggi': 'from-red-500 to-red-600',
    'Sedang': 'from-amber-500 to-amber-600',
    'Rendah': 'from-green-500 to-green-600'
  }
  return colors[risk] || 'from-gray-500 to-gray-600'
}

const getRiskTextColor = (risk: string) => {
  const colors: Record<string, string> = {
    'Tinggi': 'text-red-500',
    'Sedang': 'text-amber-500',
    'Rendah': 'text-green-500'
  }
  return colors[risk] || 'text-gray-500'
}

const getImpactColor = (direction: string) => {
  if (direction === 'up') return 'bg-red-500'
  if (direction === 'down') return 'bg-green-500'
  return 'bg-slate-400'
}

const handleBack = () => { navigateTo('/datapasien') }
const handleExport = () => { console.log('Export hasil prediksi') }
const handleScenarioSimulation = () => { showScenarioPanel.value = true }
const handleCloseSimulation = () => { showScenarioPanel.value = false }
const handleFeatureClick = (feature: string) => { selectedFeature.value = selectedFeature.value === feature ? null : feature }
</script>

<template>
  <div class="space-y-6">
    <!-- Header / Sub-Topbar -->
    <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-4">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-4">
          <button @click="handleBack" class="p-2 hover:bg-slate-100 rounded-lg transition-colors">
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
          <span class="text-sm text-slate-500">Prediksi terakhir: {{ lastPredictionDate }}</span>
          <button @click="handleExport" class="flex items-center gap-2 px-4 py-2 border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 transition-colors">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z"/>
            </svg>
            Export Hasil
          </button>
        </div>
      </div>
    </div>

    <!-- b. Panel Prediksi Risiko -->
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
          <button @click="handleScenarioSimulation" class="flex items-center gap-2 px-5 py-2.5 bg-white text-slate-700 rounded-xl hover:bg-slate-50 transition-all shadow-lg font-medium">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
            </svg>
            Scenario Simulation
          </button>
        </div>
      </div>
      
      <!-- Trend Risiko -->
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

    <!-- c. Panel Explainable AI (XAI) -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- SHAP/LIME Heatmap -->
      <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h2 class="text-lg font-semibold text-slate-800 mb-4">SHAP Heatmap - Kontribusi Fitur</h2>
        <div class="space-y-3">
          <div v-for="(item, index) in xaiFeatures" :key="index" 
               @click="handleFeatureClick(item.feature)"
               class="p-3 rounded-lg border cursor-pointer transition-all"
               :class="selectedFeature === item.feature ? 'border-emerald-500 bg-emerald-50' : 'border-slate-200 hover:border-slate-300'">
            <div class="flex items-center justify-between mb-2">
              <span class="font-medium text-slate-700">{{ item.feature }}</span>
              <span class="text-sm text-slate-500">{{ item.value }}</span>
            </div>
            <div class="flex items-center gap-3">
              <div class="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
                <div class="h-full rounded-full" :class="getImpactColor(item.direction)" :style="{ width: `${item.impact * 100}%` }"></div>
              </div>
              <span class="text-xs font-medium" :class="item.direction === 'up' ? 'text-red-600' : item.direction === 'down' ? 'text-green-600' : 'text-slate-500'">
                {{ item.direction === 'up' ? '↑' : item.direction === 'down' ? '↓' : '→' }} {{ (item.impact * 100).toFixed(0) }}%
              </span>
            </div>
            <div v-if="selectedFeature === item.feature" class="mt-2 text-xs text-slate-600 bg-slate-50 p-2 rounded">
              <strong>Kontribusi:</strong> Fitur ini meningkatkan risiko kardiovaskular sebesar {{ (item.impact * 100).toFixed(0) }}% dibanding baseline
            </div>
          </div>
        </div>
      </div>

      <!-- Top Contributing Features -->
      <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <h2 class="text-lg font-semibold text-slate-800 mb-4">Top Contributing Features</h2>
        <div class="space-y-4">
          <div v-for="(item, index) in xaiFeatures" :key="index" 
               @click="handleFeatureClick(item.feature)"
               class="flex items-center gap-4 p-3 rounded-lg cursor-pointer hover:bg-slate-50 transition-colors"
               :class="selectedFeature === item.feature ? 'bg-emerald-50' : ''">
            <div class="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                 :class="index === 0 ? 'bg-red-100 text-red-600' : index === 1 ? 'bg-orange-100 text-orange-600' : index === 2 ? 'bg-amber-100 text-amber-600' : 'bg-slate-100 text-slate-600'">
              {{ index + 1 }}
            </div>
            <div class="flex-1">
              <p class="font-medium text-slate-800">{{ item.feature }}</p>
              <p class="text-xs text-slate-500">{{ item.status }}</p>
            </div>
            <div class="text-right">
              <p class="font-bold" :class="getRiskTextColor(item.status)">+{{ (item.impact * 100).toFixed(0) }}%</p>
              <p class="text-xs text-slate-500">SHAP value</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- d. Scenario Simulation / What-If Analysis -->
    <div v-if="showScenarioPanel" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div class="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div class="p-6 border-b border-slate-200 flex items-center justify-between sticky top-0 bg-white">
          <h2 class="text-xl font-bold text-slate-800">Scenario Simulation - What-If Analysis</h2>
          <button @click="handleCloseSimulation" class="p-2 hover:bg-slate-100 rounded-lg">
            <svg class="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>
        
        <div class="p-6 space-y-6">
          <!-- Input Sliders -->
          <div class="space-y-5">
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-2">Tekanan Darah Sistolik (mmHg)</label>
              <div class="flex items-center gap-4">
                <input type="range" v-model="simulationParams.systolicBP" min="90" max="180" class="flex-1 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer">
                <input type="number" v-model="simulationParams.systolicBP" class="w-20 px-3 py-2 border border-slate-200 rounded-lg text-center">
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-2">Tekanan Darah Diastolik (mmHg)</label>
              <div class="flex items-center gap-4">
                <input type="range" v-model="simulationParams.diastolicBP" min="60" max="110" class="flex-1 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer">
                <input type="number" v-model="simulationParams.diastolicBP" class="w-20 px-3 py-2 border border-slate-200 rounded-lg text-center">
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-2">BMI</label>
              <div class="flex items-center gap-4">
                <input type="range" v-model="simulationParams.bmi" min="18" max="40" step="0.1" class="flex-1 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer">
                <input type="number" v-model="simulationParams.bmi" class="w-20 px-3 py-2 border border-slate-200 rounded-lg text-center">
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-2">Kolesterol Total (mg/dL)</label>
              <div class="flex items-center gap-4">
                <input type="range" v-model="simulationParams.cholesterol" min="150" max="300" class="flex-1 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer">
                <input type="number" v-model="simulationParams.cholesterol" class="w-20 px-3 py-2 border border-slate-200 rounded-lg text-center">
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-slate-700 mb-2">Gula Darah (mg/dL)</label>
              <div class="flex items-center gap-4">
                <input type="range" v-model="simulationParams.bloodSugar" min="70" max="250" class="flex-1 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer">
                <input type="number" v-model="simulationParams.bloodSugar" class="w-20 px-3 py-2 border border-slate-200 rounded-lg text-center">
              </div>
            </div>
          </div>

          <!-- Prediksi Risiko Real-time -->
          <div :class="['rounded-xl p-6', getRiskCardColor(simulatedRiskLevel)]">
            <div class="text-white text-center">
              <p class="text-emerald-100">Prediksi Risiko Real-time</p>
              <div class="flex items-baseline justify-center gap-3 mt-2">
                <span class="text-5xl font-bold">{{ simulatedRisk }}%</span>
                <span class="text-xl text-emerald-100">Probabilitas</span>
              </div>
              <span class="inline-block mt-3 px-4 py-2 bg-white/20 rounded-full text-lg font-semibold">
                Risiko {{ simulatedRiskLevel }}
              </span>
            </div>
          </div>

          <!-- Insight Otomatis -->
          <div class="bg-slate-50 rounded-xl p-4 border border-slate-200">
            <h4 class="font-semibold text-slate-800 mb-2 flex items-center gap-2">
              <svg class="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              Insight Otomatis
            </h4>
            <p class="text-sm text-slate-600">{{ simulationInsight }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- e. Panel Timeline / Historis -->
    <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <h2 class="text-lg font-semibold text-slate-800 mb-6">Timeline & Riwayat Prediksi</h2>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="text-left text-slate-500 border-b border-slate-200">
              <th class="pb-3 font-medium">Tanggal</th>
              <th class="pb-3 font-medium">Risiko</th>
              <th class="pb-3 font-medium">Tekanan Darah</th>
              <th class="pb-3 font-medium">Kolesterol</th>
              <th class="pb-3 font-medium">Gula Darah</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, index) in clinicalTimeline" :key="index" class="border-b border-slate-100 hover:bg-slate-50">
              <td class="py-3 text-slate-700 font-medium">{{ item.date }}</td>
              <td class="py-3">
                <div class="flex items-center gap-2">
                  <div class="w-16 h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div class="h-full rounded-full" :style="{ width: `${item.risk}%`, backgroundColor: item.risk >= 70 ? '#ef4444' : item.risk >= 50 ? '#f59e0b' : '#22c55e' }"></div>
                  </div>
                  <span class="text-xs font-medium" :class="item.risk >= 70 ? 'text-red-600' : item.risk >= 50 ? 'text-amber-600' : 'text-green-600'">{{ item.risk }}%</span>
                </div>
              </td>
              <td class="py-3 text-slate-600">{{ item.bp }}</td>
              <td class="py-3 text-slate-600">{{ item.cholesterol }} mg/dL</td>
              <td class="py-3 text-slate-600">{{ item.sugar }} mg/dL</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<style scoped>
input[type="range"]::-webkit-slider-thumb {
  -webkit-appearance: none;
  appearance: none;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #10b981;
  cursor: pointer;
}
input[type="range"]::-moz-range-thumb {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #10b981;
  cursor: pointer;
  border: none;
}
</style>