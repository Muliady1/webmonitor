<script setup lang="ts">
const activeTab = ref('users')

const tabs = [
  { id: 'users', label: 'User Management', icon: 'users' },
  { id: 'roles', label: 'Role Management', icon: 'shield' },
  { id: 'thresholds', label: 'Threshold Risiko', icon: 'sliders' },
]

const users = ref([
  { id: 1, name: 'Dr. Ahmad Fauzi', email: 'ahmad@hospital.com', role: 'Admin', status: 'active', lastLogin: '2025-04-05 09:30' },
  { id: 2, name: 'Ns. Siti Rahayu', email: 'siti@hospital.com', role: 'Perawat', status: 'active', lastLogin: '2025-04-05 08:15' },
  { id: 3, name: 'Dr. Budi Santoso', email: 'budi@hospital.com', role: 'Dokter', status: 'active', lastLogin: '2025-04-04 14:20' },
  { id: 4, name: 'Admin Sistem', email: 'admin@hospital.com', role: 'Admin', status: 'inactive', lastLogin: '2025-03-20 10:00' },
])

const roles = ref([
  { id: 1, name: 'Admin', description: 'Full access ke semua fitur', users: 2, permissions: ['read', 'write', 'delete', 'export'] },
  { id: 2, name: 'Dokter', description: 'Akses prediksi, pasien, dan laporan', users: 5, permissions: ['read', 'write', 'export'] },
  { id: 3, name: 'Perawat', description: 'Akses pasien dan data screening', users: 8, permissions: ['read'] },
])

const thresholds = ref({
  rendah: { min: 0, max: 40, color: 'bg-green-500', description: 'Risiko rendah - pemantauan rutin' },
  sedang: { min: 41, max: 69, color: 'bg-amber-500', description: 'Risiko sedang - memerlukan perhatian' },
  tinggi: { min: 70, max: 100, color: 'bg-red-500', description: 'Risiko tinggi - intervensi segera' }
})

const editingThreshold = ref<string | null>(null)
const tempThreshold = ref({ min: 0, max: 100 })

const handleEditThreshold = (level: string) => {
  editingThreshold.value = level
  tempThreshold.value = { min: thresholds.value[level as keyof typeof thresholds.value].min, max: thresholds.value[level as keyof typeof thresholds.value].max }
}

const handleSaveThreshold = () => {
  if (editingThreshold.value) {
    thresholds.value[editingThreshold.value as keyof typeof thresholds.value].min = tempThreshold.value.min
    thresholds.value[editingThreshold.value as keyof typeof thresholds.value].max = tempThreshold.value.max
    editingThreshold.value = null
  }
}

const handleAddUser = () => { console.log('Add new user') }
const handleEditUser = (id: number) => { console.log('Edit user', id) }
const handleDeleteUser = (id: number) => { console.log('Delete user', id) }
const handleToggleStatus = (id: number) => { console.log('Toggle user status', id) }
</script>

