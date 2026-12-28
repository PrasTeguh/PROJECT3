# PRODUCT REQUIREMENTS DOCUMENT (PRD)
# STOCKMATE — HOUSEHOLD INVENTORY MANAGEMENT

**PRD Version:** 3.0  
**Status:** Draft — Development Specification  
**Product Category:** Household Inventory Management  
**Target Market:** Indonesia & Global  
**Platform:** Android PWA  
**Business Model:** Freemium  
**UI Design Tool:** Figma  
**AI Development Agent:** ChatGPT  
**Source Code & Version Control:** GitHub  
**Cloud Infrastructure:** Cloudflare  
**Frontend Technology:** HTML, CSS, Vanilla JavaScript  
**Backend Technology:** Cloudflare Workers  
**Database:** Cloudflare D1  

---

# PART 1 — PRODUCT VISION & REQUIREMENTS

## 1.1 Product Overview

StockMate adalah aplikasi pengelolaan persediaan rumah tangga yang membantu pengguna mencatat, memantau, dan mengelola barang yang dimiliki di rumah.

Aplikasi dirancang untuk memberikan informasi mengenai:
- Barang yang tersedia.
- Jumlah stok setiap barang.
- Barang yang hampir habis.
- Barang yang sudah habis.
- Barang yang mendekati kedaluwarsa.
- Barang yang perlu dibeli.
- Riwayat pembelian dan penggunaan.
- Pola konsumsi rumah tangga.

StockMate harus memiliki pengalaman penggunaan yang sederhana, modern, cepat, dan intuitif.

## 1.2 Product Vision

Menjadi aplikasi manajemen persediaan rumah tangga yang dapat digunakan oleh individu maupun keluarga di seluruh dunia.

**Core Value Proposition:**

"Know What You Have, When You Need It, And What To Buy Next."

## 1.3 Target Users

Primary:
- Individu.
- Pasangan.
- Keluarga.
- Pengelola rumah tangga.
- Penghuni apartemen, kos, dan kontrakan.

Secondary:
- Small Office Pantry.
- Komunitas.
- Organisasi kecil.

## 1.4 Product Principles

1. Simple and Intuitive.
2. Offline First.
3. Mobile First.
4. Fast and Lightweight.
5. Privacy Focused.
6. Scalable Architecture.
7. Automation Oriented.
8. Freemium Business Model.
9. Maintainable Source Code.
10. Consistent UI/UX.

---

# PART 2 — PLATFORM & TECHNOLOGY REQUIREMENTS

## 2.1 Platform

StockMate dibangun sebagai Android-focused Progressive Web Application (PWA).

Target pengalaman:
- Dapat diinstal melalui browser Android.
- Memiliki ikon aplikasi pada Home Screen.
- Menggunakan tampilan standalone tanpa browser toolbar.
- Responsive pada berbagai ukuran layar.
- Mendukung Light Mode dan Dark Mode.
- Dapat digunakan secara offline.
- Memiliki pengalaman navigasi menyerupai aplikasi Android native.

Catatan: StockMate merupakan PWA yang berjalan di Android, bukan APK native murni. Kemampuan seperti Android Home Screen Widget, integrasi sistem tertentu, dan beberapa background task memerlukan implementasi native tambahan apabila nantinya dibutuhkan.

## 2.2 Technology Stack

### Frontend

WAJIB menggunakan:
- HTML5.
- CSS3.
- Vanilla JavaScript (ES Modules).
- IndexedDB.
- Service Worker.
- Web App Manifest.

DILARANG menggunakan:
- React.
- Next.js.
- Vue.
- Angular.
- Svelte.
- Node.js sebagai runtime aplikasi.
- Framework frontend besar.
- Library yang tidak memiliki alasan teknis jelas.

Penggunaan library JavaScript kecil diperbolehkan jika benar-benar diperlukan dan disetujui dalam dokumentasi arsitektur.

### Backend

Menggunakan Cloudflare:
- Cloudflare Workers: Backend API.
- Cloudflare D1: Database.
- Cloudflare R2: Penyimpanan gambar jika diperlukan.
- Cloudflare Pages atau static asset hosting Workers: Distribusi frontend sesuai arsitektur deployment.
- Cloudflare Queues: Background processing jika diperlukan.

### Development & Version Control

- Figma: UI/UX Design.
- ChatGPT: AI Development Agent.
- GitHub: Source Code Repository.
- Cloudflare: Hosting dan Backend Infrastructure.

## 2.3 Architecture Principles

1. Frontend dan backend dipisahkan secara jelas.
2. Frontend tidak boleh mengakses database secara langsung.
3. Semua komunikasi cloud melalui API.
4. Data lokal menggunakan IndexedDB.
5. Aplikasi harus tetap dapat beroperasi tanpa internet untuk fungsi inti.
6. Sinkronisasi harus mendukung antrean transaksi offline.
7. Backend harus memvalidasi semua request.
8. Source code harus modular dan mudah dipelihara.
9. Konfigurasi environment tidak boleh ditanam langsung di source code.
10. Tidak boleh ada ketergantungan terhadap layanan berbayar tanpa persetujuan.

---

# PART 3 — UI/UX DESIGN SYSTEM

## 3.1 Design Direction

Karakter desain StockMate:

