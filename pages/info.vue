<script setup lang="ts">
const activeSection = ref('guide')

const sections = [
  { id: 'guide', label: 'Panduan Dashboard', icon: 'book' },
  { id: 'xai', label: 'Tutorial XAI', icon: 'brain' },
  { id: 'faq', label: 'FAQ', icon: 'question-circle' },
  { id: 'contact', label: 'Kontak Admin', icon: 'mail' },
]

const guideItems = [
  { title: 'Navigasi Dashboard', content: 'Gunakan sidebar di kiri untuk navigasi ke halaman berbeda. Klik menu untuk melihat data pasien, prediksi, laporan, dan pengaturan.' },
  { title: 'Filter Pasien', content: 'Di halaman Data Pasien, gunakan filter untuk mencari berdasarkan usia, gender, risiko, atau kondisi klinis. Gunakan tombol "Apply" untuk menerapkan filter.' },
  { title: 'Melihat Detail Pasien', content: 'Klik pada baris pasien untuk melihat detail lengkap termasuk riwayat medis, tanda vital, dan hasil prediksi risiko.' },
  { title: 'Export Data', content: 'Gunakan tombol Export di setiap halaman untuk mengunduh data dalam format PDF, CSV, atau Excel.' },
]

const xaiTutorials = [
  { title: 'Apa itu SHAP?', content: 'SHAP (SHapley Additive exPlanations) adalah metode untuk menjelaskan prediksi model machine learning. Nilai SHAP menunjukkan seberapa besar setiap fitur berkontribusi pada prediksi risiko.' },
  { title: 'Cara Membaca Heatmap', content: 'Warna merah menunjukkan fitur yang meningkatkan risiko, warna hijau menunjukkan fitur yang menurunkan risiko. Semakin lebar bar, semakin besar pengaruhnya.' },
  { title: 'Scenario Simulation', content: 'Gunakan slider pada panel Scenario Simulation untuk melihat bagaimana perubahan parameter klinis (tekanan darah, BMI, dll) mempengaruhi risiko prediksi.' },
  { title: 'Interpretasi Risk Score', content: 'Score risiko 0-40% = Rendah (hijau), 41-69% = Sedang (kuning), 70-100% = Tinggi (merah).' },
]

const faqItems = [
  { q: 'Bagaimana cara menambahkan pasien baru?', a: 'Masuk ke halaman Data Pasien, klik tombol "Tambah Pasien" di右上角. Isi formulir dengan data pasien yang diperlukan.' },
  { q: 'Berapa sering model melakukan prediksi?', a: 'Model akan melakukan prediksi setiap kali data pasien diperbarui atau saat医生 meminta prediksi baru dari halaman Prediksi AI.' },
  { q: 'Apakah prediksi ini 100% akurat?', a: 'Model AI memberikan probabilitas risiko berdasarkan data yang tersedia. Hasilnya harus digunakan sebagai bahan pertimbangan, bukan pengganti diagnosa medis.' },
  { q: 'Bagaimana cara melihat riwayat prediksi pasien?', a: 'Buka detail pasien, scroll ke bagian "Riwayat Prediksi" untuk melihat semua prediksi sebelumnya beserta tanggal dan skor.' },
  { q: 'Apakah data pasien aman?', a: 'Ya, semua data disimpan dengan enkripsi dan hanya dapat diakses oleh user yang memiliki izin sesuai peran (role) masing-masing.' },
]

const contactInfo = {
  admin: 'Tim IT Rumah Sakit',
  email: 'it-support@rumahsakit.com',
  phone: '(021) 123-4567',
  address: 'Jl. Kesehatan No. 123, Jakarta Selatan',
  hours: 'Senin - Jumat: 08:00 - 17:00',
  emergency: 'Untuk issue mendesak, hubungi hotline: 1500-123'
}
</script>