<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <h1 class="text-2xl font-bold text-slate-800">Pengaturan</h1>
      <p class="text-slate-500 mt-1">Kelola user, role, dan threshold risiko kardiovaskular</p>
    </div>

    <!-- Tabs -->
    <div class="flex gap-2 border-b border-slate-200">
      <button v-for="tab in tabs" :key="tab.id" @click="activeTab = tab.id"
              class="px-4 py-3 text-sm font-medium border-b-2 transition-colors"
              :class="activeTab === tab.id ? 'border-emerald-500 text-emerald-600' : 'border-transparent text-slate-500 hover:text-slate-700'">
        {{ tab.label }}
      </button>
    </div>

    <!-- User Management -->
    <div v-if="activeTab === 'users'" class="space-y-4">
      <div class="flex justify-between items-center">
        <h2 class="text-lg font-semibold text-slate-800">User Management</h2>
        <button @click="handleAddUser" class="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"/>
          </svg>
          Tambah User
        </button>
      </div>

      <div class="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <table class="w-full text-sm">
          <thead class="bg-slate-50">
            <tr>
              <th class="px-6 py-3 text-left text-slate-500 font-medium">Nama</th>
              <th class="px-6 py-3 text-left text-slate-500 font-medium">Email</th>
              <th class="px-6 py-3 text-left text-slate-500 font-medium">Role</th>
              <th class="px-6 py-3 text-left text-slate-500 font-medium">Status</th>
              <th class="px-6 py-3 text-left text-slate-500 font-medium">Login Terakhir</th>
              <th class="px-6 py-3 text-right text-slate-500 font-medium">Aksi</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="user in users" :key="user.id" class="border-t border-slate-100 hover:bg-slate-50">
              <td class="px-6 py-4 font-medium text-slate-800">{{ user.name }}</td>
              <td class="px-6 py-4 text-slate-600">{{ user.email }}</td>
              <td class="px-6 py-4">
                <span class="px-2 py-1 rounded-full text-xs font-medium"
                      :class="user.role === 'Admin' ? 'bg-purple-100 text-purple-700' : user.role === 'Dokter' ? 'bg-blue-100 text-blue-700' : 'bg-emerald-100 text-emerald-700'">
                  {{ user.role }}
                </span>
              </td>
              <td class="px-6 py-4">
                <button @click="handleToggleStatus(user.id)" class="flex items-center gap-2">
                  <span class="w-2 h-2 rounded-full" :class="user.status === 'active' ? 'bg-green-500' : 'bg-slate-400'"></span>
                  <span class="text-xs" :class="user.status === 'active' ? 'text-green-600' : 'text-slate-500'">{{ user.status === 'active' ? 'Aktif' : 'Nonaktif' }}</span>
                </button>
              </td>
              <td class="px-6 py-4 text-slate-500 text-xs">{{ user.lastLogin }}</td>
              <td class="px-6 py-4 text-right">
                <button @click="handleEditUser(user.id)" class="p-1.5 text-slate-400 hover:text-slate-600">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/>
                  </svg>
                </button>
                <button @click="handleDeleteUser(user.id)" class="p-1.5 text-slate-400 hover:text-red-500 ml-1">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
                  </svg>
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Role Management -->
    <div v-if="activeTab === 'roles'" class="space-y-4">
      <h2 class="text-lg font-semibold text-slate-800">Role Management</h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div v-for="role in roles" :key="role.id" class="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
          <div class="flex items-center justify-between mb-4">
            <h3 class="font-semibold text-slate-800">{{ role.name }}</h3>
            <span class="px-2 py-1 bg-slate-100 text-slate-600 text-xs rounded-full">{{ role.users }} users</span>
          </div>
          <p class="text-sm text-slate-500 mb-4">{{ role.description }}</p>
          <div class="flex flex-wrap gap-2">
            <span v-for="perm in role.permissions" :key="perm" class="px-2 py-1 bg-emerald-50 text-emerald-700 text-xs rounded">
              {{ perm }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- Threshold Risiko -->
    <div v-if="activeTab === 'thresholds'" class="space-y-4">
      <h2 class="text-lg font-semibold text-slate-800">Konfigurasi Threshold Risiko</h2>
      <p class="text-sm text-slate-500">Atur batas bawah dan atas untuk kategorisasi risiko kardiovaskular</p>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div v-for="(threshold, level) in thresholds" :key="level" class="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
          <div class="flex items-center gap-3 mb-4">
            <div class="w-4 h-4 rounded-full" :class="threshold.color"></div>
            <h3 class="font-semibold text-slate-800 capitalize">{{ level }}</h3>
          </div>
          
          <div v-if="editingThreshold === level" class="space-y-3">
            <div class="flex gap-2">
              <div>
                <label class="text-xs text-slate-500">Min (%)</label>
                <input type="number" v-model="tempThreshold.min" class="w-full px-2 py-1 border border-slate-200 rounded text-sm">
              </div>
              <div>
                <label class="text-xs text-slate-500">Max (%)</label>
                <input type="number" v-model="tempThreshold.max" class="w-full px-2 py-1 border border-slate-200 rounded text-sm">
              </div>
            </div>
            <div class="flex gap-2">
              <button @click="handleSaveThreshold" class="flex-1 px-3 py-1.5 bg-emerald-500 text-white text-sm rounded hover:bg-emerald-600">Simpan</button>
              <button @click="editingThreshold = null" class="flex-1 px-3 py-1.5 border border-slate-200 text-slate-600 text-sm rounded hover:bg-slate-50">Batal</button>
            </div>
          </div>
          
          <div v-else>
            <p class="text-2xl font-bold text-slate-800 mb-2">{{ threshold.min }}% - {{ threshold.max }}%</p>
            <p class="text-sm text-slate-500 mb-3">{{ threshold.description }}</p>
            <button @click="handleEditThreshold(level as string)" class="text-sm text-emerald-600 hover:text-emerald-700 font-medium">
              Edit threshold →
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>