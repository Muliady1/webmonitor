<script setup lang="ts">
defineProps<{
  title: string
  value: string | number
  subtitle?: string
  trend?: string
  icon: string
  color: 'blue' | 'red' | 'amber' | 'green' | 'purple'
}>()

const colorClasses = {
  blue: 'from-blue-100 to-blue-200 text-blue-600',
  red: 'from-red-100 to-red-200 text-red-600',
  amber: 'from-amber-100 to-amber-200 text-amber-600',
  green: 'from-green-100 to-green-200 text-green-600',
  purple: 'from-purple-100 to-purple-200 text-purple-600',
}

const iconPaths: Record<string, string> = {
  users: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z',
  warning: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z',
  info: 'M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
  check: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
  chart: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
}
</script>

<template>
  <div class="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
    <div class="flex items-center justify-between">
      <div>
        <p class="text-sm text-slate-500 font-medium">{{ title }}</p>
        <p class="text-3xl font-bold text-slate-800 mt-1">{{ value }}</p>
      </div>
      <div class="w-14 h-14 rounded-2xl bg-gradient-to-br flex items-center justify-center" :class="colorClasses[color]">
        <svg class="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="iconPaths[icon] || iconPaths.users" />
        </svg>
      </div>
    </div>
    <p v-if="trend || subtitle" class="text-xs mt-3 font-medium" :class="trend ? 'text-green-600' : 'text-slate-500'">
      {{ trend || subtitle }}
    </p>
  </div>
</template>