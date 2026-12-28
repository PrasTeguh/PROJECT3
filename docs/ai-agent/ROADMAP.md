# Development Roadmap — StockMate

Mengacu pada **PRD Part 7** (`docs/PRD MyStockMate.md`). Setiap fase harus menyelesaikan dependensi sebelumnya sebelum implementasi dimulai.

| Fase | Nama Fase | Prioritas | Kompleksitas | Dependensi | Status |
| :--- | :--- | :-: | :-: | :--- | :--- |
| **Phase 0** | Project Foundation | P0 | Sedang | — | `IN_PROGRESS` |
| **Phase 1** | UI/UX Design in Figma | P0 | Tinggi | Phase 0 (sebagian paralel) | `REVIEW` *(62 SVG tersedia)* |
| **Phase 2** | Frontend Foundation | P0 | Sedang | Phase 0, Phase 1 | `BACKLOG` |
| **Phase 3** | Frontend MVP Modules (Offline) | P1 | Tinggi | Phase 2 | `BACKLOG` |
| **Phase 4** | Backend Foundation (Cloudflare) | P1 | Tinggi | Phase 0 (`TASK-002`, `TASK-003`) | `BACKLOG` |
| **Phase 5** | Backend Feature Modules | P1 | Tinggi | Phase 4 | `BACKLOG` |
| **Phase 6** | Offline Sync & Data Consistency | P1 | Tinggi | Phase 3, Phase 5 | `BACKLOG` |
| **Phase 7** | Premium & Monetization | P2 | Tinggi | Phase 4, Phase 5 | `BACKLOG` |
| **Phase 8** | Advanced Features | P2 | Tinggi | Phase 3–6 | `BACKLOG` |
| **Phase 9** | Quality Assurance & Release | P0 | Sedang | Phase 3–8 sesuai target rilis | `BACKLOG` |

## Urutan Task & Milestones

### Phase 0 — Project Foundation
- `TASK-001` PRD Analysis → `DONE` (draft baseline tersedia di `docs/PRD_ANALYSIS.md`, pertanyaan terbuka menunggu konfirmasi)
- `TASK-002` Technical Architecture → `READY` (kerangka awal tersedia di `ARCHITECTURE.md`)
- `TASK-003` Database Planning → `BACKLOG`
- `TASK-004` GitHub Repository Setup → `DONE`
- `TASK-005` AI Agent Documentation Setup → `DONE`

**Milestone M0:** Fondasi repositori, dokumentasi PRD/AI-Agent, arsitektur, dan blueprint database disetujui.

### Phase 1 — UI/UX Design in Figma
- `TASK-101` s.d. `TASK-108` (Research, Design System, Themes, Component Library, Main Screens, Advanced Screens, Interaction Prototype, Design Handoff).
- **Catatan Aset:** 62 file ekspor SVG sudah tersedia di `docs/figma-export/` (5 foundations + 29 light + 28 dark; 27/27 layar PRD §3.6 lengkap).

**Milestone M1:** Design handoff & ikon PWA siap dipakai untuk implementasi Phase 2.

### Phase 2 — Frontend Foundation
- `TASK-201` Project Structure → `TASK-202` Design Tokens → `TASK-203` Theme Engine → `TASK-204` UI Components → `TASK-205` Navigation System → `TASK-206` PWA Configuration.

**Milestone M2:** Installable PWA dengan App Shell offline, navigasi, komponen dasar, dan Light/Dark Theme.

### Phase 3 — Frontend MVP Modules
- `TASK-301` IndexedDB Architecture → `TASK-302` Inventory UI → `TASK-303` Stock Transaction UI → `TASK-304` Stock Monitoring → `TASK-305` Shopping List UI → `TASK-306` Dashboard → `TASK-307` Local Backup.

**Milestone M3:** MVP offline penuh dapat dipakai tanpa internet.

### Phase 4–9
- **Phase 4 (`TASK-401`–`TASK-405`):** Cloudflare Env, D1 Schema & Migrations, API Foundation, Auth, User & Household.
- **Phase 5 (`TASK-501`–`TASK-506`):** Inventory, Transaction, Shopping, Backup & Sync, Image Storage (R2), Notifications API.
- **Phase 6 (`TASK-601`–`TASK-604`):** Offline Queue, Sync Engine, Conflict Resolution, Data Integrity & Idempotency.
- **Phase 7 (`TASK-701`–`TASK-704`):** Entitlement System, Premium UI, Google Play Billing, Backend Subscription.
- **Phase 8 (`TASK-801`–`TASK-806`):** Expiry Management, Analytics, Smart Replenishment, Family Sharing, Barcode, Android Integration.
- **Phase 9 (`TASK-901`–`TASK-906`):** Functional, UI/UX, Offline, Security, Performance Testing & Production Deployment.
