# Architecture — StockMate

**Status:** Draft Awal (Baseline dari PRD v3.0 — menunggu finalisasi `TASK-002`)

## 1. System Architecture

StockMate menggunakan arsitektur **Offline-First Android PWA** yang terpisah tegas dari backend **Cloudflare**:

```text
[ Android PWA (Vanilla JS ES Modules) ]
   ├── UI Layer (Pages, Components, Theme Engine)
   ├── Service Worker (App Shell Cache & Offline Fallback)
   ├── IndexedDB (Local Source of Truth untuk Mode Offline/Free)
   └── Sync Queue (Antrean Transaksi Offline — Phase 6)
            │
            │  HTTPS REST API (JSON) — tidak ada akses DB langsung
            ▼
[ Cloudflare Workers API (Backend) ]
   ├── Auth & Household Isolation
   ├── Validation, Rate Limiting, Error Handling
   ├── Subscription / Entitlement Verification
   ├── Cloudflare D1 (Relational Database)
   ├── Cloudflare R2 (Image Storage — opsional)
   └── Cloudflare Queues (Background Processing — opsional)
```

## 2. Frontend Structure (`src/`, Phase 2+)

Mengikuti **PRD Part 10**:
- `index.html`, `manifest.json`, `service-worker.js` *(akan dibuat di Phase 2)*
- `assets/` — `icons/`, `images/`, `fonts/`
- `src/css/` — `tokens.css`, `themes.css`, `base.css`, `layout.css`, `components.css`
- `src/js/app.js` — entry point aplikasi
- `src/js/core/` — router, theme engine, config, error handler
- `src/js/components/` — reusable UI components (Light & Dark)
- `src/js/pages/` — tampilan halaman (27 layar terbagi sesuai prioritas MVP/lanjutan)
- `src/js/services/` — business logic, API client, backup/export, sync
- `src/js/database/` — IndexedDB wrapper, schema versioning, object stores
- `src/js/state/` — state management ringan Vanilla JS
- `src/js/utils/` — helper murni (format tanggal, angka, validasi)
- `src/data/` — data statis bawaan (mis. kategori default PRD §4.2)

## 3. Backend Structure (`functions/api/` & `migrations/`, Phase 4+)
- Endpoint API backend dipisahkan per modul domain (auth, household, inventory, transactions, shopping, backup/sync, images, notifications, subscriptions).
- Migrasi skema Cloudflare D1 ditempatkan berurutan di `migrations/`.
- Konfigurasi deployment Cloudflare di `wrangler.jsonc` *(dibuat setelah pola deployment diputuskan di `TASK-002`)*.

> **Catatan Terbuka:** PRD §2.2 menyebut *"Cloudflare Pages atau static asset hosting Workers"*, sementara §10 menampilkan `functions/api/` dan `wrangler.jsonc`. Perlu ditetapkan satu pola resmi sebelum `TASK-401`.

## 4. Database Design (Pending `TASK-003`)
Entitas inti yang teridentifikasi dari PRD Part 4–5 (detail kolom, relasi, index, dan migrasi akan dirancang pada `TASK-003`):
- Users, Households, Household Members (roles: `Owner`, `Admin`, `Member`, `Viewer`)
- Categories, Storage Locations
- Inventory Items (dan opsional `item_batches` sesuai keputusan batch model)
- Stock Transactions (`Stock In`, `Stock Out`, `Purchase`, `Adjustment`, `Waste`, `Return`)
- Shopping Lists & Shopping List Items
- Sync Queue / Metadata & Entitlements / Subscriptions

## 5. API Design (Pending `TASK-002` & `TASK-403`)
- Standar format respons, autentikasi/sesi, validasi request, rate limiting, serta `idempotency_key` untuk transaksi offline akan ditentukan sebelum implementasi backend.

## 6. Data Flow & Offline Synchronization
- **Mode Free / Offline:** Semua baca/tulis berlangsung lokal melalui IndexedDB. Perubahan stok selalu menghasilkan catatan transaksi.
- **Mode Cloud / Multi-device (Phase 6):** Perubahan lokal masuk ke antrean offline berstatus `pending` dengan timestamp dan UUID unik (`idempotency_key`), lalu dikirim saat koneksi kembali, diikuti pull perubahan terbaru dan resolusi konflik tanpa duplikasi transaksi.
