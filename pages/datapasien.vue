<script setup lang="ts">
import PatientHeader from '~/components/patients/PatientHeader.vue'
import PatientStats from '~/components/patients/PatientStats.vue'
import PatientFilter from '~/components/patients/PatientFilter.vue'
import PatientTable from '~/components/patients/PatientTable.vue'
import PatientDetail from '~/components/patients/PatientDetail.vue'
import PatientQuickView from '~/components/patients/PatientQuickView.vue'

interface Patient {
  id: string
  name: string
  age: number
  gender: 'L' | 'P'
  risk: string
  lastVisit: string
  conditions: string[]
}

const patients = ref<Patient[]>([
  { id: 'P-001', name: 'Ahmad Susanto', age: 58, gender: 'L', risk: 'Tinggi', conditions: ['Hipertensi', 'Diabetes'], lastVisit: '2025-04-01' },
  { id: 'P-002', name: 'Siti Rahayu', age: 42, gender: 'P', risk: 'Rendah', conditions: [], lastVisit: '2025-04-02' },
  { id: 'P-003', name: 'Budi Santoso', age: 65, gender: 'L', risk: 'Sedang', conditions: ['Kolesterol Tinggi'], lastVisit: '2025-03-28' },
  { id: 'P-004', name: 'Dewi Lestari', age: 38, gender: 'P', risk: 'Rendah', conditions: [], lastVisit: '2025-04-01' },
  { id: 'P-005', name: 'Joko Pramono', age: 55, gender: 'L', risk: 'Tinggi', conditions: ['Hipertensi', 'Kolesterol Tinggi'], lastVisit: '2025-03-25' },
  { id: 'P-006', name: 'Maya Putri', age: 45, gender: 'P', risk: 'Sedang', conditions: ['Diabetes'], lastVisit: '2025-04-03' },
  { id: 'P-007', name: 'Hendra Wijaya', age: 62, gender: 'L', risk: 'Tinggi', conditions: ['Hipertensi', 'Diabetes', 'Kolesterol Tinggi'], lastVisit: '2025-03-30' },
  { id: 'P-008', name: 'Lina Kartika', age: 36, gender: 'P', risk: 'Rendah', conditions: [], lastVisit: '2025-04-02' },
  { id: 'P-009', name: 'Rudi Hermawan', age: 51, gender: 'L', risk: 'Sedang', conditions: ['Hipertensi'], lastVisit: '2025-04-01' },
  { id: 'P-010', name: 'Ani Wijayanti', age: 47, gender: 'P', risk: 'Tinggi', conditions: ['Diabetes', 'Kolesterol Tinggi'], lastVisit: '2025-03-29' },
  { id: 'P-011', name: 'Doni Kusuma', age: 29, gender: 'L', risk: 'Rendah', conditions: [], lastVisit: '2025-04-02' },
  { id: 'P-012', name: 'Sari Dewi', age: 53, gender: 'P', risk: 'Sedang', conditions: ['Kolesterol Tinggi'], lastVisit: '2025-03-27' },
])

const selectedPatient = ref<string | null>(null)
const showQuickView = ref(false)
const quickViewPatient = ref<Patient | null>(null)

// Filter states
const searchQuery = ref('')
const ageFilter = ref('all')
const genderFilter = ref('all')
const riskFilter = ref('all')
const clinicalFilter = ref<string[]>([])

// Sorting
const sortColumn = ref('age')
const sortDirection = ref<'asc' | 'desc'>('asc')

// Pagination
const currentPage = ref(1)
const itemsPerPage = 5

const filteredPatients = computed(() => {
  let result = [...patients.value]

  result = result.filter(p => {
    const matchSearch = searchQuery.value === '' ||
      p.name.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      p.id.toLowerCase().includes(searchQuery.value.toLowerCase())

    const matchAge = ageFilter.value === 'all' ||
      (ageFilter.value === 'young' && p.age < 40) ||
      (ageFilter.value === 'middle' && p.age >= 40 && p.age < 60) ||
      (ageFilter.value === 'senior' && p.age >= 60)

    const matchGender = genderFilter.value === 'all' || p.gender === genderFilter.value
    const matchRisk = riskFilter.value === 'all' || p.risk === riskFilter.value
    const matchClinical = clinicalFilter.value.every(c => p.conditions.includes(c))

    return matchSearch && matchAge && matchGender && matchRisk && matchClinical
  })

  result.sort((a, b) => {
    let aVal: any = a[sortColumn.value as keyof typeof a]
    let bVal: any = b[sortColumn.value as keyof typeof b]
    if (typeof aVal === 'string') { aVal = aVal.toLowerCase(); bVal = bVal.toLowerCase() }
    return sortDirection.value === 'asc' ? (aVal > bVal ? 1 : -1) : (aVal < bVal ? 1 : -1)
  })

  return result
})

