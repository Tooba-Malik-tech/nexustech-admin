# ⚡ NexusTech Admin Dashboard

A full-featured React admin panel for the NexusTech tech store.

## 🚀 Quick Start

```bash
cd nexustech-admin
npm install
npm run dev
```
Open **http://localhost:5174/**

## 📁 File Structure

```
nexustech-admin/
├── index.html
├── vite.config.js
├── package.json
└── src/
    ├── App.jsx                    # Root — page routing & layout
    ├── main.jsx                   # React entry point
    ├── styles/global.css          # CSS variables, animations, resets
    ├── data/mockData.js           # Products, orders, customers, charts data
    ├── hooks/index.js             # useLocalStorage, useCountUp, useSort, usePagination, useDebounce
    ├── utils/index.js             # fmt helpers, STATUS_CONFIG, TIER_CONFIG
    ├── components/
    │   ├── Sidebar.jsx            # Collapsible nav sidebar
    │   └── Header.jsx             # Top bar with search, notifications, profile
    └── pages/
        ├── Dashboard.jsx          # KPI cards, revenue chart, donut, weekly orders, activity log
        ├── Analytics.jsx          # Line chart, traffic sources, KPI table
        ├── Orders.jsx             # Full orders table — search, filter, sort, paginate, status update
        ├── Products.jsx           # Product CRUD — add, edit, delete with modal
        ├── Customers.jsx          # Customer table — sort, filter by tier, paginate
        ├── Inventory.jsx          # Stock management with live +/- controls
        └── Settings.jsx           # Profile, notifications toggles, store config
```

## ✨ Features

### Dashboard
- 6 animated KPI stat cards with change indicators
- Revenue bar chart with target vs actual (hover tooltips)
- Category donut chart (interactive hover)
- Weekly orders bar chart
- Recent orders quick view
- Activity timeline log

### Analytics
- SVG line chart with hover data points
- Traffic sources with progress bars & conversion rates
- Performance metrics table

### Orders
- 48 mock orders with full data
- Search across all fields
- Status filter tabs
- Sortable columns (click headers)
- Inline status update (dropdown)
- Multi-row checkbox selection
- Pagination with page numbers
- Action buttons per row

### Products
- Full CRUD — Add / Edit / Delete
- Add/Edit modal with emoji picker, all fields
- Delete confirmation dialog
- Filter by category
- Revenue progress bar per product
- Live stock color indicators

### Customers
- Customer table with tier badges (VIP/Gold/Standard)
- Search and tier filter
- Sortable columns
- Pagination

### Inventory
- Live stock level bars
- Color-coded stock status
- Real-time +1/-1/+50/-10 stock adjustments
- Inventory value calculation

### Settings
- Toggle switches for notifications (persisted to localStorage)
- Profile form (persisted to localStorage)
- Store config fields
- Danger zone section

## 🛠 Tech Stack
- React 18 + Vite 5
- CSS variables for theming
- Zero external UI libraries
- localStorage for persistence