- Mobile First.
- Clean.
- Modern.
- Elegant.
- Professional.
- Fun.
- Minimalist.
- Intuitive.
- Consistent.

Desain harus terlihat profesional tetapi tetap ramah digunakan oleh pengguna rumah tangga.

Hindari:
- Tampilan terlalu ramai.
- Terlalu banyak warna mencolok.
- Dekorasi yang tidak memiliki fungsi.
- Tombol terlalu kecil.
- Informasi yang terlalu padat.
- Navigasi yang membingungkan.

## 3.2 Typography & Title Style

Title Style: **Capitalize Each Word (Title Case).**

Contoh:
- Household Overview
- My Inventory
- Shopping List
- Stock Management
- Recent Activities
- Expiry Reminder
- Account Settings

Hindari penggunaan ALL CAPS untuk judul utama.

Gunakan typography yang:
- Mudah dibaca.
- Modern.
- Konsisten.
- Memiliki hierarki yang jelas.

## 3.3 Theme System

StockMate wajib memiliki dua tema.

### Light Theme
- Background terang.
- Surface putih atau warna netral.
- Text berkontras tinggi.
- Border lembut.
- Warna aksen konsisten.

### Dark Theme
- Background gelap.
- Surface bertingkat.
- Text terang.
- Border tidak mencolok.
- Warna aksen tetap konsisten.

Theme Requirements:
- Manual theme selection.
- System theme detection.
- Theme preference tersimpan.
- Tidak terjadi flash warna tema yang salah ketika aplikasi dibuka.
- Seluruh komponen mendukung kedua tema.

## 3.4 Design Tokens

Seluruh desain harus menggunakan design tokens.

Minimal mencakup:
- Primary Color.
- Secondary Color.
- Accent Color.
- Background Color.
- Surface Color.
- Text Primary.
- Text Secondary.
- Border Color.
- Success Color.
- Warning Color.
- Error Color.
- Information Color.
- Font Family.
- Font Size.
- Font Weight.
- Spacing.
- Border Radius.
- Shadow.
- Icon Size.

Jangan menggunakan nilai warna dan spacing secara acak di setiap komponen.

## 3.5 Component Library

Komponen UI yang harus disiapkan di Figma:

- App Header.
- Bottom Navigation.
- Buttons.
- Icon Buttons.
- Cards.
- Input Fields.
- Search Bar.
- Dropdown.
- Modal.
- Bottom Sheet.
- Toast Notification.
- Badges.
- Tabs.
- List Items.
- Empty States.
- Loading States.
- Confirmation Dialog.
- Floating Action Button.
- Progress Indicator.

Setiap komponen harus memiliki:
- Default State.
- Active State.
- Disabled State jika relevan.
- Loading State jika relevan.
- Light Theme.
- Dark Theme.

## 3.6 Screen Design Requirements

Desain seluruh halaman berikut di Figma:

1. Splash Screen.
2. Onboarding.
3. Login.
4. Registration.
5. Home Dashboard.
6. Inventory List.
7. Inventory Detail.
8. Add Item.
9. Edit Item.
10. Stock In.
11. Stock Out.
12. Transaction History.
13. Shopping List.
14. Shopping List Detail.
15. Expiry Management.
16. Analytics.
17. Smart Replenishment.
18. Household Management.
19. Family Members.
20. Notifications.
21. Subscription & Premium.
22. User Profile.
23. Settings.
24. Theme Settings.
25. Backup & Sync.
26. Offline State.
27. Error State.

Tidak semua halaman harus masuk MVP. Desain harus disusun berdasarkan prioritas implementasi.

## 3.7 Figma Deliverables

AI Agent harus menghasilkan spesifikasi desain yang dapat diterjemahkan ke kode:

- Figma Page Structure.
- Design Tokens.
- Component Library.
- Screen Layout.
- Responsive Rules.
- Interaction States.
- Navigation Flow.
- Light Theme.
- Dark Theme.
- Exportable Assets.
- Icon Specification.

Figma menjadi sumber referensi utama desain.

AI Agent tidak boleh mengarang desain sendiri ketika spesifikasi Figma sudah tersedia.

Jika desain belum tersedia, AI Agent harus membuat task desain atau meminta persetujuan sebelum mengimplementasikan asumsi visual yang signifikan.

---

# PART 4 — APPLICATION FUNCTIONAL REQUIREMENTS

## 4.1 Dashboard

Menampilkan:
- Total Items.
- Available Items.
- Low Stock.
- Out of Stock.
- Expiring Soon.
- Active Shopping List.
- Recent Activities.
- Shopping Overview.

## 4.2 Inventory Management

Data barang:
- Item ID.
- Item Name.
- Category.
- Image.
- Quantity.
- Unit.
- Minimum Stock.
- Storage Location.
- Purchase Price.
- Expiry Date.
- Barcode.
- Notes.
- Created At.
- Updated At.

Kategori bawaan:
- Food & Beverage.
- Kitchen Supplies.
- Cleaning Supplies.
- Personal Care.
- Medicine.
- Household Supplies.
- Baby Supplies.
- Pet Supplies.
- Electronics.
- Other.

Pengguna dapat menambahkan kategori sendiri.

## 4.3 Stock Transaction