const paginatedPatients = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage
  return filteredPatients.value.slice(start, start + itemsPerPage)
})

const totalPages = computed(() => Math.ceil(filteredPatients.value.length / itemsPerPage))

const riskStats = computed(() => ({
  total: patients.value.length,
  tinggi: patients.value.filter(p => p.risk === 'Tinggi').length,
  sedang: patients.value.filter(p => p.risk === 'Sedang').length,
  rendah: patients.value.filter(p => p.risk === 'Rendah').length,
}))

const currentPatient = computed(() => selectedPatient.value ? patients.value.find(p => p.id === selectedPatient.value) : null)

const patientData = computed(() => {
  if (!currentPatient.value) return null
  return {
    id: currentPatient.value.id,
    name: currentPatient.value.name,
    age: currentPatient.value.age,
    gender: currentPatient.value.gender === 'L' ? 'Laki-laki' : 'Perempuan',
    address: 'Jl. Melati No. 45, Jakarta Selatan',
    phone: '0812-3456-7890',
    bpjs: '1234567890',
    registrationDate: '2024-01-15',
    lastVisit: currentPatient.value.lastVisit
  }
})

const medicalHistory = [
  { condition: 'Hipertensi', since: '2020', status: 'Aktif' },
  { condition: 'Diabetes Tipe 2', since: '2021', status: 'Aktif' },
  { condition: 'Kolesterol Tinggi', since: '2019', status: 'Aktif' },
]

const vitalSigns = {
  bloodPressure: [{ date: '2025-01', value: '140/90' }, { date: '2025-02', value: '145/95' }, { date: '2025-03', value: '138/88' }, { date: '2025-04', value: '135/85' }],
  cholesterol: [{ date: '2025-01', value: 245 }, { date: '2025-02', value: 238 }, { date: '2025-03', value: 220 }, { date: '2025-04', value: 210 }],
  bloodSugar: [{ date: '2025-01', value: 180 }, { date: '2025-02', value: 175 }, { date: '2025-03', value: 165 }, { date: '2025-04', value: 158 }],
}

const currentRisk = computed(() => {
  const p = currentPatient.value
  if (!p) return { level: 'Rendah', percentage: 0 }
  const levels: Record<string, { level: string; percentage: number }> = {
    'Tinggi': { level: 'Tinggi', percentage: 78 },
    'Sedang': { level: 'Sedang', percentage: 55 },
    'Rendah': { level: 'Rendah', percentage: 25 },
  }
  return levels[p.risk] || { level: 'Rendah', percentage: 25 }
})

const xaiFeatures = [
  { feature: 'Tekanan Darah Sistolik', impact: 0.42, value: '135 mmHg', status: 'Tinggi' },
  { feature: 'Kolesterol Total', impact: 0.28, value: '210 mg/dL', status: 'Borderline' },
  { feature: 'BMI', impact: 0.15, value: '27.8', status: 'Overweight' },
  { feature: 'Usia', impact: 0.1, value: '58 tahun', status: 'Risiko' },
  { feature: 'Durasi Diabetes', impact: 0.05, value: '4 tahun', status: 'Sedang' },
]

const predictionHistory = [
  { id: 1, date: '2025-04-01', risk: 'Tinggi', score: 78, doctor: 'Dr. Ahmad' },
  { id: 2, date: '2025-03-15', risk: 'Tinggi', score: 72, doctor: 'Dr. Ahmad' },
  { id: 3, date: '2025-02-28', risk: 'Sedang', score: 58, doctor: 'Dr. Siti' },
  { id: 4, date: '2025-02-01', risk: 'Sedang', score: 55, doctor: 'Dr. Siti' },
  { id: 5, date: '2025-01-15', risk: 'Tinggi', score: 68, doctor: 'Dr. Ahmad' },
]

const handleSort = (column: string) => {
  if (sortColumn.value === column) { sortDirection.value = sortDirection.value === 'asc' ? 'desc' : 'asc' }
  else { sortColumn.value = column; sortDirection.value = 'asc' }
}

