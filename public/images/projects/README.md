# Project Images Folder

Taruh gambar untuk masing-masing project di dalam foldernya masing-masing:

```text
public/images/projects/
├── 01-hr-attrition/        → Enterprise HR Attrition & Workforce Analytics
├── 02-nyc-traffic/         → NYC Traffic Accident Time-Series & Behavioral Analysis
├── 03-campaign-prediction/ → Customer Campaign Response Prediction & Statistical Analysis
├── 04-poestakas/           → PoestaKas — MSME Financial Management & KUR Loan Readiness
├── 05-chato/               → Chato — AI-Powered WhatsApp Automation for MSMEs
└── 06-neurogrip/           → NeuroGrip — AI/IoT Smart Glove for Hand Grip Assistance
```

## Cara Pakai

1. Masukkan gambar (`.png`, `.jpg`, atau `.webp`) ke folder project yang sesuai.
2. Buka `src/data/projects.ts`, lalu daftarkan path gambarnya pada array `images`:
   ```ts
   images: [
     { src: '/images/projects/01-hr-attrition/dashboard_1.png', alt: 'Dashboard page 1' },
     { src: '/images/projects/01-hr-attrition/dashboard_2.png', alt: 'Dashboard page 2' },
   ],
   ```
3. Jika ada **lebih dari 1 gambar**, tombol navigasi **kiri/kanan**, indikator titik, counter slide, dan swipe layar sentuh akan muncul otomatis di kartu project maupun modal Case Study.