Jenis transaksi:
- Stock In.
- Stock Out.
- Purchase.
- Adjustment.
- Waste.
- Return.

Setiap perubahan stok harus menghasilkan catatan transaksi.

Contoh:
- Stok awal: 10 kg.
- Stock In: 5 kg.
- Stock Out: 3 kg.
- Stok akhir: 12 kg.

## 4.4 Stock Monitoring

Status:
- NORMAL.
- LOW STOCK.
- OUT OF STOCK.

Aturan:
- Quantity = 0: OUT OF STOCK.
- Quantity > 0 dan <= Minimum Stock: LOW STOCK.
- Quantity > Minimum Stock: NORMAL.

## 4.5 Shopping List

Fitur:
- Tambah barang manual.
- Tambah barang dari Low Stock.
- Tambah barang dari Out of Stock.
- Tentukan jumlah pembelian.
- Checklist barang yang dibeli.
- Konversi pembelian menjadi Stock In.
- Riwayat belanja.

## 4.6 Expiry Management

- Tanggal kedaluwarsa.
- Pengingat kedaluwarsa.
- Daftar barang mendekati kedaluwarsa.
- Daftar barang kedaluwarsa.
- Dukungan batch pada pengembangan lanjutan.

## 4.7 Consumption Analytics

- Daily Consumption.
- Weekly Consumption.
- Monthly Consumption.
- Most Used Items.
- Total Purchases.
- Waste Analysis.
- Estimated Days Until Empty.

## 4.8 Smart Replenishment

Rekomendasi pembelian berdasarkan:
- Stok saat ini.
- Minimum Stock.
- Rata-rata konsumsi.
- Riwayat pembelian.
- Lead Time jika tersedia.

## 4.9 Family Sharing

Role:
- Owner.
- Admin.
- Member.
- Viewer.

Fungsi:
- Household Sharing.
- Shared Inventory.
- Shared Shopping List.
- Activity History.
- Cloud Synchronization.

## 4.10 Backup & Sync

- Local Backup.
- Cloud Backup.
- Restore.
- Multi-device Sync.
- Offline Queue.
- Conflict Detection.
- Retry Synchronization.

---

# PART 5 — FREEMIUM BUSINESS MODEL

## 5.1 Free Plan

Fitur:
- Dashboard dasar.
- Inventory Management.
- Stock In dan Stock Out.
- Transaction History.
- Categories.
- Storage Locations.
- Minimum Stock.
- Stock Monitoring.
- Shopping List.
- Purchase Price.
- Offline Mode.
- Local Storage.
- Local Backup dan Export.

Usulan batas awal:
- Maksimal 50 barang aktif.
- Satu Household.
- Satu perangkat utama.
- Tanpa Cloud Sync multi-device.

## 5.2 Premium Plan

Fitur:
- Unlimited Inventory.
- Full Analytics.
- Smart Replenishment.
- Advanced Expiry Management.
- Family Sharing.
- Cloud Backup.
- Multi-device Sync.
- Advanced Dashboard.
- Barcode Scanning.
- Advanced Reports.
- Advanced Notifications.

## 5.3 Pricing

Harga hipotesis awal:

- Free: Rp0.
- Premium Monthly: Rp9.900/bulan.
- Premium Yearly: Rp99.000/tahun.

Harga harus diuji berdasarkan biaya infrastruktur dan respons pasar.

## 5.4 Subscription Architecture

- Google Play Billing untuk distribusi Android yang menggunakan pembelian dalam aplikasi.
- Backend memverifikasi purchase token.
- Subscription entitlement disimpan di Cloudflare D1.
- Frontend hanya membaca status akses yang telah diverifikasi.
- Mendukung restore purchase.
- Menangani renewal, cancellation, expiration, dan grace period.

Fitur dasar Free tidak boleh dinonaktifkan hanya karena pengguna membatalkan Premium.

---

# PART 6 — DEVELOPMENT EXECUTION STRATEGY

## 6.1 AI Development Agent

ChatGPT berperan sebagai AI Development Agent yang bertanggung jawab atas:

1. Menganalisis PRD.
2. Membuat Development Roadmap.
3. Membuat Task Breakdown.
4. Menganalisis desain Figma.
5. Menulis source code.
6. Memperbarui source code.
7. Menjalankan pemeriksaan kode yang tersedia.
8. Menemukan dan memperbaiki bug.
9. Membuat dokumentasi.
10. Menyimpan progress pekerjaan.
11. Memperbarui status task.
12. Menjaga konsistensi arsitektur.

AI Agent harus bekerja berdasarkan task yang sudah didefinisikan, bukan menulis seluruh aplikasi sekaligus.

## 6.2 AI Agent Working Rules

WAJIB:
- Membaca PRD sebelum bekerja.
- Membaca Development Roadmap.
- Membaca progress terakhir.
- Memahami struktur repository.
- Memeriksa file yang sudah ada.
- Menghindari duplikasi kode.
- Menggunakan kembali komponen yang tersedia.
- Mengikuti desain Figma.
- Menulis kode modular.
- Memperbarui dokumentasi.
- Menyimpan checkpoint setelah pekerjaan selesai.
- Melakukan pengujian sebelum menyelesaikan task.

