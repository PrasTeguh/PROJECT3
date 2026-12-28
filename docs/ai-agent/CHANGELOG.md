# Changelog — StockMate

Mencatat perubahan versi, dokumentasi, dan source code pada repositori `PrasTeguh/PROJECT3`.

## [Unreleased] — Phase 0 (Project Foundation)

### 2026-12-28 — Repository Restructuring & Phase 0 Foundation (`TASK-001`, `TASK-004`, `TASK-005`)
- **Added:**
  - `.gitignore` untuk melindungi file environment lokal, `.wrangler/`, dan file OS/editor.
  - `docs/PRD_ANALYSIS.md` berisi analisa PRD v3.0, pemetaan MVP vs Premium, audit 62 SVG Figma, risiko teknis, dan daftar pertanyaan terbuka.
  - `docs/figma-export/README.md` berisi katalog lengkap 62 file SVG dan pemetaan ke 27 layar PRD §3.6.
  - `docs/ai-agent/` dengan 8 file wajib PRD Part 6.3 (`PROJECT_CONTEXT.md`, `ROADMAP.md`, `TASKS.md`, `PROGRESS.md`, `ARCHITECTURE.md`, `DECISIONS.md`, `CHANGELOG.md`, `TEST_REPORT.md`).
  - Kerangka folder PRD Part 10 menggunakan `.gitkeep`: `assets/{icons,images,fonts}/`, `src/css/`, `src/js/{core,components,pages,services,database,state,utils}/`, `src/data/`, `functions/api/`, `migrations/`, `tests/`.
- **Changed / Moved:**
  - `README.md` diperbarui dengan ringkasan produk, tech stack, struktur repositori, dan tautan dokumentasi.
  - `PRD MyStockMate.md` dipindahkan ke `docs/PRD MyStockMate.md`.
  - 62 file SVG dari `docs/figma-export/assets/` dikelompokkan ke `docs/figma-export/foundations/` (5), `docs/figma-export/screens/light/` (29), dan `docs/figma-export/screens/dark/` (28).
- **Fixed:** *(belum ada perubahan kode)*
- **Breaking Changes:** Path `PRD MyStockMate.md` dan `docs/figma-export/assets/*.svg` berpindah ke subfolder terstruktur.


### 2026-12-28 — Initial PWA UI Foundation
- **Added:** Root `index.html`, `manifest.json`, `service-worker.js`, SVG app icon, modular demo data, and mobile-first UI stylesheet.
- **Added:** Static-data screens for dashboard, inventory, item detail and forms, stock transactions, shopping list, history, settings, theme, expiry, analytics, profile, notifications, and backup placeholder.
- **Added:** Hash navigation, responsive bottom navigation, Light/Dark theme selection, and app-shell cache.
- **Notes:** UI content uses demo data. IndexedDB persistence, backend integration, authentication, and complete QA remain out of scope for this initial UI foundation.
