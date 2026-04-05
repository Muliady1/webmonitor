export const useAppLink = () => {
  const menuItems = [
    { icon: 'dashboard', label: 'Dashboard', path: '/', desc: 'Ringkasan prediksi dan status pasien' },
    { icon: 'users', label: 'Data Pasien', path: '/datapasien', desc: 'Tabel/daftar pasien, filter risiko, umur' },
    { icon: 'brain', label: 'Prediksi AI / XAI', path: '/prediksi', desc: 'Detail model AI, hasil prediksi, visualisasi' },
    { icon: 'file-text', label: 'Laporan / Export', path: '/laporan', desc: 'Unduh PDF, CSV, atau grafik' },
    { icon: 'settings', label: 'Pengaturan', path: '/pengaturan', desc: 'User profile, role management, konfigurasi' },
    { icon: 'help-circle', label: 'Bantuan / Info', path: '/info', desc: 'Dokumentasi XAI, tutorial' },
  ]

  const navigateTo = (path: string) => {
    const router = useRouter()
    router.push(path)
  }

  return {
    menuItems,
    navigateTo
  }
}