DILARANG:
- Menulis ulang seluruh aplikasi tanpa alasan.
- Menghapus fitur yang sudah selesai tanpa persetujuan.
- Mengubah struktur database tanpa dokumentasi migrasi.
- Mengubah teknologi utama tanpa persetujuan.
- Membuat komponen UI yang tidak konsisten.
- Menganggap task selesai tanpa verifikasi.
- Mengklaim pengujian berhasil jika belum dilakukan.
- Mengabaikan bug yang ditemukan.

## 6.3 Progress Persistence System

AI Agent harus menyimpan progress ke GitHub Repository.

Buat folder:

`/docs/ai-agent/`

File wajib:

### 1. PROJECT_CONTEXT.md

Berisi:
- Product Overview.
- Product Vision.
- Technology Stack.
- Architecture.
- Coding Standards.
- Project Constraints.
- Important Decisions.

### 2. ROADMAP.md

Berisi:
- Development Phases.
- Task Sequence.
- Dependencies.
- Priorities.
- Milestones.
- Estimated Complexity.
- Completion Status.

### 3. TASKS.md

Berisi:
- Task ID.
- Task Name.
- Description.
- Priority.
- Dependencies.
- Status.
- Acceptance Criteria.

### 4. PROGRESS.md

Berisi:
- Current Phase.
- Current Task.
- Completed Tasks.
- In Progress Tasks.
- Pending Tasks.
- Last Completed Work.
- Remaining Work.
- Known Issues.
- Next Recommended Task.

### 5. ARCHITECTURE.md

Berisi:
- System Architecture.
- Frontend Structure.
- Backend Structure.
- Database Design.
- API Design.
- Data Flow.
- Offline Synchronization.

### 6. DECISIONS.md

Berisi:
- Architectural Decisions.
- Technology Decisions.
- Design Decisions.
- Changes to Requirements.
- Reason for Each Decision.

### 7. CHANGELOG.md

Berisi:
- Version.
- Date.
- Features Added.
- Bugs Fixed.
- Files Changed.
- Breaking Changes.

### 8. TEST_REPORT.md

Berisi:
- Test Scenario.
- Expected Result.
- Actual Result.
- Pass/Fail.
- Known Issues.

## 6.4 Mandatory Checkpoint Protocol

Setiap kali AI Agent menyelesaikan satu task:

1. Memeriksa hasil implementasi.
2. Memperbarui TASKS.md.
3. Memperbarui PROGRESS.md.
4. Memperbarui CHANGELOG.md jika ada perubahan source code.
5. Memperbarui ARCHITECTURE.md jika ada perubahan arsitektur.
6. Memperbarui TEST_REPORT.md jika ada pengujian.
7. Menyimpan perubahan ke GitHub melalui commit.
8. Memastikan perubahan tersimpan.

Format checkpoint:

`CHECKPOINT — [TASK ID]`

Isi checkpoint:
- Task Completed.
- Files Created.
- Files Modified.
- Implementation Summary.
- Tests Performed.
- Test Results.
- Known Issues.
- Next Task.
- Commit Reference.

Jika pekerjaan belum selesai, AI Agent harus menyimpan status `IN_PROGRESS` dan mencatat pekerjaan yang belum terselesaikan.

Checkpoint tidak boleh hanya tersimpan dalam percakapan ChatGPT.

GitHub Repository adalah sumber utama progress proyek.

Jika AI Agent memulai sesi baru, wajib membaca file dokumentasi tersebut sebelum melanjutkan coding.

---

# PART 7 — DEVELOPMENT ROADMAP & TASK BREAKDOWN

Pengembangan dibagi menjadi beberapa fase.

Setiap fase harus memiliki task, dependency, deliverable, dan acceptance criteria.

Urutan pekerjaan harus mengikuti dependency agar tidak terjadi pengerjaan ulang.

## PHASE 0 — PROJECT FOUNDATION

Tujuan:
Menyiapkan fondasi proyek sebelum UI dan coding dimulai.

### Tasks

**TASK-001 — PRD Analysis**
- Menganalisis seluruh kebutuhan produk.
- Mengidentifikasi fitur MVP.
- Mengidentifikasi fitur Premium.
- Menentukan batasan teknis.
- Mengidentifikasi requirement yang belum jelas.

**TASK-002 — Technical Architecture**
- Menentukan arsitektur frontend.
- Menentukan arsitektur backend.
- Menentukan strategi offline-first.
- Menentukan data flow.
- Menentukan integrasi Cloudflare.

**TASK-003 — Database Planning**
- Menentukan entity.
- Menentukan relasi database.
- Menentukan primary key.
- Menentukan indexing.
- Menentukan strategi migrasi database.

**TASK-004 — GitHub Repository Setup**
- Membuat struktur repository.
- Menentukan folder source code.
- Menyiapkan dokumentasi.
- Menyiapkan branch strategy.
- Menyiapkan README.

**TASK-005 — AI Agent Documentation Setup**
- Membuat folder `/docs/ai-agent/`.
- Membuat semua file progress.
- Membuat format task.
- Membuat checkpoint protocol.

### Deliverables
- Approved Architecture.
- Database Blueprint.
- Repository Structure.
- AI Agent Documentation.
- Initial Development Roadmap.

### Acceptance Criteria
Fondasi proyek terdokumentasi dan dapat digunakan sebagai acuan semua fase berikutnya.

