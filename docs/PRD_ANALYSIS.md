# PRD Analysis — StockMate (PRD v3.0)

**Sumber Utama:** [`docs/PRD MyStockMate.md`](PRD%20MyStockMate.md)  
**Task Terkait:** `TASK-001 — PRD Analysis` (Phase 0)  
**Status:** Draft Baseline — Menunggu Konfirmasi Keputusan Terbuka

---

## 1. Ringkasan Produk

- **Nama Produk:** StockMate — Household Inventory Management
- **Target Pasar:** Indonesia & Global
- **Platform:** Android-focused Progressive Web Application (PWA)
- **Model Bisnis:** Freemium (Free & Premium)
- **Core Value Proposition:** *"Know What You Have, When You Need It, And What To Buy Next."*
- **Filosofi:** *"Manage Less. Live More."*
- **Pengguna Utama:** Individu, pasangan, keluarga, pengelola rumah tangga, penghuni apartemen/kos/kontrakan.
- **Pengguna Sekunder:** Small Office Pantry, komunitas, organisasi kecil.

---

## 2. Batasan Teknis Wajib (Hard Constraints)

### Frontend
- **Wajib:** HTML5, CSS3, Vanilla JavaScript (ES Modules), IndexedDB, Service Worker, Web App Manifest.
- **Dilarang:** React, Next.js, Vue, Angular, Svelte, Node.js sebagai runtime aplikasi, framework frontend besar, serta library tanpa alasan teknis jelas.
- **UI/UX:** Mobile-first, mendukung **Light Theme** dan **Dark Theme** (manual + deteksi sistem + persistensi tanpa flash tema), serta judul menggunakan **Title Case** (*Capitalize Each Word*, hindari ALL CAPS untuk judul utama).

### Backend & Infrastruktur
- Cloudflare Workers (Backend API), Cloudflare D1 (Database), Cloudflare R2 (penyimpanan gambar jika diperlukan), Cloudflare Pages atau static asset hosting Workers, Cloudflare Queues (opsional).
- Pemisahan tegas frontend dan backend: frontend tidak boleh mengakses database langsung; seluruh komunikasi cloud melalui API.
- Tidak boleh menanam konfigurasi/secret di source code.
- Tidak boleh bergantung pada layanan berbayar tanpa persetujuan.

---

## 3. Pemisahan Scope: MVP (Free Plan) vs Premium Plan

### Fitur Inti MVP / Free Plan (PRD §5.1 & Phase 2–3)
1. Dashboard dasar (ringkasan total, tersedia, low stock, out of stock, aktivitas terbaru, ringkasan belanja).
2. Inventory Management (14 field data item & 10 kategori bawaan + kategori kustom).
3. Stock Transactions (minimal `Stock In`, `Stock Out`, `Adjustment` untuk MVP; jenis lain: `Purchase`, `Waste`, `Return`).
4. Transaction History.
5. Storage Locations & Minimum Stock.
6. Stock Monitoring (`NORMAL`, `LOW STOCK`, `OUT OF STOCK`).
7. Shopping List (manual, dari Low/Out of Stock, checklist, konversi ke `Stock In`).
8. Purchase Price.
9. Offline Mode + Local Storage (IndexedDB).
10. Local Backup & Export/Import.

**Hipotesis batas Free Plan (PRD §5.1):**
- Maksimal **50 barang aktif**.
- **1 Household**.
- **1 perangkat utama**.
- Tanpa Cloud Sync multi-device.

### Fitur Premium Plan / Pengembangan Lanjutan (PRD §5.2 & Phase 7–8)
- Unlimited Inventory.
- Full Consumption Analytics (harian, mingguan, bulanan, waste, estimasi hari habis).
- Smart Replenishment.
- Advanced Expiry Management (pengingat & batch).
- Family Sharing (role: `Owner`, `Admin`, `Member`, `Viewer`).
- Cloud Backup & Multi-device Sync (offline queue, conflict detection, retry).
- Advanced Dashboard & Advanced Reports.
- Barcode Scanning.
- Advanced Notifications.
- Integrasi Android native opsional (Widget / native notifications terpisah dari PWA).

**Hipotesis harga (PRD §5.3):**
- Free: Rp0
- Premium Monthly: Rp9.900/bulan
- Premium Yearly: Rp99.000/tahun

---

## 4. Audit Ekspor Desain Figma (62 File SVG)

Seluruh **27 layar** yang disyaratkan pada **PRD §3.6** telah tersedia di [`docs/figma-export/`](figma-export/README.md) dalam kedua tema:

| Kategori | Jumlah File | Keterangan |
| :--- | ---: | :--- |
| Foundations / Design System | 5 | Color Tokens, Component Library, Handoff, Layout Scale, Typography |
| Screen — Light Mode | 29 | 27 layar PRD + 2 state tambahan (`Shopping List Detail · Item Checked`, `Theme Settings · Light Selected`) |
| Screen — Dark Mode | 28 | 27 layar PRD + 1 state tambahan (`Dark · Shopping List Detail · Item Checked`) |
| **Total** | **62** | **Lengkap untuk 27/27 layar wajib Light & Dark** |

**Temuan kecil desain:**
- Varian `Theme Settings · Light Selected.svg` tersedia untuk Light Mode, namun belum ada padanan `Dark · Theme Settings · Dark Selected.svg` (minor; tetap ada `Dark · Theme Settings.svg`).
- Belum tersedia file ikon aplikasi PWA (`192x192`, `512x512`, maskable icon) di folder `assets/icons/`.

