<script setup lang="ts">
import { ref } from 'vue'

defineProps<{
  isOpen: boolean
  patient: {
    id: string
    name: string
    age: number
    gender: string
    risk: string
    lastVisit: string
    conditions: string[]
  } | null
}>()

defineEmits<{
  close: []
  'view-full': [id: string]
  'predict-xai': [id: string]
}>()
</script>

<template>
  <Teleport to="body">
    <!-- Overlay -->
    <div 
      v-if="isOpen"
      class="fixed inset-0 bg-black/50 z-40 transition-opacity"
      @click="$emit('close')"
    ></div>
    
    <!-- Side Panel -->
    <div 
      class="fixed top-0 right-0 h-full w-full sm:w-[400px] bg-white shadow-2xl z-50 transform transition-transform duration-300 overflow-y-auto"
      :class="isOpen ? 'translate-x-0' : 'translate-x-full'"
    >
      <div v-if="patient" class="p-6">
        <!-- Header -->
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-xl font-bold text-slate-800">Detail Pasien</h2>
          <button 
            @click="$emit('close')"
            class="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <svg class="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </div>

        <!-- Patient Info Card -->
        <div class="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl p-5 text-white mb-6">
          <div class="flex items-center gap-4">
            <div class="w-14 h-14 rounded-full bg-white/20 flex items-center justify-center text-2xl font-bold">
              {{ patient.name.charAt(0) }}
            </div>
            <div>
              <h3 class="text-lg font-bold">{{ patient.name }}</h3>
              <p class="text-emerald-100 text-sm">ID: {{ patient.id }}</p>
            </div>
          </div>
        </div>

        <!-- Quick Stats -->
        <div class="grid grid-cols-2 gap-3 mb-6">
          <div class="bg-slate-50 rounded-xl p-4">
            <p class="text-xs text-slate-500">Umur</p>
            <p class="text-lg font-bold text-slate-800">{{ patient.age }} th</p>
          </div>
          <div class="bg-slate-50 rounded-xl p-4">
            <p class="text-xs text-slate-500">Gender</p>
            <p class="text-lg font-bold text-slate-800">{{ patient.gender === 'L' ? 'Laki-laki' : 'Perempuan' }}</p>
          </div>
        </div>

        <!-- Risk Status -->
        <div class="bg-slate-50 rounded-xl p-4 mb-6">
          <div class="flex items-center justify-between mb-2">
            <span class="text-sm text-slate-500">Risiko Kardiovaskular</span>
            <span 
              class="px-2 py-1 rounded-full text-xs font-medium"
              :class="{
                'bg-red-100 text-red-700': patient.risk === 'Tinggi',
                'bg-amber-100 text-amber-700': patient.risk === 'Sedang',
                'bg-green-100 text-green-700': patient.risk === 'Rendah'
              }"
            >
              {{ patient.risk }}
            </span>
          </div>
          <div class="h-2 bg-slate-200 rounded-full overflow-hidden">
            <div 
              class="h-full rounded-full transition-all"
              :class="{
                'bg-red-500': patient.risk === 'Tinggi',
                'bg-amber-500': patient.risk === 'Sedang',
                'bg-green-500': patient.risk === 'Rendah'
              }"
              :style="{ width: patient.risk === 'Tinggi' ? '78%' : patient.risk === 'Sedang' ? '55%' : '25%' }"
            ></div>
          </div>
        </div>

        <!-- Medical Conditions -->
        <div class="mb-6">
          <h4 class="text-sm font-semibold text-slate-700 mb-3">Riwayat Penyakit</h4>
          <div class="flex flex-wrap gap-2">
            <span 
              v-for="condition in patient.conditions" 
              :key="condition"
              class="px-3 py-1.5 bg-red-50 text-red-700 rounded-lg text-xs font-medium"
            >
              {{ condition }}
            </span>
            <span v-if="patient.conditions.length === 0" class="text-slate-400 text-sm">
              Tidak ada riwayat penyakit
            </span>
          </div>
        </div>

        <!-- Timeline -->
        <div class="mb-6">
          <h4 class="text-sm font-semibold text-slate-700 mb-3">Riwayat Kunjungan</h4>
          <div class="space-y-3">
            <div class="flex items-center gap-3">
              <div class="w-2 h-2 bg-emerald-500 rounded-full"></div>
              <div class="flex-1">
                <p class="text-sm text-slate-800">Pemeriksaan Terakhir</p>
                <p class="text-xs text-slate-500">{{ patient.lastVisit }}</p>
              </div>
            </div>
            <div class="flex items-center gap-3">
              <div class="w-2 h-2 bg-slate-300 rounded-full"></div>
              <div class="flex-1">
                <p class="text-sm text-slate-800">Registrasi</p>
                <p class="text-xs text-slate-500">2024-01-15</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Action Buttons -->
        <div class="space-y-3">
          <button 
            @click="$emit('view-full', patient.id)"
            class="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-xl hover:from-emerald-600 hover:to-teal-600 transition-all font-medium"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/>
            </svg>
            Lihat Detail Lengkap
          </button>
          <button 
            @click="$emit('predict-xai', patient.id)"
            class="w-full flex items-center justify-center gap-2 px-4 py-3 border border-emerald-500 text-emerald-600 rounded-xl hover:bg-emerald-50 transition-colors font-medium"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
            </svg>
            Prediksi XAI
          </button>
        </div>
      </div>
    </div>
  </Teleport>
</template>