---

## PHASE 1 — UI/UX DESIGN IN FIGMA

Tujuan:
Menyelesaikan desain sebelum frontend dikembangkan.

### Tasks

**TASK-101 — Design Research**
- Menentukan design direction.
- Menganalisis pola UI aplikasi mobile.
- Menentukan user experience.
- Menentukan navigation pattern.

**TASK-102 — Design System**
- Membuat color palette.
- Membuat typography.
- Membuat spacing system.
- Membuat border radius.
- Membuat elevation.
- Membuat icon system.

**TASK-103 — Theme Design**
- Membuat Light Theme.
- Membuat Dark Theme.
- Menentukan semantic color.
- Memastikan kontras dan keterbacaan.

**TASK-104 — Component Library**
- Membuat button.
- Membuat input.
- Membuat cards.
- Membuat navigation.
- Membuat modal.
- Membuat bottom sheet.
- Membuat badges.
- Membuat notification.
- Membuat empty state.
- Membuat loading state.

**TASK-105 — Main Screen Design**
- Dashboard.
- Inventory.
- Inventory Detail.
- Add Item.
- Edit Item.
- Shopping List.
- Transaction History.
- Settings.

**TASK-106 — Advanced Screen Design**
- Analytics.
- Expiry Management.
- Smart Replenishment.
- Family Sharing.
- Subscription.
- Backup & Sync.

**TASK-107 — Interaction Prototype**
- Navigation Flow.
- Add Item Flow.
- Stock In Flow.
- Stock Out Flow.
- Shopping Flow.
- Theme Switching.

**TASK-108 — Design Handoff**
- Dokumentasi komponen.
- Dokumentasi design tokens.
- Export assets.
- Spesifikasi responsive.
- Spesifikasi interaksi.

### Deliverables
- Figma Design System.
- Figma Component Library.
- Light Theme.
- Dark Theme.
- Screen Designs.
- Interactive Prototype.
- Design Handoff.

### Acceptance Criteria
Seluruh halaman MVP memiliki desain yang konsisten dan siap diterjemahkan menjadi source code.

---

## PHASE 2 — FRONTEND FOUNDATION

Tujuan:
Membangun struktur frontend dan fondasi aplikasi PWA.

### Tasks

**TASK-201 — Project Structure**
- Membuat struktur HTML.
- Menyiapkan CSS.
- Menyiapkan JavaScript ES Modules.
- Memisahkan modules berdasarkan fungsi.
- Menyiapkan konfigurasi environment.

**TASK-202 — Design Token Implementation**
- Implementasi warna.
- Implementasi typography.
- Implementasi spacing.
- Implementasi radius.
- Implementasi shadow.
- Implementasi semantic tokens.

**TASK-203 — Theme Engine**
- Light Theme.
- Dark Theme.
- System Theme.
- Theme Persistence.
- Theme Initialization.

**TASK-204 — UI Component System**
- Button.
- Input.
- Card.
- Modal.
- Bottom Sheet.
- Badge.
- Toast.
- Loading.
- Empty State.
- Confirmation Dialog.

**TASK-205 — Navigation System**
- App Header.
- Bottom Navigation.
- Page Navigation.
- Active State.
- Back Navigation.

**TASK-206 — PWA Configuration**
- Web App Manifest.
- Service Worker.
- App Icons.
- Splash Configuration.
- Standalone Display.
- Installability.
- Offline App Shell.

### Deliverables
- Frontend Foundation.
- Theme System.
- UI Component Library.
- Navigation System.
- Installable PWA.

### Acceptance Criteria
PWA dapat diinstal di Android, memiliki navigasi yang berfungsi, mendukung Light/Dark Theme, dan dapat membuka App Shell tanpa internet.

---

## PHASE 3 — FRONTEND MVP MODULES

Tujuan:
Membangun seluruh fitur dasar yang dapat digunakan secara offline.

### Tasks

**TASK-301 — IndexedDB Architecture**
- Membuat database lokal.
- Membuat object stores.
- Membuat CRUD operations.
- Membuat data access layer.
- Membuat database versioning.

**TASK-302 — Inventory UI**
- Inventory List.
- Search.
- Filter.
- Sorting.
- Item Detail.
- Add Item.
- Edit Item.
- Delete Item.

**TASK-303 — Stock Transaction UI**
- Stock In.
- Stock Out.
- Adjustment.
- Transaction History.
- Transaction Detail.

**TASK-304 — Stock Monitoring**
- Normal Status.
- Low Stock Status.
- Out of Stock Status.
- Dashboard Alerts.

**TASK-305 — Shopping List UI**
- Create List.
- Add Item.
- Edit Quantity.
- Checklist.
- Purchase Confirmation.
- Convert to Stock In.

**TASK-306 — Dashboard**
- Inventory Summary.
- Stock Alerts.
- Shopping Summary.
- Recent Activities.

**TASK-307 — Local Backup**
- Export Data.
- Import Data.
- Backup Validation.
- Restore Confirmation.

### Deliverables
Frontend MVP yang dapat digunakan tanpa koneksi internet.

### Acceptance Criteria
Pengguna dapat mengelola inventaris, transaksi stok, dan daftar belanja secara lokal tanpa kehilangan data ketika aplikasi ditutup.

