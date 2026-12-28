# Tasks — StockMate

**Standar Prioritas (PRD §8.1):** `P0` Critical · `P1` High (MVP) · `P2` Medium (Lanjutan) · `P3` Low  
**Standar Status (PRD §8.2):** `BACKLOG` · `READY` · `IN_PROGRESS` · `BLOCKED` · `REVIEW` · `TESTING` · `DONE`

## Phase 0 — Project Foundation

| Task ID | Task Name | Description | Priority | Dependencies | Status | Acceptance Criteria |
| :--- | :--- | :--- | :-: | :--- | :--- | :--- |
| `TASK-001` | PRD Analysis | Analisa PRD v3.0, pemetaan MVP vs Premium, batasan teknis, risiko, pertanyaan terbuka, dan audit 62 SVG Figma. | P0 | — | `DONE` | `docs/PRD_ANALYSIS.md` tersedia dan mencakup seluruh poin analisis serta daftar keputusan terbuka. |
| `TASK-002` | Technical Architecture | Finalisasi arsitektur frontend, backend Cloudflare Workers/Pages, offline-first, data flow, dan i18n/Guest Mode. | P0 | `TASK-001` | `READY` | Keputusan terbuka arsitektur disetujui dan terdokumentasi di `ARCHITECTURE.md` & `DECISIONS.md`. |
| `TASK-003` | Database Planning | Blueprint entity, relasi, primary key, indexing, presisi kuantitas, batch model, dan strategi migrasi D1/IndexedDB. | P0 | `TASK-002` | `BACKLOG` | Skema tabel dan strategi migrasi terdokumentasi sebelum coding API/IndexedDB. |
| `TASK-004` | GitHub Repository Setup | Susun struktur folder sesuai PRD Part 10, pindahkan PRD & rapikan 62 aset Figma ke subfolder, tambah `.gitignore` & `README.md`. | P0 | — | `DONE` | Struktur folder rapi sesuai PRD Part 10, seluruh 62 SVG terorganisir tanpa kehilangan file, dan ter-push ke `main`. |
| `TASK-005` | AI Agent Documentation Setup | Siapkan folder `/docs/ai-agent/` berisi 8 file wajib PRD Part 6.3 dan format checkpoint. | P0 | `TASK-004` | `DONE` | Ke-8 file wajib tersedia di `docs/ai-agent/` dan selaras dengan status terbaru proyek. |

## Phase 1 — UI/UX Design in Figma (Audit Awal)

| Task ID | Task Name | Description | Priority | Dependencies | Status | Acceptance Criteria |
| :--- | :--- | :--- | :-: | :--- | :--- | :--- |
| `TASK-101` | Design Research | Arah desain, pola UI mobile, UX, dan navigasi. | P0 | `TASK-001` | `REVIEW` | Tercakup dalam artefak Figma; perlu verifikasi akhir pemilik produk. |
| `TASK-102` | Design System | Color tokens, typography, layout scale. | P0 | `TASK-101` | `REVIEW` | 3 SVG foundations tersedia di `docs/figma-export/foundations/`. |
| `TASK-103` | Theme Design | Light Theme & Dark Theme. | P0 | `TASK-102` | `REVIEW` | 27/27 layar tersedia dalam versi Light & Dark; catat opsi tambah `Dark · Theme Settings · Dark Selected.svg`. |
| `TASK-104` | Component Library | Pustaka komponen & state. | P0 | `TASK-102` | `REVIEW` | `StockMate Component Library.svg` tersedia. |
| `TASK-105` | Main Screen Design | Layar inti MVP (Dashboard, Inventory, Detail, Add/Edit, Shopping, History, Settings). | P0 | `TASK-104` | `REVIEW` | Seluruh layar inti tersedia di `screens/light/` dan `screens/dark/`. |
| `TASK-106` | Advanced Screen Design | Analytics, Expiry, Smart Replenishment, Family Sharing, Subscription, Backup & Sync. | P2 | `TASK-104` | `REVIEW` | Seluruh layar lanjutan tersedia di `screens/light/` dan `screens/dark/`. |
| `TASK-107` | Interaction Prototype | Alur navigasi & interaksi di Figma. | P1 | `TASK-105` | `BACKLOG` | Perlu verifikasi link prototype interaktif Figma (tidak tercakup dalam ekspor SVG statis). |
| `TASK-108` | Design Handoff | Dokumentasi handoff, responsive rules, dan ekspor ikon PWA runtime. | P0 | `TASK-105` | `REVIEW` | `StockMate Handoff.svg` tersedia; ikon aplikasi PWA (`assets/icons/`) belum diekspor. |

## Phase 2–9 (Ringkasan Backlog)

| Phase | Rentang Task | Status |
| :--- | :--- | :--- |
| Phase 2 — Frontend Foundation | `TASK-201` s.d. `TASK-206` | `IN_PROGRESS` |
| Phase 3 — Frontend MVP Modules | `TASK-301` s.d. `TASK-307` | `BACKLOG` |
| Phase 4 — Backend Foundation | `TASK-401` s.d. `TASK-405` | `BACKLOG` |
| Phase 5 — Backend Feature Modules | `TASK-501` s.d. `TASK-506` | `BACKLOG` |
| Phase 6 — Offline Sync & Data Consistency | `TASK-601` s.d. `TASK-604` | `BACKLOG` |
| Phase 7 — Premium & Monetization | `TASK-701` s.d. `TASK-704` | `BACKLOG` |
| Phase 8 — Advanced Features | `TASK-801` s.d. `TASK-806` | `BACKLOG` |
| Phase 9 — Quality Assurance & Release | `TASK-901` s.d. `TASK-906` | `BACKLOG` |
