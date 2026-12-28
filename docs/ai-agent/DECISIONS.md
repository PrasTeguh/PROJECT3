# Architectural & Product Decisions — StockMate

Mencatat seluruh keputusan arsitektur, teknologi, desain, dan perubahan requirement beserta alasannya (**PRD Part 6.3**).

## Accepted Decisions (Dari PRD v3.0)

### ADR-001 — Frontend Stack Vanilla Web (No Heavy Framework)
- **Status:** Accepted (PRD §2.2)
- **Keputusan:** Frontend wajib menggunakan HTML5, CSS3, Vanilla JavaScript (ES Modules), IndexedDB, Service Worker, dan Web App Manifest. Dilarang memakai React, Next.js, Vue, Angular, Svelte, atau runtime Node.js aplikasi.
- **Alasan:** Menjaga aplikasi tetap ringan, cepat, mudah dirawat, dan optimal sebagai Android-focused PWA offline-first.

### ADR-002 — Backend Cloudflare Stack
- **Status:** Accepted (PRD §2.2)
- **Keputusan:** Backend menggunakan Cloudflare Workers, Cloudflare D1, dan Cloudflare R2 (jika gambar diperlukan).
- **Alasan:** Terintegrasi penuh, rendah latency, hemat biaya untuk tahap awal Freemium, dan memisahkan frontend dari database.

### ADR-003 — Dual Theme (Light & Dark) & Title Case
- **Status:** Accepted (PRD §3.2–3.3)
- **Keputusan:** Seluruh komponen wajib mendukung Light Theme & Dark Theme (manual, deteksi sistem, persistensi tanpa flash), dan judul utama wajib memakai Title Case (*Capitalize Each Word*).
- **Alasan:** Konsistensi UI/UX dan keterbacaan optimal di perangkat mobile.

### ADR-004 — Penataan Repositori `PROJECT3`
- **Status:** Accepted (TASK-004)
- **Keputusan:**
  - Struktur folder root mengikuti **PRD Part 10** (`assets/`, `src/`, `functions/api/`, `migrations/`, `tests/`, `docs/ai-agent/`).
  - `PRD MyStockMate.md` dipindahkan dari root ke `docs/PRD MyStockMate.md` agar seluruh dokumentasi terpusat di `docs/`.
  - 62 ekspor SVG Figma dipindahkan dari `docs/figma-export/assets/` ke `foundations/` (5), `screens/light/` (29), dan `screens/dark/` (28) dengan tetap mempertahankan nama file asli.
  - File kode root (`index.html`, `manifest.json`, `service-worker.js`, `wrangler.jsonc`) **belum** dibuat sampai masuk fase implementasi sesuai **PRD Part 12**.
- **Alasan:** Memenuhi standar struktur PRD tanpa membuat file kode kosong prematur atau kehilangan aset desain.

### ADR-005 — Dokumentasi AI Agent Netral Vendor
- **Status:** Accepted (TASK-005)
- **Keputusan:** Dokumentasi di `docs/ai-agent/` menggunakan istilah netral *"AI Agent"* meski PRD mencantumkan `ChatGPT`.
- **Alasan:** Memungkinkan kolaborasi lintas AI development agent tanpa mengubah teks PRD asli.

---

## Pending Decisions (Perlu Persetujuan Pemilik Produk)

Daftar lengkap ada di [`docs/PRD_ANALYSIS.md`](../PRD_ANALYSIS.md#5-requirement-yang-masih-ambigu--perlu-keputusan-open-questions):
- Guest Mode vs Wajib Login & kebijakan impor data lokal ke cloud
- Pola deployment Cloudflare (`Pages + Functions` vs `Workers Static Assets + API Worker`)
- Model batch & `expiry_date`
- Presisi kuantitas (integer vs desimal) & katalog satuan
- Aturan koreksi/reversal transaksi stok
- Strategi resolusi konflik sinkronisasi offline
- Aturan zona waktu & ambang hari `expiring soon`
- Jalur distribusi & billing Android (Google Play Billing via TWA/native vs web)
- Bahasa default antarmuka MVP (Inggris, Indonesia, atau i18n)