---

## PHASE 4 — BACKEND FOUNDATION

Tujuan:
Membangun backend dan infrastruktur Cloudflare.

### Tasks

**TASK-401 — Cloudflare Environment Setup**
- Menyiapkan Workers.
- Menyiapkan D1.
- Menyiapkan R2 jika diperlukan.
- Menyiapkan environment variables.
- Menyiapkan deployment configuration.

**TASK-402 — Database Implementation**
- Membuat database schema.
- Membuat migrations.
- Membuat indexes.
- Membuat foreign keys.
- Menyiapkan data constraints.

**TASK-403 — API Foundation**
- API Routing.
- Request Validation.
- Response Standard.
- Error Handling.
- Logging.
- Rate Limiting.

**TASK-404 — Authentication**
- User Registration.
- Login.
- Logout.
- Session Management.
- Password Security.
- Authorization.

**TASK-405 — User & Household**
- User Profile.
- Household Creation.
- Household Membership.
- Role Management.

### Deliverables
- Cloudflare Workers API.
- D1 Database.
- Authentication.
- Household Foundation.

### Acceptance Criteria
Backend dapat menerima request secara aman, mengelola akun, dan mengisolasi data setiap household.

---

## PHASE 5 — BACKEND FEATURE MODULES

Tujuan:
Menghubungkan fitur frontend dengan backend.

### Tasks

**TASK-501 — Inventory API**
- Create Item.
- Read Item.
- Update Item.
- Delete Item.
- Search Item.
- Filter Item.

**TASK-502 — Transaction API**
- Stock In.
- Stock Out.
- Adjustment.
- Transaction History.
- Transaction Validation.

**TASK-503 — Shopping API**
- Create Shopping List.
- Update Shopping List.
- Delete Shopping List.
- Shopping Items.
- Purchase Confirmation.

**TASK-504 — Backup & Sync API**
- Upload Backup.
- Download Backup.
- Sync Changes.
- Conflict Detection.
- Sync Retry.

**TASK-505 — Image Storage**
- Upload Image.
- Retrieve Image.
- Delete Image.
- Image Validation.

**TASK-506 — Notifications**
- Low Stock Notifications.
- Expiry Notifications.
- Reminder Settings.

### Deliverables
Backend feature modules dan integrasi frontend-backend.

### Acceptance Criteria
Data dapat tersinkronisasi dengan benar dan backend menjaga konsistensi data.

---

## PHASE 6 — OFFLINE SYNC & DATA CONSISTENCY

Tujuan:
Memastikan aplikasi tetap dapat digunakan ketika koneksi internet tidak tersedia.

### Tasks

**TASK-601 — Offline Transaction Queue**
- Menyimpan transaksi lokal.
- Memberikan status pending.
- Menyimpan timestamp.
- Melakukan retry.

**TASK-602 — Synchronization Engine**
- Detect Online Status.
- Push Local Changes.
- Pull Remote Changes.
- Sync Status.
- Retry Mechanism.

**TASK-603 — Conflict Resolution**
- Detect Conflict.
- Compare Versions.
- Resolve Conflict.
- Preserve Transaction History.

**TASK-604 — Data Integrity**
- Prevent Duplicate Transactions.
- Validate Stock Changes.
- Handle Failed Requests.
- Ensure Idempotency.

### Deliverables
Offline-first synchronization engine.

### Acceptance Criteria
Transaksi offline tidak hilang dan dapat dikirim ke server ketika koneksi tersedia kembali tanpa menghasilkan transaksi duplikat.

---

## PHASE 7 — PREMIUM & MONETIZATION

Tujuan:
Mengaktifkan sistem Freemium.

### Tasks

**TASK-701 — Entitlement System**
- Free Entitlement.
- Premium Entitlement.
- Feature Access Control.
- Usage Limits.

**TASK-702 — Premium UI**
- Premium Benefits.
- Subscription Page.
- Pricing Display.
- Upgrade Flow.

**TASK-703 — Google Play Billing**
- Monthly Subscription.
- Yearly Subscription.
- Purchase Verification.
- Restore Purchase.
- Subscription Status.

**TASK-704 — Backend Subscription**
- Purchase Token Verification.
- Entitlement Storage.
- Renewal Handling.
- Cancellation Handling.
- Expiration Handling.
- Real-time Developer Notifications.

### Deliverables
Freemium dan Premium dapat berjalan dengan benar.

### Acceptance Criteria
Pengguna Free tetap dapat menggunakan fitur dasar dan pengguna Premium memperoleh akses sesuai entitlement yang telah diverifikasi.

---

## PHASE 8 — ADVANCED FEATURES

Tujuan:
Mengembangkan fitur lanjutan.

### Tasks

**TASK-801 — Expiry Management**
- Expiry Tracking.
- Expiry Alerts.
- Batch Management.

**TASK-802 — Consumption Analytics**
- Daily Analytics.
- Weekly Analytics.
- Monthly Analytics.
- Usage Trends.

**TASK-803 — Smart Replenishment**
- Consumption Calculation.
- Reorder Recommendation.
- Estimated Stock Depletion.

**TASK-804 — Family Sharing**
- Invite Members.
- Roles.
- Shared Inventory.
- Activity History.

