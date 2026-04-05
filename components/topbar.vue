<script setup lang="ts">
const user = ref({
  name: 'Siti Aminah',
  role: 'Perawat',
  avatar: 'S'
})

const notifications = ref([
  { id: 1, title: 'Pasien baru terdaftar', time: '5 menit', unread: true },
  { id: 2, title: 'Hasil prediksi siap', time: '15 menit', unread: true },
  { id: 3, title: 'Reminder: pasien kontrol', time: '1 jam', unread: false },
])

const messages = ref([
  { id: 1, from: 'Dr. Ahmad', preview: 'Mohoncek pasien P-001...', time: '10 menit', unread: true },
  { id: 2, from: 'Dr. Budi', preview: 'Terima kasih atas laporan...', time: '2 jam', unread: false },
])

const showNotifications = ref(false)
const showMessages = ref(false)

const unreadCount = computed(() => notifications.value.filter(n => n.unread).length)
const unreadMsgCount = computed(() => messages.value.filter(m => m.unread).length)
</script>

<template>
  <header class="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between shadow-sm">
    <!-- Left: Logo & Title -->
    <div class="flex items-center gap-4">
      <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">
        H
      </div>
      <div>
        <h1 class="text-xl font-bold text-slate-800">HealthAI</h1>
        <p class="text-sm text-slate-500">Cardiovascular System</p>
      </div>
    </div>

    <!-- Right: Notifikasi, Pesan, User, Logout -->
    <div class="flex items-center gap-4">
      <!-- Notifikasi -->
      <div class="relative">
        <button 
          @click="showNotifications = !showNotifications"
          class="relative p-2.5 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-all"
        >
          <span class="text-lg">Notifikasi</span>
          <span v-if="unreadCount > 0" class="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
            {{ unreadCount }}
          </span>
        </button>
        
        <div v-if="showNotifications" class="absolute right-0 top-full mt-3 w-80 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden z-50">
          <div class="p-4 border-b border-slate-100 bg-slate-50">
            <h3 class="font-semibold text-slate-800">Notifikasi</h3>
          </div>
          <div class="max-h-72 overflow-y-auto">
            <div 
              v-for="notif in notifications" 
              :key="notif.id"
              class="p-4 border-b border-slate-50 hover:bg-slate-50 cursor-pointer transition-colors"
              :class="{ 'bg-emerald-50/50': notif.unread }"
            >
              <div class="flex items-start gap-3">
                <div class="w-2 h-2 mt-2 rounded-full bg-emerald-500" :class="{ 'bg-slate-300': !notif.unread }"></div>
                <div>
                  <p class="text-sm font-medium text-slate-800">{{ notif.title }}</p>
                  <p class="text-xs text-slate-500 mt-1">{{ notif.time }}</p>
                </div>
              </div>
            </div>
          </div>
          <div class="p-3 text-center border-t border-slate-100 bg-slate-50">
            <button class="text-sm text-emerald-600 hover:text-emerald-800 font-medium">Lihat Semua</button>
          </div>
        </div>
      </div>

      <!-- Pesan -->
      <div class="relative">
        <button 
          @click="showMessages = !showMessages"
          class="relative p-2.5 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-all"
        >
          <span class="text-lg">Pesan</span>
          <span v-if="unreadMsgCount > 0" class="absolute -top-1 -right-1 w-5 h-5 bg-emerald-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
            {{ unreadMsgCount }}
          </span>
        </button>
        
        <div v-if="showMessages" class="absolute right-0 top-full mt-3 w-80 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden z-50">
          <div class="p-4 border-b border-slate-100 bg-slate-50">
            <h3 class="font-semibold text-slate-800">Pesan</h3>
          </div>
          <div class="max-h-72 overflow-y-auto">
            <div 
              v-for="msg in messages" 
              :key="msg.id"
              class="p-4 border-b border-slate-50 hover:bg-slate-50 cursor-pointer transition-colors"
              :class="{ 'bg-emerald-50/50': msg.unread }"
            >
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold text-sm">
                  {{ msg.from.charAt(0) }}
                </div>
                <div class="flex-1">
                  <p class="text-sm font-medium text-slate-800">{{ msg.from }}</p>
                  <p class="text-xs text-slate-500 truncate">{{ msg.preview }}</p>
                  <p class="text-xs text-slate-400 mt-1">{{ msg.time }}</p>
                </div>
              </div>
            </div>
          </div>
          <div class="p-3 text-center border-t border-slate-100 bg-slate-50">
            <button class="text-sm text-emerald-600 hover:text-emerald-800 font-medium">Lihat Semua Pesan</button>
          </div>
        </div>
      </div>

      <div class="h-8 w-px bg-slate-200"></div>

      <!-- Nama User -->
      <div class="flex items-center gap-3">
        <div class="text-right">
          <p class="text-sm font-semibold text-slate-800">{{ user.name }}</p>
          <p class="text-xs text-slate-500">{{ user.role }}</p>
        </div>
        <div class="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-white font-bold text-sm shadow-md">
          {{ user.avatar }}
        </div>
      </div>

      <!-- Logout -->
      <button class="px-4 py-2 text-sm text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all font-medium">
        Keluar
      </button>
    </div>
  </header>
</template>