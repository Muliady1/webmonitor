# 📋 DOKUMEN PENELITIAN

---

## 🎓 JUDUL PENELITIAN

### Penelitian 1
**"Integrasi XAI pada Sistem Surveilans Web Stratifikasi Risiko Kardiovaskular"**

- Platform: Nuxt 4 + AI
- Fokus: Clinical Decision Support System (CDSS)
- Fitur: Prediksi risiko + Explainable AI (SHAP/LIME)

---

## 🏗️ ARSITEKTUR SISTEM

### Arsitektur Umum
```
Client (Browser) → Nuxt 4 Frontend → Nuxt Server API → AI Service (Python/FastAPI) → Database (PostgreSQL)
```

### Komponen Sistem

| Komponen | Deskripsi |
|----------|-----------|
| **Frontend** | Dashboard dokter, form input, visualisasi hasil, grafik XAI |
| **Backend API** | Endpoint /api/predict, /api/pasien |
| **AI Engine** | Random Forest/XGBoost + SHAP/LIME |
| **Database** | Tabel: pasien, rekam_medis, hasil_prediksi |

### Alur Sistem
1. User login (tenaga kesehatan)
2. Input data klinis pasien
3. Data → API Nuxt → AI Service
4. Model memproses + XAI interpretasi
5. Hasil ditampilkan di frontend
6. Data disimpan ke database

### Output Sistem
- Kategori risiko (Low / Medium / High)
- Probabilitas (%)
- Penjelasan faktor risiko (XAI)
- Dashboard monitoring pasien

---

## 🚀 FITUR & KEUNGGULAN

- ✅ Explainable AI (SHAP/LIME)
- ✅ Mendukung keputusan klinis
- ✅ High-level research (publikasi tinggi)
- ✅ Clean Architecture (Domain, Application, Infrastructure, Presentation)
- ✅ Siap integrasi AI + XAI

---

## 📁 STRUKTUR PROJECT

```
ai-cardiovascular-app/
├── app/
│   ├── layouts/
│   │   ├── default.vue
│   │   └── dashboard.vue
│   └── pages/
│       ├── index.vue
│       ├── dashboard.vue
│       ├── patients/
│       │   ├── index.vue
│       │   └── [id].vue
│       └── prediction/
│           ├── input.vue
│           └── result.vue
│
├── domain/
│   ├── models/
│   │   ├── Patient.ts
│   │   └── Prediction.ts
│   └── repositories/
│       ├── IPredictRepository.ts
│       └── IPatientRepository.ts
│
├── infrastructure/
│   └── api/
│       ├── PredictApi.ts
│       └── PatientApi.ts
│
├── application/
│   └── usecases/
│       ├── PredictRisk.ts
│       └── GetPatients.ts
│
├── presentation/
│   └── components/
│       ├── dashboard/
│       │   ├── StatCard.vue
│       │   ├── RiskChart.vue
│       │   ├── TrendChart.vue
│       │   └── XAIChart.vue
│       ├── forms/
│       │   └── PatientForm.vue
│       └── layout/
│           ├── Sidebar.vue
│           └── Navbar.vue
│
├── server/
│   └── api/
│       └── predict.post.ts
│
├── nuxt.config.ts
└── app.vue
```

---

## 📌 TO-DO LIST

- [ ] Setup Nuxt 4 project
- [ ] Buat domain models (Patient, Prediction)
- [ ] Setup API endpoints
- [ ] Integrasi AI service (FastAPI)
- [ ] Build dashboard UI
- [ ] Implementasi XAI visualization
- [ ] Setup database PostgreSQL
- [ ] Testing & dokumentasi

---

## 📚 CATATAN

- Clean Architecture: Domain → Application → Infrastructure → Presentation
- Untuk medis: perlu Audit trail & Export PDF laporan pasien
- Bisa ditambahkan: Authentication (JWT), Role-based access (Doctor/Admin), Model versioning, Logging & monitoring