<template>
  <div class="space-y-6">
    <!-- Page Header -->
    <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <h1 class="text-2xl font-bold text-slate-800">Bantuan / Info</h1>
      <p class="text-slate-500 mt-1">Panduan, tutorial, dan informasi dukungan</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <!-- Sidebar Navigation -->
      <div class="lg:col-span-1">
        <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-4 space-y-2">
          <button v-for="section in sections" :key="section.id" @click="activeSection = section.id"
                  class="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors"
                  :class="activeSection === section.id ? 'bg-emerald-50 text-emerald-700' : 'text-slate-600 hover:bg-slate-50'">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path v-if="section.icon === 'book'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
              <path v-else-if="section.icon === 'brain'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
              <path v-else-if="section.icon === 'question-circle'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
              <path v-else-if="section.icon === 'mail'" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
            <span class="font-medium">{{ section.label }}</span>
          </button>
        </div>
      </div>

      <!-- Content Area -->
      <div class="lg:col-span-3">
        <!-- Panduan Dashboard -->
        <div v-if="activeSection === 'guide'" class="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 class="text-xl font-bold text-slate-800 mb-6">Panduan Dashboard</h2>
          <div class="space-y-6">
            <div v-for="(item, index) in guideItems" :key="index" class="flex gap-4">
              <div class="w-8 h-8 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-sm font-bold flex-shrink-0">
                {{ index + 1 }}
              </div>
              <div>
                <h3 class="font-semibold text-slate-800 mb-2">{{ item.title }}</h3>
                <p class="text-slate-600 text-sm">{{ item.content }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Tutorial XAI -->
        <div v-if="activeSection === 'xai'" class="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 class="text-xl font-bold text-slate-800 mb-6">Tutorial XAI (Explainable AI)</h2>
          <div class="space-y-6">
            <div v-for="(item, index) in xaiTutorials" :key="index" class="p-4 bg-slate-50 rounded-xl">
              <h3 class="font-semibold text-slate-800 mb-2 flex items-center gap-2">
                <svg class="w-5 h-5 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
                </svg>
                {{ item.title }}
              </h3>
              <p class="text-slate-600 text-sm">{{ item.content }}</p>
            </div>
          </div>
          
          <div class="mt-6 p-4 bg-emerald-50 rounded-xl border border-emerald-200">
            <h4 class="font-semibold text-emerald-800 mb-2">💡 Tips Penggunaan XAI</h4>
            <ul class="text-sm text-emerald-700 space-y-1">
              <li>• Gunakan SHAP heatmap untuk melihat fitur mana yang paling mempengaruhi risiko pasien</li>
              <li>• Gunakan Scenario Simulation untuk melihat dampak perubahan gaya hidup terhadap risiko</li>
              <li>• Selalu kombinasikan insight AI dengan penilaian klinis dokter</li>
            </ul>
          </div>
        </div>

        <!-- FAQ -->
        <div v-if="activeSection === 'faq'" class="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 class="text-xl font-bold text-slate-800 mb-6">Frequently Asked Questions (FAQ)</h2>
          <div class="space-y-4">
            <div v-for="(item, index) in faqItems" :key="index" class="border border-slate-200 rounded-xl overflow-hidden">
              <div class="p-4 bg-slate-50 font-medium text-slate-800">
                <span class="text-emerald-500 mr-2">Q:</span>{{ item.q }}
              </div>
              <div class="p-4 text-slate-600 text-sm">
                <span class="text-emerald-500 font-medium mr-2">A:</span>{{ item.a }}
              </div>
            </div>
          </div>
        </div>

        <!-- Kontak Admin -->
        <div v-if="activeSection === 'contact'" class="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <h2 class="text-xl font-bold text-slate-800 mb-6">Kontak Admin Sistem</h2>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="space-y-4">
              <div class="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                <div class="w-10 h-10 rounded-lg bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                  </svg>
                </div>
                <div>
                  <p class="text-sm text-slate-500">Admin</p>
                  <p class="font-medium text-slate-800">{{ contactInfo.admin }}</p>
                </div>
              </div>
              
              <div class="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                <div class="w-10 h-10 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                  </svg>
                </div>
                <div>
                  <p class="text-sm text-slate-500">Email</p>
                  <p class="font-medium text-slate-800">{{ contactInfo.email }}</p>
                </div>
              </div>
              
              <div class="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
                <div class="w-10 h-10 rounded-lg bg-purple-100 text-purple-600 flex items-center justify-center">
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                  </svg>
                </div>
                <div>
                  <p class="text-sm text-slate-500">Telepon</p>
                  <p class="font-medium text-slate-800">{{ contactInfo.phone }}</p>
                </div>
              </div>
            </div>
            
            <div class="space-y-4">
              <div class="p-4 bg-slate-50 rounded-xl">
                <p class="text-sm text-slate-500 mb-1">Alamat</p>
                <p class="font-medium text-slate-800">{{ contactInfo.address }}</p>
              </div>
              
              <div class="p-4 bg-slate-50 rounded-xl">
                <p class="text-sm text-slate-500 mb-1">Jam Operasional</p>
                <p class="font-medium text-slate-800">{{ contactInfo.hours }}</p>
              </div>
              
              <div class="p-4 bg-red-50 rounded-xl border border-red-200">
                <p class="text-sm text-red-600 mb-1">🔴 darurat</p>
                <p class="font-medium text-red-800">{{ contactInfo.emergency }}</p>
              </div>
            </div>
          </div>
          
          <div class="mt-6 flex gap-4">
            <button class="flex items-center gap-2 px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
              </svg>
              Kirim Email
            </button>
            <button class="flex items-center gap-2 px-4 py-2 border border-slate-200 text-slate-600 rounded-lg hover:bg-slate-50">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
              </svg>
              Live Chat
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>