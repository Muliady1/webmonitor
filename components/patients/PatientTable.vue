<script setup lang="ts">
interface Patient {
  id: string
  name: string
  age: number
  gender: 'L' | 'P'
  risk: string
  lastVisit: string
  conditions: string[]
}

defineProps<{
  patients: Patient[]
  sortColumn?: string
  sortDirection?: 'asc' | 'desc'
}>()

const emit = defineEmits<{
  'view': [id: string]
  'quick-view': [patient: Patient]
  'edit': [id: string]
  'delete': [id: string]
  'sort': [column: string]
}>()

const getRiskColor = (risk: string) => {
  const colors: Record<string, string> = {
    'Tinggi': 'bg-red-100 text-red-700',
    'Sedang': 'bg-amber-100 text-amber-700',
    'Rendah': 'bg-green-100 text-green-700'
  }
  return colors[risk] || 'bg-gray-100 text-gray-700'
}

const getRowClass = (risk: string) => {
  return risk === 'Tinggi' ? 'bg-red-50/50' : ''
}
</script>

<template>
  <div class="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
    <div class="overflow-x-auto">
      <table class="w-full text-sm">
        <thead class="bg-slate-50">
          <tr class="text-left text-slate-600">
            <th class="px-3 sm:px-6 py-3 font-medium text-xs">ID</th>
            <th class="px-3 sm:px-6 py-3 font-medium text-xs">Nama</th>
            <th class="px-3 sm:px-6 py-3 font-medium text-xs hidden md:table-cell">
              <button @click="$emit('sort', 'age')" class="flex items-center gap-1 hover:text-emerald-600">
                Umur
                <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"/></svg>
              </button>
            </th>
            <th class="px-3 sm:px-6 py-3 font-medium text-xs hidden sm:table-cell">Gender</th>
            <th class="px-3 sm:px-6 py-3 font-medium text-xs">Risiko</th>
            <th class="px-3 sm:px-6 py-3 font-medium text-xs hidden lg:table-cell">Kunjungan</th>
            <th class="px-3 sm:px-6 py-3 font-medium text-xs text-center">Aksi</th>
          </tr>
        </thead>
        <tbody>
          <tr 
            v-for="patient in patients" 
            :key="patient.id"
            class="border-b border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer"
            :class="getRowClass(patient.risk)"
            @click="$emit('view', patient.id)"
          >
            <td class="px-3 sm:px-6 py-3 text-slate-500 font-medium text-xs">{{ patient.id }}</td>
            <td class="px-3 sm:px-6 py-3">
              <div class="flex items-center gap-2 sm:gap-3">
                <div class="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white font-bold text-xs sm:text-sm">
                  {{ patient.name.charAt(0) }}
                </div>
                <span class="font-medium text-slate-800 text-xs sm:text-sm">{{ patient.name }}</span>
              </div>
            </td>
            <td class="px-3 sm:px-6 py-3 text-slate-600 text-xs hidden md:table-cell">{{ patient.age }} th</td>
            <td class="px-3 sm:px-6 py-3 text-slate-600 text-xs hidden sm:table-cell">{{ patient.gender === 'L' ? 'L' : 'P' }}</td>
            <td class="px-3 sm:px-6 py-3">
              <span class="px-2 py-1 rounded-full text-xs font-medium" :class="getRiskColor(patient.risk)">{{ patient.risk }}</span>
            </td>
            <td class="px-3 sm:px-6 py-3 text-slate-500 text-xs hidden lg:table-cell">{{ patient.lastVisit }}</td>
            <td class="px-3 sm:px-6 py-3" @click.stop>
              <div class="flex items-center justify-center gap-1 sm:gap-2">
                <button @click="$emit('quick-view', patient)" class="p-1.5 sm:p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Quick View">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
                </button>
                <button @click="$emit('view', patient.id)" class="p-1.5 sm:p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors" title="Lihat Detail">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"/></svg>
                </button>
                <button @click="$emit('edit', patient.id)" class="p-1.5 sm:p-2 text-slate-500 hover:bg-slate-100 rounded-lg transition-colors" title="Edit">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                </button>
                <button @click="$emit('delete', patient.id)" class="p-1.5 sm:p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors" title="Hapus">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/></svg>
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    
    <div v-if="patients.length === 0" class="p-6 sm:p-8 text-center text-slate-500">
      <p class="text-sm sm:text-lg">Tidak ada pasien ditemukan</p>
    </div>
  </div>
</template>