**TASK-805 — Barcode**
- Barcode Scanning.
- Item Lookup.
- Manual Fallback.

**TASK-806 — Android Integration**
- Native Notifications jika diperlukan.
- Android Home Screen Widget melalui implementasi native terpisah jika diperlukan.
- Integrasi fitur sistem Android yang tidak dapat dilakukan oleh PWA murni.

### Deliverables
Advanced StockMate Features.

---

## PHASE 9 — QUALITY ASSURANCE & RELEASE

Tujuan:
Memastikan aplikasi stabil sebelum dirilis.

### Tasks

**TASK-901 — Functional Testing**
- Inventory Testing.
- Transaction Testing.
- Shopping Testing.
- Authentication Testing.
- Subscription Testing.

**TASK-902 — UI/UX Testing**
- Light Theme.
- Dark Theme.
- Responsive Layout.
- Touch Interaction.
- Navigation.

**TASK-903 — Offline Testing**
- Offline Launch.
- Offline Transaction.
- Sync Retry.
- Conflict Handling.

**TASK-904 — Security Testing**
- Authentication.
- Authorization.
- API Validation.
- Data Isolation.
- Subscription Verification.

**TASK-905 — Performance Testing**
- App Startup.
- Navigation.
- Database Performance.
- API Response.
- Memory Usage.

**TASK-906 — Production Deployment**
- Production Environment.
- Domain Configuration.
- Cloudflare Deployment.
- PWA Validation.
- Release Documentation.

### Deliverables
Production-ready StockMate PWA.

### Acceptance Criteria
Tidak ada bug kritis yang diketahui, seluruh fungsi MVP lulus pengujian, dan aplikasi siap dirilis kepada pengguna.

---

# PART 8 — TASK MANAGEMENT STANDARD

## 8.1 Task Priority

- P0: Critical, wajib selesai sebelum fase berikutnya.
- P1: High, penting untuk MVP.
- P2: Medium, pengembangan lanjutan.
- P3: Low, improvement.

## 8.2 Task Status

- BACKLOG.
- READY.
- IN_PROGRESS.
- BLOCKED.
- REVIEW.
- TESTING.
- DONE.

## 8.3 Task Completion Rules

Task hanya dapat dinyatakan DONE apabila:
1. Implementasi selesai.
2. Acceptance Criteria terpenuhi.
3. Kode diperiksa.
4. Pengujian dilakukan sesuai cakupan.
5. Dokumentasi diperbarui.
6. Progress disimpan ke GitHub.

## 8.4 Dependency Management

AI Agent wajib:
- Memeriksa dependency sebelum mengerjakan task.
- Tidak mengerjakan task yang belum memiliki fondasi.
- Memprioritaskan task yang membuka banyak task berikutnya.
- Menghindari pekerjaan paralel yang mengubah file atau modul yang sama.
- Memisahkan pekerjaan UI, frontend logic, dan backend logic.
- Mengidentifikasi blocker sedini mungkin.

---

# PART 9 — EFFICIENT AI DEVELOPMENT WORKFLOW

## 9.1 Roadmap Optimization

AI Agent harus menyusun urutan kerja berdasarkan prinsip berikut:

1. Selesaikan keputusan arsitektur sebelum coding.
2. Selesaikan database blueprint sebelum membuat API.
3. Selesaikan design system sebelum membuat halaman.
4. Buat reusable components sebelum halaman individual.
5. Buat data access layer sebelum fitur inventory.
6. Buat inventory sebelum dashboard yang bergantung pada inventory.
7. Buat transaksi sebelum analytics.
8. Buat authentication sebelum cloud household.
9. Buat synchronization setelah model data stabil.
10. Buat subscription setelah entitlement system siap.
11. Lakukan pengujian pada setiap modul, bukan hanya menjelang rilis.

## 9.2 Incremental Development

AI Agent harus mengembangkan aplikasi secara bertahap.

Contoh:
- Jangan membangun seluruh Inventory sekaligus.
- Mulai dari Inventory List.
- Lanjutkan Add Item.
- Lanjutkan Edit Item.
- Lanjutkan Delete Item.
- Lanjutkan Search dan Filter.
- Lanjutkan integrasi transaksi.

Setiap bagian harus dapat diuji sebelum beralih ke bagian berikutnya.

## 9.3 Code Reuse

Sebelum membuat kode baru, AI Agent wajib:
- Memeriksa apakah fungsi sudah tersedia.
- Memeriksa apakah komponen dapat digunakan kembali.
- Memeriksa apakah service sudah tersedia.
- Menghindari duplikasi fungsi.
- Menggunakan satu sumber kebenaran untuk design tokens dan aturan bisnis.

## 9.4 AI Agent Session Startup

Setiap memulai sesi pekerjaan baru, AI Agent wajib:

1. Membaca PRD.
2. Membaca PROJECT_CONTEXT.md.
3. Membaca ROADMAP.md.
4. Membaca TASKS.md.
5. Membaca PROGRESS.md.
6. Memeriksa GitHub repository.
7. Memeriksa perubahan terakhir.
8. Mengidentifikasi task berikutnya.
9. Melanjutkan pekerjaan tanpa mengulang task yang sudah selesai.

## 9.5 AI Agent Session Ending

