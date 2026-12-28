# Project Context — StockMate

## Product Overview
**StockMate** adalah aplikasi pengelolaan persediaan rumah tangga (*Household Inventory Management*) untuk mencatat, memantau, dan mengelola barang di rumah, termasuk stok rendah/habis, tanggal kedaluwarsa, daftar belanja, riwayat transaksi, dan pola konsumsi.

- **Target Pasar:** Indonesia & Global
- **Platform:** Android-focused Progressive Web Application (PWA)
- **Model Bisnis:** Freemium (Free & Premium)
- **Repositori Utama:** `PrasTeguh/PROJECT3`

## Product Vision & Philosophy
- **Vision:** Menjadi aplikasi manajemen persediaan rumah tangga yang dapat digunakan oleh individu maupun keluarga di seluruh dunia.
- **Core Value Proposition:** *"Know What You Have, When You Need It, And What To Buy Next."*
- **Product Philosophy:** *"Manage Less. Live More."*

## Technology Stack
- **Frontend (Wajib):** HTML5, CSS3, Vanilla JavaScript (ES Modules), IndexedDB, Service Worker, Web App Manifest.
- **Frontend (Dilarang):** React, Next.js, Vue, Angular, Svelte, Node.js runtime aplikasi, framework frontend besar, library tanpa alasan teknis jelas.
- **Backend:** Cloudflare Workers (API), Cloudflare D1 (Database), Cloudflare R2 (penyimpanan gambar jika diperlukan), Cloudflare Pages / Workers Static Assets, Cloudflare Queues (opsional).
- **Desain UI/UX:** Figma (`docs/figma-export/`).
- **Source Control & Progress:** GitHub (`PrasTeguh/PROJECT3`).

## Architecture Summary
- Pemisahan tegas antara frontend (PWA offline-first dengan IndexedDB) dan backend (Cloudflare Workers API + D1).
- Frontend tidak pernah mengakses database langsung; seluruh komunikasi cloud melalui API.
- Mendukung offline transaction queue, sinkronisasi ulang, deteksi konflik, dan idempotency.

## Coding & Design Standards
- Mobile-first, modular, reusable components, single source of truth untuk design tokens dan aturan bisnis.
- **Light Theme** & **Dark Theme** wajib tersedia pada seluruh komponen dengan deteksi sistem dan persistensi tanpa flash tema.
- **Title Case** (*Capitalize Each Word*) untuk seluruh judul utama; hindari ALL CAPS.
- Konfigurasi environment tidak boleh ditanam di source code.
- Dokumentasi dan checkpoint disimpan di GitHub pada setiap penyelesaian task.

## Project Constraints
- Tidak ada ketergantungan layanan berbayar tanpa persetujuan.
- Fitur dasar Free Plan tidak boleh dinonaktifkan jika pengguna membatalkan Premium.
- Jangan langsung membangun seluruh aplikasi sekaligus — ikuti alur Analyze → Plan → Prepare → Design → Implement → Test & Release (**PRD Part 12**).

## Important Decisions
Lihat [`DECISIONS.md`](DECISIONS.md) untuk daftar keputusan resmi (`ADR-001` s.d. seterusnya) dan pertanyaan terbuka yang menunggu persetujuan.