---

## 5. Requirement yang Masih Ambigu / Perlu Keputusan (Open Questions)

Sebelum masuk ke `TASK-002`, `TASK-003`, dan implementasi Phase 2+, beberapa keputusan berikut perlu ditetapkan di `DECISIONS.md`:

1. **Guest Mode vs Wajib Login:** Apakah pengguna Free/MVP langsung bisa memakai aplikasi tanpa membuat akun (Guest Mode lokal), dan bagaimana kebijakan impor data lokal jika pengguna nantinya login/upgrade ke Cloud?
2. **Model Batch & Expiry Date:** PRD §4.2 menempatkan satu `Expiry Date` pada item, sedangkan §4.6 menyebut dukungan batch pada pengembangan lanjutan. Perlu diputuskan apakah tabel database sejak awal memisahkan `item_batches` atau cukup di kolom item dulu.
3. **Presisi Kuantitas & Satuan:** Apakah stok mendukung desimal (mis. `1.5 kg`, `0.25 liter`) atau integer, serta daftar satuan bawaan yang didukung.
4. **Aturan Koreksi / Reversal Transaksi:** Karena setiap perubahan stok wajib tercatat sebagai transaksi (§4.3), bagaimana aturan edit/hapus/void transaksi yang salah input?
5. **Resolusi Konflik Sinkronisasi Offline:** Strategi pasti saat dua perangkat mengubah item/stok yang sama (append-only ledger transaksi, version check, LWW untuk metadata, atau manual merge).
6. **Zona Waktu & Kalkulasi Expiry:** Bagaimana aturan batas tanggal kedaluwarsa (`expiring soon` berapa hari sebelumnya, dan acuan zona waktu household vs perangkat).
7. **Distribusi Billing Android:** PRD §5.4 menyebut Google Play Billing untuk distribusi Android (biasanya via TWA/wrapper native), sedangkan aplikasi inti adalah PWA murni. Perlu kepastian apakah Phase 7 menargetkan TWA Play Store atau juga pembayaran web.
8. **Target Deployment Cloudflare:** PRD §2.2 menyebut *"Cloudflare Pages atau static asset hosting Workers"*, sedangkan §10 mencantumkan `functions/api/` (pola Pages Functions) **bersamaan dengan** `wrangler.jsonc`. Perlu ditetapkan satu pola resmi (Workers Static Assets + API Worker vs Pages + Pages Functions).
9. **AI Development Agent Name:** PRD menulis `ChatGPT` di beberapa bagian; standar dokumentasi di `docs/ai-agent/` dibuat netral agar kompatibel dengan AI Agent apa pun.
10. **Bahasa Antarmuka (i18n):** Target pasar Indonesia & Global (§1.1), namun contoh judul PRD §3.2 berbahasa Inggris (`Household Overview`, `My Inventory`, dst.). Perlu diputuskan bahasa default MVP (Inggris, Indonesia, atau i18n sejak awal).

---

## 6. Risiko Teknis & Mitigasi Awal

| Risiko | Dampak | Mitigasi Awal |
| :--- | :--- | :--- |
| Inkonsistensi stok akibat transaksi ganda offline | Tinggi | Gunakan `idempotency_key` (UUID per transaksi di klien) dan ledger transaksi terverifikasi |
| Flash tema (FOUC) saat startup PWA | Sedang | Skrip inisialisasi tema sinkron di `<head>` sebelum CSS/body dirender |
| Evolusi skema IndexedDB & D1 tidak selaras | Tinggi | Definisikan blueprint data tunggal dan skrip migrasi berversi sejak `TASK-003` |
| Pembatasan kuota Free Plan (50 item) mudah diakali di klien | Rendah–Sedang | Untuk mode lokal saja enforce di UI/service; saat terhubung cloud enforce di backend API |
| Aset SVG Figma berukuran besar (hingga 1,4 MB) | Rendah | SVG hanya disimpan sebagai referensi desain di `docs/figma-export/`, bukan dibundel ke runtime |
| Perilaku background sync Android PWA terbatas | Sedang | Sediakan trigger sinkronisasi saat app dibuka, event `online`, dan tombol sinkronisasi manual |

---

## 7. Urutan Dependensi Eksekusi (Ringkas)

```text
Phase 0 (Foundation: PRD Analysis -> Architecture -> DB Blueprint -> Repo & AI Docs)
   └─▶ Phase 1 (Figma Design — aset 62 SVG sudah tersedia, perlu verifikasi handoff & ikon PWA)
         └─▶ Phase 2 (Frontend Foundation: Struktur, Tokens, Theme Engine, Components, Nav, PWA)
               └─▶ Phase 3 (Frontend MVP Offline: IndexedDB -> Inventory -> Transactions -> Monitoring -> Shopping -> Dashboard -> Backup)
                     └─▶ Phase 4 (Backend Foundation: Cloudflare Env -> D1 Migrations -> API -> Auth -> Household)
                           └─▶ Phase 5 (Backend Feature Modules)
                                 └─▶ Phase 6 (Offline Sync & Conflict Resolution)
                                       └─▶ Phase 7 (Freemium & Billing)
                                             └─▶ Phase 8 (Advanced Features)
                                                   └─▶ Phase 9 (QA & Production Release)
```
