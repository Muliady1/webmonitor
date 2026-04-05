<script setup lang="ts">
const { menuItems } = useAppLink()
const isOpen = defineModel<boolean>('isOpen', { default: true })
const route = useRoute()

const toggleSidebar = () => {
  isOpen.value = !isOpen.value
}

const isActive = (path: string) => {
  if (path === '/') return route.path === '/'
  return route.path.startsWith(path)
}

const icons: Record<string, string> = {
  dashboard: 'M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z',
  users: 'M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z',
  brain: 'M12 2a9 9 0 0 0-9 9c0 4.17 2.84 7.67 6.69 8.69L12 22l2.31-2.31C18.16 18.67 21 15.17 21 11a9 9 0 0 0-9-9zm0 16c-3.87 0-7-3.13-7-7s3.13-7 7-7 7 3.13 7 7-3.13 7-7 7zm1-11h-2v4H9v2h2v4h2v-4h2v-2h-2V7z',
  'file-text': 'M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z',
  settings: 'M19.14 12.94c.04-.31.06-.63.06-.94 0-.31-.02-.63-.06-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.04.31-.06.63-.06.94s.02.63.06.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z',
  'help-circle': 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z',
}
</script>

<template>
  <aside 
    class="h-screen bg-white text-slate-800 flex flex-col fixed left-0 top-0 transition-all duration-300 z-50 shadow-2xl border-r border-slate-100"
    :class="isOpen ? 'w-64' : 'w-20'"
  >
    <!-- Header with Premium Logo -->
    <div class="p-5 border-b border-slate-100 bg-gradient-to-r from-emerald-50 to-teal-50">
      <div class="flex items-center gap-3">
        <!-- Premium Logo Design -->
        <div class="relative flex-shrink-0">
          <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/30">
            <svg class="w-7 h-7 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" fill="white" stroke="white"/>
            </svg>
          </div>
          <div class="absolute inset-0 rounded-2xl bg-gradient-to-tr from-white/30 to-transparent pointer-events-none"></div>
        </div>
        
        <div v-if="isOpen" class="overflow-hidden">
          <div class="flex items-center gap-2">
            <h1 class="text-xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">HealthAI</h1>
            <span class="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-xs font-medium rounded-full">PRO</span>
          </div>
          <p class="text-xs text-slate-500 mt-0.5">Cardiovascular Prediction</p>
        </div>
      </div>
    </div>

    <!-- Toggle -->
    <button 
      @click="toggleSidebar"
      class="absolute -right-3 top-28 w-6 h-6 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full flex items-center justify-center text-white text-xs shadow-lg hover:from-emerald-400 hover:to-teal-400 transition-all z-50 ring-4 ring-white"
    >
      <span class="leading-none">{{ isOpen ? '◀' : '▶' }}</span>
    </button>

    <!-- Navigation -->
    <nav class="flex-1 py-4 overflow-y-auto">
      <div class="px-4 space-y-1">
        <NuxtLink
          v-for="item in menuItems"
          :key="item.path"
          :to="item.path"
          class="flex items-center gap-3 px-4 py-3.5 rounded-xl text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-all duration-200 group relative"
          :class="{ 
            'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-lg shadow-emerald-500/25': isActive(item.path),
            'justify-center': !isOpen
          }"
        >
          <!-- SVG Icon -->
          <svg 
            class="w-5 h-5 flex-shrink-0 transition-all"
            :class="isActive(item.path) ? 'text-white' : 'text-slate-400 group-hover:text-emerald-500'"
            viewBox="0 0 24 24" 
            fill="currentColor"
          >
            <path :d="icons[item.icon] || icons.dashboard" />
          </svg>
          
          <div v-if="isOpen" class="flex flex-col">
            <span class="text-sm font-semibold">{{ item.label }}</span>
          </div>
          
          <!-- Tooltip -->
          <div 
            v-if="!isOpen"
            class="absolute left-full ml-4 px-4 py-2 bg-slate-800 text-white text-sm rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap shadow-2xl z-50"
          >
            {{ item.label }}
            <div class="absolute left-0 top-1/2 -translate-x-1.5 -translate-y-1/2 w-2 h-2 bg-slate-800 rotate-45"></div>
          </div>
        </NuxtLink>
      </div>
    </nav>

    <!-- Divider -->
    <div class="px-4 py-2">
      <div class="h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>
    </div>

    <!-- Footer -->
    <div class="p-4">
      <div class="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer" :class="isOpen ? '' : 'justify-center'">
        <div class="relative">
          <div class="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center font-bold text-white text-sm flex-shrink-0 shadow-md">
            S
          </div>
          <div class="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
        </div>
        <div v-if="isOpen" class="flex-1 overflow-hidden">
          <p class="text-sm font-semibold text-slate-800">Siti Aminah</p>
          <p class="text-xs text-slate-500">Perawat • Online</p>
        </div>
      </div>
    </div>

    <!-- Version Tag -->
    <div v-if="isOpen" class="px-4 pb-4">
      <div class="text-center py-2 px-3 bg-slate-50 rounded-lg">
        <p class="text-xs text-slate-400">Version 2.4.0 • AI-Powered</p>
      </div>
    </div>
  </aside>
</template>