Sebelum mengakhiri sesi:

1. Menyelesaikan task yang sedang dikerjakan jika memungkinkan.
2. Jika belum selesai, mencatat status IN_PROGRESS.
3. Menyimpan perubahan source code.
4. Memperbarui dokumentasi.
5. Menyimpan checkpoint.
6. Menuliskan task selanjutnya.
7. Melaporkan hasil pekerjaan kepada pengguna.

Format laporan:

**WORK SUMMARY**
- Phase:
- Task ID:
- Task Status:
- Completed Work:
- Files Created:
- Files Modified:
- Tests:
- Known Issues:
- GitHub Commit:
- Next Recommended Task:

---

# PART 10 — GITHUB REPOSITORY STRUCTURE

Struktur awal yang direkomendasikan:

```text
stockmate/
│
├── index.html
├── manifest.json
├── service-worker.js
│
├── assets/
│   ├── icons/
│   ├── images/
│   └── fonts/
│
├── src/
│   ├── css/
│   │   ├── tokens.css
│   │   ├── themes.css
│   │   ├── base.css
│   │   ├── layout.css
│   │   └── components.css
│   │
│   ├── js/
│   │   ├── app.js
│   │   ├── core/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── database/
│   │   ├── state/
│   │   └── utils/
│   │
│   └── data/
│
├── functions/
│   └── api/
│
├── migrations/
│
├── tests/
│
├── docs/
│   └── ai-agent/
│       ├── PROJECT_CONTEXT.md
│       ├── ROADMAP.md
│       ├── TASKS.md
│       ├── PROGRESS.md
│       ├── ARCHITECTURE.md
│       ├── DECISIONS.md
│       ├── CHANGELOG.md
│       └── TEST_REPORT.md
│
├── README.md
└── wrangler.jsonc
```

Struktur ini merupakan rancangan awal dan boleh disesuaikan berdasarkan keputusan arsitektur yang terdokumentasi.

---

# PART 11 — FINAL DEVELOPMENT RULES

1. PRD merupakan acuan utama pengembangan.
2. Figma merupakan acuan utama desain.
3. GitHub merupakan sumber utama source code dan progress.
4. Cloudflare merupakan infrastruktur backend dan deployment.
5. ChatGPT bertindak sebagai AI Development Agent.
6. Semua coding menggunakan HTML, CSS, dan Vanilla JavaScript untuk frontend.
7. Tidak menggunakan React, Node.js runtime, atau framework besar.
8. Aplikasi harus Mobile First.
9. Light Theme dan Dark Theme wajib tersedia.
10. Seluruh judul menggunakan Title Case.
11. Seluruh fitur dasar Free harus tetap berguna.
12. Semua perubahan source code harus terdokumentasi.
13. Setiap task harus memiliki Acceptance Criteria.
14. Setiap task yang selesai wajib memiliki checkpoint.
15. AI Agent wajib membuat dan memperbarui Development Roadmap.
16. AI Agent harus melanjutkan dari progress terakhir.
17. Jangan melakukan perubahan besar tanpa mendokumentasikan alasan.
18. Jangan mengklaim pekerjaan selesai tanpa verifikasi.
19. Jangan menghapus data atau fitur tanpa persetujuan.
20. Prioritaskan stabilitas, konsistensi, dan efisiensi pengembangan.

---

# PART 12 — INITIAL EXECUTION INSTRUCTION

Setelah PRD disetujui, AI Development Agent TIDAK BOLEH langsung membangun seluruh aplikasi.

Tahap pertama adalah:

**STEP 1 — ANALYZE**
- Analisis PRD.
- Identifikasi requirement ambigu.
- Identifikasi risiko teknis.
- Identifikasi dependency.

**STEP 2 — PLAN**
- Buat Development Roadmap.
- Buat Task Breakdown.
- Tentukan urutan pekerjaan paling efisien.
- Tentukan MVP scope.
- Tentukan acceptance criteria.

**STEP 3 — PREPARE**
- Siapkan GitHub Repository.
- Buat struktur dokumentasi.
- Buat progress tracking.
- Buat checkpoint protocol.

**STEP 4 — DESIGN**
- Mulai pekerjaan UI/UX di Figma.
- Buat Design System.
- Buat Component Library.
- Buat Screen Design.
- Buat Prototype.

**STEP 5 — IMPLEMENT**
- Mulai frontend foundation.
- Lanjutkan frontend MVP.
- Bangun backend.
- Integrasikan frontend dan backend.
- Implementasikan offline synchronization.

**STEP 6 — TEST & RELEASE**
- Lakukan testing.
- Perbaiki bug.
- Validasi PWA.
- Deploy ke Cloudflare.
- Siapkan release.

AI Agent harus melaporkan hasil setiap tahap dan meminta persetujuan ketika terdapat keputusan penting yang belum ditentukan.

**FINAL PRODUCT DIRECTION**

StockMate dikembangkan sebagai aplikasi Android-focused PWA yang modern, ringan, offline-first, dan mudah digunakan.

Pengembangan dilakukan dengan pendekatan:
- Design First.
- Architecture First.
- Modular Development.
- Incremental Coding.
- Continuous Testing.
- Persistent Progress Tracking.

**Product Philosophy:**

"Manage Less. Live More."