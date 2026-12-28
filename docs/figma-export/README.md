# Figma Export Catalog — StockMate

Folder ini berisi **62 file SVG** hasil ekspor desain Figma untuk referensi implementasi UI/UX StockMate (**PRD Part 3 & §3.6–3.7**). File-file di sini adalah **referensi desain**, bukan aset runtime aplikasi (aset runtime nantinya disimpan di `/assets/`).

## Struktur Folder

```text
docs/figma-export/
├── README.md
├── foundations/          # 5 SVG — Design system & handoff
└── screens/
    ├── light/            # 29 SVG — Layar Light Mode (27 wajib + 2 varian state)
    └── dark/             # 28 SVG — Layar Dark Mode (27 wajib + 1 varian state)
```

## 1. Foundations / Design System (5 File)

| File | Peran dalam PRD |
| :--- | :--- |
| `foundations/StockMate Color Tokens.svg` | Color tokens (Light/Dark, semantic colors — PRD §3.4) |
| `foundations/StockMate Typography.svg` | Tipografi & hierarki Title Case (PRD §3.2 & §3.4) |
| `foundations/StockMate Layout Scale.svg` | Spacing, grid, radius, layout scale (PRD §3.4) |
| `foundations/StockMate Component Library.svg` | Pustaka komponen & states (PRD §3.5) |
| `foundations/StockMate Handoff.svg` | Spesifikasi design handoff (PRD §3.7) |

## 2. Pemetaan ke 27 Layar Wajib (PRD §3.6)

| # | Layar (PRD §3.6) | Light Mode (`screens/light/`) | Dark Mode (`screens/dark/`) |
| :-: | :--- | :--- | :--- |
| 1 | Splash Screen | `Splash Screen.svg` | `Dark · Splash Screen.svg` |
| 2 | Onboarding | `Onboarding.svg` | `Dark · Onboarding.svg` |
| 3 | Login | `Login.svg` | `Dark · Login.svg` |
| 4 | Registration | `Registration.svg` | `Dark · Registration.svg` |
| 5 | Home Dashboard | `Home Dashboard.svg` | `Dark · Home Dashboard.svg` |
| 6 | Inventory List | `Inventory List.svg` | `Dark · Inventory List.svg` |
| 7 | Inventory Detail | `Inventory Detail.svg` | `Dark · Inventory Detail.svg` |
| 8 | Add Item | `Add Item.svg` | `Dark · Add Item.svg` |
| 9 | Edit Item | `Edit Item.svg` | `Dark · Edit Item.svg` |
| 10 | Stock In | `Stock In.svg` | `Dark · Stock In.svg` |
| 11 | Stock Out | `Stock Out.svg` | `Dark · Stock Out.svg` |
| 12 | Transaction History | `Transaction History.svg` | `Dark · Transaction History.svg` |
| 13 | Shopping List | `Shopping List.svg` | `Dark · Shopping List.svg` |
| 14 | Shopping List Detail | `Shopping List Detail.svg` | `Dark · Shopping List Detail.svg` |
| 15 | Expiry Management | `Expiry Management.svg` | `Dark · Expiry Management.svg` |
| 16 | Analytics | `Analytics.svg` | `Dark · Analytics.svg` |
| 17 | Smart Replenishment | `Smart Replenishment.svg` | `Dark · Smart Replenishment.svg` |
| 18 | Household Management | `Household Management.svg` | `Dark · Household Management.svg` |
| 19 | Family Members | `Family Members.svg` | `Dark · Family Members.svg` |
| 20 | Notifications | `Notifications.svg` | `Dark · Notifications.svg` |
| 21 | Subscription & Premium | `Subscription & Premium.svg` | `Dark · Subscription & Premium.svg` |
| 22 | User Profile | `User Profile.svg` | `Dark · User Profile.svg` |
| 23 | Settings | `Settings.svg` | `Dark · Settings.svg` |
| 24 | Theme Settings | `Theme Settings.svg` | `Dark · Theme Settings.svg` |
| 25 | Backup & Sync | `Backup & Sync.svg` | `Dark · Backup & Sync.svg` |
| 26 | Offline State | `Offline State.svg` | `Dark · Offline State.svg` |
| 27 | Error State | `Error State.svg` | `Dark · Error State.svg` |

## 3. Varian State Tambahan (3 File)

| File | Tema | Catatan |
| :--- | :--- | :--- |
| `screens/light/Shopping List Detail · Item Checked.svg` | Light | State item tercentang |
| `screens/dark/Dark · Shopping List Detail · Item Checked.svg` | Dark | State item tercentang |
| `screens/light/Theme Settings · Light Selected.svg` | Light | Belum ada padanan state Dark Selected |