const handleView = (id: string) => { selectedPatient.value = id }
const handleQuickView = (patient: Patient) => { quickViewPatient.value = patient; showQuickView.value = true }
const handleCloseQuickView = () => { showQuickView.value = false; quickViewPatient.value = null }
const handleViewFull = (id: string) => { showQuickView.value = false; selectedPatient.value = id }
const handlePredictXAI = (id: string) => { showQuickView.value = false; selectedPatient.value = id }
const handleBack = () => { selectedPatient.value = null }
const handleNewPrediction = () => { console.log('New Prediction') }
const handleScenarioSimulation = () => { navigateTo('/prediksi') }
const handleEdit = (id: string) => { console.log('Edit:', id) }
const handleDelete = (id: string) => { console.log('Delete:', id) }
const handleExportPDF = () => { console.log('Export PDF') }
const handleExportCSV = () => { console.log('Export CSV') }
const handleApplyFilter = () => { currentPage.value = 1 }
const handleResetFilter = () => { searchQuery.value = ''; ageFilter.value = 'all'; genderFilter.value = 'all'; riskFilter.value = 'all'; clinicalFilter.value = []; currentPage.value = 1 }
</script>

<template>
  <div class="space-y-6">
    <!-- Detail View -->
    <div v-if="selectedPatient && patientData">
      <button @click="handleBack" class="flex items-center gap-2 text-slate-600 hover:text-slate-800 mb-4">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
        Kembali ke Daftar Pasien
      </button>
      <PatientDetail 
        :patient="patientData" 
        :medical-history="medicalHistory" 
        :vital-signs="vitalSigns"
        :current-risk="currentRisk" 
        :xai-features="xaiFeatures" 
        :prediction-history="predictionHistory"
        :last-prediction-date="currentPatient?.lastVisit"
        @back-to-list="handleBack"
        @new-prediction="handleNewPrediction"
        @edit-profile="handleEdit"
        @scenario-simulation="handleScenarioSimulation"
      />
    </div>

    <!-- List View -->
    <template v-else>
      <PatientHeader :risk-filter="riskFilter" @export-pdf="handleExportPDF" @export-csv="handleExportCSV"
        @update:risk-filter="riskFilter = $event" />
      <PatientStats :stats="riskStats" />
      <PatientFilter v-model:searchQuery="searchQuery" v-model:ageFilter="ageFilter" v-model:genderFilter="genderFilter"
        v-model:riskFilter="riskFilter" v-model:clinicalFilter="clinicalFilter" @apply="handleApplyFilter"
        @reset="handleResetFilter" />
      <PatientTable :patients="paginatedPatients" :sort-column="sortColumn" :sort-direction="sortDirection"
        @sort="handleSort" @view="handleView" @quick-view="handleQuickView" @edit="handleEdit" @delete="handleDelete" />

      <!-- Pagination -->
      <div v-if="totalPages > 1"
        class="flex items-center justify-between bg-white rounded-xl p-4 shadow-sm border border-slate-100">
        <p class="text-sm text-slate-500">Menampilkan {{ (currentPage - 1) * itemsPerPage + 1 }} - {{
          Math.min(currentPage * itemsPerPage, filteredPatients.length) }} dari {{ filteredPatients.length }} pasien</p>
        <div class="flex items-center gap-2">
          <button @click="currentPage--" :disabled="currentPage === 1"
            class="px-3 py-1.5 border border-slate-200 rounded-lg text-sm disabled:opacity-50 hover:bg-slate-50">Prev</button>
          <button v-for="page in totalPages" :key="page" @click="currentPage = page"
            class="px-3 py-1.5 rounded-lg text-sm"
            :class="currentPage === page ? 'bg-emerald-500 text-white' : 'border border-slate-200 hover:bg-slate-50'">{{
            page }}</button>
          <button @click="currentPage++" :disabled="currentPage === totalPages"
            class="px-3 py-1.5 border border-slate-200 rounded-lg text-sm disabled:opacity-50 hover:bg-slate-50">Next</button>
        </div>
      </div>
    </template>

    <!-- Quick View Panel -->
    <PatientQuickView :is-open="showQuickView" :patient="quickViewPatient" @close="handleCloseQuickView"
      @view-full="handleViewFull" @predict-xai="handlePredictXAI" />
  </div>
</template>