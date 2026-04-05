<script setup lang="ts">
defineProps<{
  searchQuery: string
  ageFilter: string
  genderFilter: string
  riskFilter: string
  clinicalFilter: string[]
}>()

defineEmits<{
  'update:searchQuery': [value: string]
  'update:ageFilter': [value: string]
  'update:genderFilter': [value: string]
  'update:riskFilter': [value: string]
  'update:clinicalFilter': [value: string[]]
  'apply': []
  'reset': []
}>()

const clinicalOptions = ['Hipertensi', 'Diabetes', 'Kolesterol Tinggi']
</script>

<template>
  <div class="bg-white rounded-xl shadow-sm border border-slate-100 p-4">
    <!-- Desktop Layout -->
    <div class="hidden lg:flex flex-wrap items-end gap-3">
      <!-- Search -->
      <div class="flex-1 min-w-[200px]">
        <label class="block text-xs font-medium text-slate-500 mb-1">Cari Pasien</label>
        <div class="relative">
          <span class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
          </span>
          <input :value="searchQuery" @input="$emit('update:searchQuery', ($event.target as HTMLInputElement).value)" type="text" placeholder="Nama atau ID..." class="w-full pl-10 pr-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm" />
        </div>
      </div>

      <!-- Age -->
      <div class="w-32">
        <label class="block text-xs font-medium text-slate-500 mb-1">Umur</label>
        <select :value="ageFilter" @change="$emit('update:ageFilter', ($event.target as HTMLSelectElement).value)" class="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm">
          <option value="all">Semua</option>
          <option value="young">&lt;40 th</option>
          <option value="middle">40-59 th</option>
          <option value="senior">≥60 th</option>
        </select>
      </div>

      <!-- Gender -->
      <div class="w-28">
        <label class="block text-xs font-medium text-slate-500 mb-1">Gender</label>
        <select :value="genderFilter" @change="$emit('update:genderFilter', ($event.target as HTMLSelectElement).value)" class="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm">
          <option value="all">Semua</option>
          <option value="L">Laki</option>
          <option value="P">Perem</option>
        </select>
      </div>

      <!-- Risk -->
      <div class="w-32">
        <label class="block text-xs font-medium text-slate-500 mb-1">Risiko</label>
        <select :value="riskFilter" @change="$emit('update:riskFilter', ($event.target as HTMLSelectElement).value)" class="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm">
          <option value="all">Semua</option>
          <option value="Tinggi">Tinggi</option>
          <option value="Sedang">Sedang</option>
          <option value="Rendah">Rendah</option>
        </select>
      </div>

      <!-- Clinical -->
      <div class="w-40">
        <label class="block text-xs font-medium text-slate-500 mb-1">Kondisi</label>
        <select :value="clinicalFilter[0] || 'all'" @change="$emit('update:clinicalFilter', ($event.target as HTMLSelectElement).value === 'all' ? [] : [($event.target as HTMLSelectElement).value])" class="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm">
          <option value="all">Semua</option>
          <option v-for="opt in clinicalOptions" :key="opt" :value="opt">{{ opt }}</option>
        </select>
      </div>

      <!-- Buttons -->
      <div class="flex gap-2 pb-0.5">
        <button @click="$emit('apply')" class="px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg hover:from-emerald-600 hover:to-teal-600 transition-all font-medium text-sm">Apply</button>
        <button @click="$emit('reset')" class="px-4 py-2 border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 transition-colors font-medium text-sm">Reset</button>
      </div>
    </div>

    <!-- Mobile/Tablet Layout -->
    <div class="lg:hidden space-y-3">
      <div>
        <label class="block text-xs font-medium text-slate-500 mb-1">Cari Pasien</label>
        <input :value="searchQuery" @input="$emit('update:searchQuery', ($event.target as HTMLInputElement).value)" type="text" placeholder="Nama atau ID..." class="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm" />
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="block text-xs font-medium text-slate-500 mb-1">Umur</label>
          <select :value="ageFilter" @change="$emit('update:ageFilter', ($event.target as HTMLSelectElement).value)" class="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm">
            <option value="all">Semua</option>
            <option value="young">&lt;40 th</option>
            <option value="middle">40-59 th</option>
            <option value="senior">≥60 th</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-medium text-slate-500 mb-1">Gender</label>
          <select :value="genderFilter" @change="$emit('update:genderFilter', ($event.target as HTMLSelectElement).value)" class="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm">
            <option value="all">Semua</option>
            <option value="L">Laki-laki</option>
            <option value="P">Perempuan</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-medium text-slate-500 mb-1">Risiko</label>
          <select :value="riskFilter" @change="$emit('update:riskFilter', ($event.target as HTMLSelectElement).value)" class="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm">
            <option value="all">Semua</option>
            <option value="Tinggi">Tinggi</option>
            <option value="Sedang">Sedang</option>
            <option value="Rendah">Rendah</option>
          </select>
        </div>
        <div>
          <label class="block text-xs font-medium text-slate-500 mb-1">Kondisi</label>
          <select :value="clinicalFilter[0] || 'all'" @change="$emit('update:clinicalFilter', ($event.target as HTMLSelectElement).value === 'all' ? [] : [($event.target as HTMLSelectElement).value])" class="w-full px-3 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm">
            <option value="all">Semua</option>
            <option v-for="opt in clinicalOptions" :key="opt" :value="opt">{{ opt }}</option>
          </select>
        </div>
      </div>
      <div class="flex gap-2 pt-2">
        <button @click="$emit('apply')" class="flex-1 px-4 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-lg hover:from-emerald-600 hover:to-teal-600 transition-all font-medium text-sm">Apply Filter</button>
        <button @click="$emit('reset')" class="px-4 py-2.5 border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50 transition-colors font-medium text-sm">Reset</button>
      </div>
    </div>
  </div>
</template>