# Test Report — StockMate

Mencatat seluruh pemeriksaan dan pengujian yang dilakukan pada proyek (**PRD Part 6.3**).

## 2026-12-28 — Phase 0 Repository & Asset Integrity Check

| Test Scenario | Expected Result | Actual Result | Status | Notes |
| :--- | :--- | :--- | :-: | :--- |
| Audit struktur folder terhadap PRD Part 10 | Seluruh folder utama (`assets/`, `src/`, `functions/api/`, `migrations/`, `tests/`, `docs/ai-agent/`) tersedia | Seluruh folder tersedia dan terlacak via `.gitkeep` | PASS | File kode root ditunda ke Phase 2/4 sesuai PRD Part 12 |
| Integritas pemindahan `PRD MyStockMate.md` | File berpindah ke `docs/PRD MyStockMate.md` tanpa kehilangan konten | Dipindahkan via `git mv`, ukuran & baris identik (1.566 baris, 36.101 bytes) | PASS | — |
| Integritas pemindahan 62 aset SVG Figma | 62/62 file SVG berpindah utuh ke `foundations/` (5), `screens/light/` (29), `screens/dark/` (28) | Terverifikasi 5 + 29 + 28 = 62 file SVG, folder lama `assets/` kosong & dihapus | PASS | — |
| Kelengkapan layar terhadap PRD §3.6 | Seluruh 27 layar wajib tersedia dalam Light Mode dan Dark Mode | 27/27 Light dan 27/27 Dark lengkap + 3 varian state tambahan | PASS | Lihat Known Issues di bawah |
| Kelengkapan dokumen wajib PRD Part 6.3 | 8 file wajib tersedia di `docs/ai-agent/` | Ke-8 file telah dibuat dan saling terhubung | PASS | — |

## Known Issues
- Belum ada padanan state `Dark · Theme Settings · Dark Selected.svg` (hanya `Theme Settings · Light Selected.svg` yang tersedia).
- Ikon PWA runtime (`192x192`, `512x512`, maskable) belum diekspor ke `assets/icons/`.
- Belum ada pengujian fungsional/UI/offline aplikasi karena belum ada source code pada Phase 0.


## 2026-12-28 — Initial PWA UI Foundation (Implementation Checkpoint)

| Check | Expected | Current Result | Status |
| :--- | :--- | :--- | :-: |
| Root entry point | `index.html` exists on `main` | Created and fetched back from GitHub | PASS |
| PWA shell files | Manifest and service worker exist | Both created; runtime install/offline test not run | PARTIAL |
| Figma token alignment | UI uses documented palette and theme variants | Core palette and Light/Dark CSS variables applied | PARTIAL |
| Navigation and static screens | PRD feature pages have working client-side navigation | Hash routes and static demo screens implemented | PENDING RUNTIME QA |
| Data persistence | Local data survives reload/offline | Demo data is in-memory only; IndexedDB not implemented | NOT IMPLEMENTED |
| Browser/device QA | No console errors; mobile and desktop layout verified | Not yet executed in a browser/device environment | NOT RUN |

No test is marked PASS unless the result was directly verified. Follow-up validation must cover JavaScript runtime, page transitions, responsive layout, installability, and offline launch.
