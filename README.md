# Omega Line — Transport Cost System

A structured, production-ready web application for managing transport logistics, automated route pricing, trip records, SAP PR monthly billing sheets, and master data for **Omega Line Ltd.**

Developed by **Rashmi Peiris**.

## Key Features

- **Dashboard Overview**: Live KPI metrics (total logged trips, monthly spend, active vendors/drivers, registered routes) and recent trip submissions.
- **Add New Trip Entry**:
  - Automatic vendor lookup populating driver name and vehicle number.
  - SAP accounting classification (Material Code, G/L Account, Cost Center, Plant Category).
  - Bidirectional route cost lookup from Omega and dynamic extra stops (`මග තියෙන ගමන්`) calculation.
- **SAP PR Summary & Monthly Billing Sheet**:
  - Filter trips by vendor/driver and billing month.
  - Category-level breakdown (`SUB`, `SIRIO`, `ALPHA`, `BENJI`, `VAVUNIYA`, `OMEGA`).
  - Printable A4 landscape Monthly Summary Report with editable PR/PO/GR references and remarks.
  - One-click CSV (Excel) export.
- **Master Data Management**:
  - Full Add, Search, and Delete support for Drivers, Locations & Route Prices, Material Codes, G/L Accounts, Cost Centers, and Categories.
  - Persistent `localStorage` storage with optional "Restore Defaults" reset.

## Project Structure

```text
omega-line-transport-cost-system/
├── index.html                        # HTML entry point & fonts
├── package.json                      # Dependencies & npm scripts
├── tsconfig.json                     # TypeScript configuration
├── vite.config.ts                    # Vite build configuration
├── LICENSE                           # MIT License
├── README.md                         # Project documentation
└── src/
    ├── main.tsx                      # React application bootstrap
    ├── App.tsx                       # Top-level layout & navigation state
    ├── index.css                     # Tailwind CSS theme & print styles
    ├── types/
    │   └── transport.ts              # Shared TypeScript interfaces
    ├── data/
    │   └── defaultMasterData.ts      # Default drivers, 95 locations, route rates & SAP codes
    ├── utils/
    │   ├── storage.ts                # Persistent localStorage helpers
    │   └── csvExport.ts              # Monthly report CSV export utility
    ├── hooks/
    │   └── useTransportStore.ts      # Centralized state & CRUD operations
    └── components/
        ├── common/
        │   ├── ConfirmDialog.tsx     # Accessible deletion confirmation dialog
        │   ├── SearchableSelect.tsx  # Type-to-search combobox for trip dropdowns
        │   └── ToastContainer.tsx    # Notification toasts
        ├── layout/
        │   ├── Sidebar.tsx           # Primary navigation sidebar
        │   └── Header.tsx            # Contextual top header bar
        ├── dashboard/
        │   └── DashboardView.tsx     # KPI cards & recent submissions table
        ├── trips/
        │   └── NewTripView.tsx       # Trip entry & extra-stop cost calculator
        ├── summary/
        │   └── SummaryView.tsx       # Driver monthly summary, CSV export & print report
        └── master/
            └── MasterDataView.tsx    # Master data tables with add, filter & delete
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Open `http://localhost:3000` in your browser.

### Production Build

```bash
# Type-check
npm run lint

# Create production bundle in /dist
npm run build

# Preview production bundle locally
npm run preview
```

## Deploying to GitHub & Hosting

```bash
git init
git add .
git commit -m "Initial commit: Omega Line Transport Cost System"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo-name>.git
git push -u origin main
```

The built `dist/` folder can be deployed directly to **Vercel**, **Netlify**, **Cloudflare Pages**, or **GitHub Pages**.

## License

MIT License — see [LICENSE](./LICENSE) for details.
