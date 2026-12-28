# StockMate — Household Inventory Management

> *"Know What You Have, When You Need It, And What To Buy Next."*  
> **Product Philosophy:** *"Manage Less. Live More."*

Repositori **PROJECT3** untuk pengembangan **StockMate**, sebuah aplikasi **Android-focused Progressive Web Application (PWA)** pengelolaan persediaan rumah tangga yang **offline-first**, ringan, modular, dan menggunakan model bisnis **Freemium**.

## Status Saat Ini

- **Fase Aktif:** Phase 0 — Project Foundation
- **Status Repositori:** Struktur folder, dokumentasi PRD, hasil analisa PRD, katalog ekspor Figma (62 SVG), dan dokumentasi progres AI Agent (`/docs/ai-agent/`) telah disiapkan.
- **Implementasi Kode:** Belum dimulai (menunggu persetujuan baseline Phase 0 sesuai PRD Part 12).

## Technology Stack (Sesuai PRD v3.0)

| Lapisan | Teknologi |
| :--- | :--- |
| **Frontend** | HTML5, CSS3, Vanilla JavaScript (ES Modules), IndexedDB, Service Worker, Web App Manifest |
| **Dilarang di Frontend** | React, Next.js, Vue, Angular, Svelte, runtime Node.js aplikasi, framework besar |
| **Backend API** | Cloudflare Workers |
| **Database** | Cloudflare D1 |
| **Object Storage** | Cloudflare R2 (jika diperlukan) |
| **Hosting & Background** | Cloudflare Pages / Workers Static Assets, Cloudflare Queues (opsional) |
| **Desain UI/UX** | Figma (Light Theme & Dark Theme) |
| **Version Control** | GitHub (`PrasTeguh/PROJECT3`) |

## Struktur Repositori

Disusun mengikuti rekomendasi **PRD Part 10** dengan penempatan PRD dan aset Figma di dalam `docs/`.

```text
PROJECT3/
├── .gitignore
├── README.md
│
├── assets/                     # Aset runtime aplikasi (Phase 2+)
│   ├── icons/
│   ├── images/
│   └── fonts/
│
├── src/                        # Source code frontend Vanilla JS (Phase 2+)
│   ├── css/
│   ├── js/
│   │   ├── core/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── database/
│   │   ├── state/
│   │   └── utils/
│   └── data/
│
├── functions/                  # Endpoint backend API Cloudflare (Phase 4+)
│   └── api/
│
├── migrations/                 # Migrasi skema Cloudflare D1 (Phase 4+)
│
├── tests/                      # Pengujian aplikasi (Phase 3+ & Phase 9)
│
└── docs/
    ├── PRD MyStockMate.md      # Dokumen kebutuhan produk utama (PRD v3.0)
    ├── PRD_ANALYSIS.md         # Analisa PRD, scope MVP vs Premium, risiko & audit desain
    │
    ├── figma-export/           # 62 file ekspor SVG dari Figma
    │   ├── README.md           # Katalog aset & pemetaan ke 27 layar PRD §3.6
    │   ├── foundations/        # 5 SVG design system (tokens, typography, layout, library, handoff)
    │   └── screens/
    │       ├── light/          # 29 SVG layar Light Mode
    │       └── dark/           # 28 SVG layar Dark Mode
    │
    └── ai-agent/               # Sistem persistensi progres & checkpoint (PRD Part 6.3)
        ├── PROJECT_CONTEXT.md
        ├── ROADMAP.md
        ├── TASKS.md
        ├── PROGRESS.md
        ├── ARCHITECTURE.md
        ├── DECISIONS.md
        ├── CHANGELOG.md
        └── TEST_REPORT.md
```

> Catatan: File root aplikasi seperti `index.html`, `manifest.json`, `service-worker.js`, dan `wrangler.jsonc` belum dibuat karena sesuai **PRD Part 12** tahap implementasi dimulai setelah analisa, perencanaan, dan fondasi proyek disetujui.

## Dokumentasi Penting

- [PRD MyStockMate.md](docs/PRD%20MyStockMate.md) — Spesifikasi produk lengkap (v3.0, Part 1–12).
- [PRD_ANALYSIS.md](docs/PRD_ANALYSIS.md) — Hasil analisa PRD, pemetaan MVP vs Premium, dan daftar pertanyaan terbuka.
- [Figma Export Catalog](docs/figma-export/README.md) — Daftar lengkap 62 file SVG hasil ekspor Figma.
- [Project Context](docs/ai-agent/PROJECT_CONTEXT.md) · [Roadmap](docs/ai-agent/ROADMAP.md) · [Tasks](docs/ai-agent/TASKS.md) · [Progress](docs/ai-agent/PROGRESS.md)
- [Architecture](docs/ai-agent/ARCHITECTURE.md) · [Decisions](docs/ai-agent/DECISIONS.md) · [Changelog](docs/ai-agent/CHANGELOG.md) · [Test Report](docs/ai-agent/TEST_REPORT.md)
