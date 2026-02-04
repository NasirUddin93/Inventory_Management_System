# 🎨 UI DESIGN PLAN - Inventory Management System

**Version**: 1.0  
**Date**: 2026-02-02  
**Status**: Design Phase  

---

## 📋 TABLE OF CONTENTS

1. [Technology Stack](#technology-stack)
2. [Design Principles](#design-principles)
3. [Application Structure](#application-structure)
4. [Page Layouts & Screens](#page-layouts--screens)
5. [Component Library](#component-library)
6. [User Workflows](#user-workflows)
7. [Responsive Design](#responsive-design)
8. [Internationalization](#internationalization)
9. [Implementation Roadmap](#implementation-roadmap)

---

## 🛠 TECHNOLOGY STACK

### Frontend Framework
```
React 18+ with TypeScript
├── State Management: Redux Toolkit / Zustand
├── Routing: React Router v6
├── HTTP Client: Axios with interceptors
├── Forms: React Hook Form + Yup validation
└── UI Framework: Material-UI (MUI) v5
```

### Build & Dev Tools
```
├── Vite (already configured)
├── TypeScript 5+
├── ESLint + Prettier
├── Vitest (unit tests)
└── Cypress (e2e tests)
```

### UI/UX Libraries
```
├── Chart.js / Recharts (analytics)
├── date-fns / dayjs (date handling)
├── react-table (data grids)
├── react-select (dropdowns)
└── react-toastify (notifications)
```

---

## 🎯 DESIGN PRINCIPLES

### 1. **Clarity & Simplicity**
- Clean, uncluttered interfaces
- Clear visual hierarchy
- Obvious call-to-action buttons
- Consistent spacing (8px grid system)

### 2. **Efficiency First**
- Keyboard shortcuts for power users
- Batch operations support
- Quick filters and search
- Minimal clicks to complete tasks

### 3. **Data-Driven**
- Real-time stock visibility
- Contextual alerts (low stock, expired batches)
- Visual indicators (status badges, progress bars)
- Dashboard KPIs front and center
 - Reserved stock indicator (lock icon + tooltip)

### 4. **Multi-Language Support**
- English and Bangla (বাংলা)
- RTL support consideration
- Number formatting (Bangladesh: 1,00,000.00)
- Date formatting (DD-MM-YYYY preference)

### 5. **Role-Based UI**
- Show/hide features by permission
- Different dashboards per role
- Contextual actions based on user access
 - Hide unauthorized actions (no disabled buttons)

---

## 🏗 APPLICATION STRUCTURE

### Layout Hierarchy

```
App Shell
├── Top Navigation Bar
│   ├── Logo
│   ├── Company Selector (multi-tenant)
│   ├── Search (global)
│   ├── Notifications Bell
│   ├── User Menu (profile, settings, logout)
│   └── Language Toggle (EN/BN)
│
├── Side Navigation (collapsible)
│   ├── Dashboard
│   ├── Purchase Management
│   │   ├── Purchase Orders
│   │   ├── Goods Receive Notes
│   │   └── Supplier Invoices
│   ├── Sales Management
│   │   ├── Sales Orders
│   │   ├── Delivery Notes
│   │   └── Sales Invoices
│   ├── Inventory
│   │   ├── Stock Balance
│   │   ├── Stock Transfers
│   │   ├── Stock Adjustments
│   │   └── Low Stock Alerts
│   ├── Masters
│   │   ├── Items
│   │   ├── Warehouses
│   │   ├── Suppliers
│   │   ├── Customers
│   │   └── Categories
│   ├── Reports
│   │   ├── Stock Reports
│   │   ├── Purchase Analytics
│   │   ├── Sales Analytics
│   │   └── VAT Reports
│   └── Settings
│       ├── Company Profile
│       ├── Users & Roles
│       └── System Config
│
└── Main Content Area
    ├── Breadcrumbs
    ├── Page Title + Actions
    └── Content (tables, forms, charts)
```

---

## 📄 PAGE LAYOUTS & SCREENS

### 1. **DASHBOARD** (Landing Page)

#### Layout
```
┌─────────────────────────────────────────────────┐
│ Dashboard > Overview                      [EN]  │
├─────────────────────────────────────────────────┤
│  KPI Cards (4 across)                           │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐          │
│  │Total │ │Pending│ │Low   │ │Stock │          │
│  │Items │ │Orders │ │Stock │ │Value │          │
│  │ 245  │ │  12  │ │  8   │ │2.5M৳ │          │
│  └──────┘ └──────┘ └──────┘ └──────┘          │
├─────────────────────────────────────────────────┤
│  Recent Transactions (left 60%)                 │
│  ┌───────────────────────────────┐             │
│  │ Date  │Type│Item    │Qty│Wh  │             │
│  │02-02  │GRN │Item-01 │100│WH-A│             │
│  │02-02  │SO  │Item-02 │ 50│WH-B│             │
│  └───────────────────────────────┘             │
│                                                 │
│  Stock by Warehouse (right 40%)                 │
│  ┌─────────────────┐                           │
│  │ [Pie Chart]     │                           │
│  │ WH-A: 45%       │                           │
│  │ WH-B: 35%       │                           │
│  │ WH-C: 20%       │                           │
│  └─────────────────┘                           │
├─────────────────────────────────────────────────┤
│  Low Stock Alerts                               │
│  ⚠ Item-05: Only 2 units left in WH-A          │
│  ⚠ Item-12: Below reorder level                │
└─────────────────────────────────────────────────┘
```

#### Features
- Auto-refresh KPIs (every 30s)
- Drill-down from cards to detail pages
- Quick actions: "New PO", "New SO", "Stock Transfer"
- Date range filter for charts

---

### 2. **PURCHASE ORDER - LIST VIEW**

#### Layout
```
┌─────────────────────────────────────────────────┐
│ Purchase > Purchase Orders         [+ New PO]   │
├─────────────────────────────────────────────────┤
│ Filters:                                        │
│ [Status: All ▾] [Supplier: ____] [Date Range:__]│
│ [Search PO Number...]                  [Export] │
├─────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────┐ │
│ │☑│PO Number│Supplier  │Date      │Status│Amt││ │
│ ├─┼─────────┼──────────┼──────────┼──────┼───┤│ │
│ │☐│PO-1001  │Supplier-A│02-02-2026│Draft │25K││ │
│ │☐│PO-1002  │Supplier-B│01-02-2026│Apprvd│18K││ │
│ │☐│PO-1003  │Supplier-A│31-01-2026│Partil│32K││ │
│ └─────────────────────────────────────────────┘ │
│ Showing 1-20 of 150       [< 1 2 3 ... 8 >]    │
└─────────────────────────────────────────────────┘
```

#### Actions
- Row Actions: View, Edit, Approve, Delete, Print
- Bulk Actions: Approve Multiple, Export Selected
- Status Badges: Draft (gray), Approved (blue), Received (green)
- Click row → Navigate to detail view

---

### 3. **PURCHASE ORDER - CREATE/EDIT FORM**

#### Layout
```
┌─────────────────────────────────────────────────┐
│ Purchase > Create Purchase Order     [Save] [×] │
├─────────────────────────────────────────────────┤
│ Header Information                              │
│ ┌────────────┬────────────┐                    │
│ │PO Number*  │Supplier*   │                    │
│ │[PO-____]   │[Select... ]│                    │
│ ├────────────┼────────────┤                    │
│ │Warehouse*  │PO Date*    │                    │
│ │[Select... ]│[📅 02-02-26]│                    │
│ └────────────┴────────────┘                    │
├─────────────────────────────────────────────────┤
│ Line Items                         [+ Add Item] │
│ ┌─────────────────────────────────────────────┐ │
│ │Item       │Qty │Price│VAT%│VAT Amt│Total  │×││
│ ├───────────┼────┼─────┼────┼───────┼───────┼─┤│
│ │Item-01    │100 │250  │15% │3,750  │28,750 │×││
│ │Item-02    │ 50 │180  │15% │1,350  │10,350 │×││
│ └─────────────────────────────────────────────┘ │
│                                                 │
│ Notes: [Optional notes...]                      │
│                                                 │
│                    Subtotal: ৳36,000.00         │
│                    VAT:      ৳ 5,400.00         │
│                    Total:    ৳41,400.00         │
├─────────────────────────────────────────────────┤
│                 [Cancel] [Save as Draft] [Save] │
└─────────────────────────────────────────────────┘
```

#### Features
- Auto-generate PO number
- Supplier autocomplete with recent selections
- Item picker with search
- Auto-calculate VAT and totals
- Inline validation (red borders + error text)
- Keyboard shortcuts: Ctrl+S (Save), Esc (Cancel)

---

### 4. **GOODS RECEIVE NOTE (GRN) - CREATE**

#### Layout
```
┌─────────────────────────────────────────────────┐
│ Purchase > Receive Goods (GRN)       [Save] [×] │
├─────────────────────────────────────────────────┤
│ PO Reference: [PO-1001 ▾]  [Load Items]        │
│ GRN Number: [GRN-____]                          │
│ Received Date: [📅 02-02-2026]                  │
├─────────────────────────────────────────────────┤
│ Items to Receive                                │
│ ┌─────────────────────────────────────────────┐ │
│ │Item    │Ordered│Received│Batch  │MFG  │EXP ││ │
│ ├────────┼───────┼────────┼───────┼─────┼────┤│ │
│ │Item-01 │100    │[100  ] │[B-001]│[___]│[__]││ │
│ │Item-02 │ 50    │[ 50  ] │[B-002]│[___]│[__]││ │
│ └─────────────────────────────────────────────┘ │
│                                                 │
│ Notes: [Received in good condition]             │
│ Stock Impact Preview:                           │
│ Before:  50 units                               │
│ Receive: +100 units                             │
│ After:  150 units                               │
├─────────────────────────────────────────────────┤
│            [Cancel] [Receive & Update Stock]    │
└─────────────────────────────────────────────────┘
```

#### Features
- Load items from selected PO
- Allow partial receipts
- Batch/lot tracking (optional per item)
- Expiry date picker (for expirable items)
- Stock impact preview (before / receive / after)

---

### 5. **SALES ORDER - CREATE FORM**

#### Layout
```
┌─────────────────────────────────────────────────┐
│ Sales > Create Sales Order           [Save] [×] │
├─────────────────────────────────────────────────┤
│ Header Information                              │
│ ┌────────────┬────────────┐                    │
│ │SO Number*  │Customer*   │                    │
│ │[SO-____]   │[Select... ]│                    │
│ ├────────────┼────────────┤                    │
│ │Warehouse*  │SO Date*    │                    │
│ │[Select... ]│[📅 02-02-26]│                    │
│ └────────────┴────────────┘                    │
├─────────────────────────────────────────────────┤
│ Line Items                         [+ Add Item] │
│ ┌─────────────────────────────────────────────┐ │
│ │Item    │Avail│Qty│Price│VAT%│VAT Amt│Total│×││
│ ├────────┼─────┼───┼─────┼────┼───────┼─────┼─┤│
│ │Item-01 │ 100 │ 20│300  │15% │  900  │6,900│×││
│ │        │(✓ Available - will reserve)         ││
│ └─────────────────────────────────────────────┘ │
│                                                 │
│                    Subtotal: ৳6,000.00          │
│                    VAT:      ৳  900.00          │
│                    Total:    ৳6,900.00          │
├─────────────────────────────────────────────────┤
│                 [Cancel] [Save] [Save & Confirm]│
└─────────────────────────────────────────────────┘
```

#### Features
- Show available stock per item
- Warn if insufficient stock
- Reserve stock on save
- "Save & Confirm" button for immediate confirmation

---

### 6. **DELIVERY NOTE - PACK ITEMS**

#### Layout
```
┌─────────────────────────────────────────────────┐
│ Sales > Pack Delivery Note           [Save] [×] │
├─────────────────────────────────────────────────┤
│ SO Reference: SO-1001  Customer: ABC Ltd        │
│ DN Number: [DN-____]                            │
│ Delivery Date: [📅 02-02-2026]                  │
├─────────────────────────────────────────────────┤
│ Items to Pack                                   │
│ ┌─────────────────────────────────────────────┐ │
│ │Item    │Ordered│Packed│Pack Now│Batch       ││ │
│ ├────────┼───────┼──────┼────────┼────────────┤│ │
│ │Item-01 │ 20    │  0   │[15   ] │[Auto/FIFO ]││ │
│ │Item-02 │ 10    │  5   │[ 5   ] │[B-002    ]││ │
│ └─────────────────────────────────────────────┘ │
│                                                 │
│ Delivered By: [Select User]                     │
│ Notes: [Partial delivery - customer request]    │
│ Stock Impact Preview:                           │
│ Before:  20 units                               │
│ Pack:   -5 units                                │
│ After:  15 units                                │
├─────────────────────────────────────────────────┤
│                   [Cancel] [Pack & Reduce Stock]│
└─────────────────────────────────────────────────┘
```

#### Features
- Show ordered vs already packed quantities
- Allow partial packing
- FIFO batch selection (or manual override)
- Update stock immediately on pack
- Stock impact preview (before / pack / after)

---

### 7. **STOCK BALANCE - VIEW**

#### Layout
```
┌─────────────────────────────────────────────────┐
│ Inventory > Stock Balance          [Export CSV] │
├─────────────────────────────────────────────────┤
│ Filters:                                        │
│ [Warehouse: All ▾] [Category: ____] [Item: ____]│
│ [☐ Low Stock Only] [☐ Show Zero Stock]         │
├─────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────┐ │
│ │Item    │WH  │On Hand│Reserved│Avail│Reorder││ │
│ ├────────┼────┼───────┼────────┼─────┼───────┤│ │
│ │Item-01 │WH-A│  100  │  20🔒  │  80 │   50  ││ │
│ │Item-02 │WH-A│    8  │    5   │   3 │  ⚠ 10 ││ │
│ │Item-03 │WH-B│   50  │    0   │  50 │   20  ││ │
│ └─────────────────────────────────────────────┘ │
│                                                 │
│ Row Actions: View Transactions, Adjust, Transfer│
└─────────────────────────────────────────────────┘
```

#### Features
- Visual indicators: Red (below reorder), Yellow (near reorder)
- Click item → See transaction history
- Quick actions: Transfer, Adjust
- Real-time updates
- Lock icon on reserved quantity with tooltip (e.g., "Reserved by SO-1001")

---

### 8. **STOCK TRANSFER - CREATE**

#### Layout
```
┌─────────────────────────────────────────────────┐
│ Inventory > Create Stock Transfer    [Save] [×] │
├─────────────────────────────────────────────────┤
│ Transfer Number: [TR-____]                      │
│ From Warehouse*: [WH-A ▾]                       │
│ To Warehouse*:   [WH-B ▾]                       │
│ Transfer Date:   [📅 02-02-2026]                │
├─────────────────────────────────────────────────┤
│ Items to Transfer                  [+ Add Item] │
│ ┌─────────────────────────────────────────────┐ │
│ │Item    │Available│Transfer Qty│Batch       │×││
│ ├────────┼─────────┼────────────┼────────────┼─┤│
│ │Item-01 │   80    │[  10     ] │[Auto/FIFO ]│×││
│ │Item-02 │   15    │[   5     ] │[B-003    ] │×││
│ └─────────────────────────────────────────────┘ │
│                                                 │
│ Notes: [Rebalancing stock between warehouses]   │
├─────────────────────────────────────────────────┤
│         [Cancel] [Save Draft] [Ship Transfer]   │
└─────────────────────────────────────────────────┘
```

#### Workflow States
1. **Draft** → Can edit
2. **Shipped** → Reduced from source, show "Receive" button
3. **Received** → Added to destination, completed

---

### 9. **STOCK ADJUSTMENT - CREATE**

#### Layout
```
┌─────────────────────────────────────────────────┐
│ Inventory > Create Stock Adjustment  [Save] [×] │
├─────────────────────────────────────────────────┤
│ Adjustment Number: [ADJ-____]                   │
│ Warehouse*: [WH-A ▾]                            │
│ Adjustment Date: [📅 02-02-2026]                │
│ Reason*: [Physical Count ▾]                     │
├─────────────────────────────────────────────────┤
│ Items to Adjust                    [+ Add Item] │
│ ┌─────────────────────────────────────────────┐ │
│ │Item    │Batch│System│Physical│Variance     │×││
│ ├────────┼─────┼──────┼────────┼─────────────┼─┤│
│ │Item-01 │B-001│  100 │[  98 ] │-2 (Shortage)│×││
│ │Item-02 │B-002│   15 │[  17 ] │+2 (Surplus) │×││
│ └─────────────────────────────────────────────┘ │
│                                                 │
│ Notes: [Annual physical count - minor variance] │
├─────────────────────────────────────────────────┤
│              [Cancel] [Save Draft] [Approve]    │
└─────────────────────────────────────────────────┘
```

#### Features
- Load system quantities automatically
- Enter physical count
- Auto-calculate variance
- Color code: Red (shortage), Green (surplus)
- Approval updates stock balance

---

### 10. **REPORTS - STOCK MOVEMENT**

#### Layout
```
┌─────────────────────────────────────────────────┐
│ Reports > Stock Movement Report    [Export PDF] │
├─────────────────────────────────────────────────┤
│ Filters:                                        │
│ Date Range: [01-01-2026] to [02-02-2026]       │
│ Item: [Item-01 ▾]  Warehouse: [All ▾]          │
│                                    [Generate]   │
├─────────────────────────────────────────────────┤
│ Opening Balance (01-01-2026): 50 units          │
│                                                 │
│ ┌─────────────────────────────────────────────┐ │
│ │Date      │Type│Ref   │Qty  │Balance        ││ │
│ ├──────────┼────┼──────┼─────┼───────────────┤│ │
│ │01-01-2026│GRN │GRN-01│+100 │150            ││ │
│ │05-01-2026│SO  │SO-01 │ -20 │130            ││ │
│ │10-01-2026│ADJ │ADJ-01│  -2 │128            ││ │
│ │15-01-2026│TR  │TR-01 │ -10 │118 (out)      ││ │
│ └─────────────────────────────────────────────┘ │
│                                                 │
│ Closing Balance (02-02-2026): 118 units         │
│                                                 │
│ [Line Chart: Stock Level Over Time]             │
│ Export: CSV, Excel                              │
└─────────────────────────────────────────────────┘
```

---

### 11. **REPORTS - VAT SUMMARY**

#### Layout
```
┌─────────────────────────────────────────────────┐
│ Reports > VAT Summary (NBR Format)  [Export]   │
├─────────────────────────────────────────────────┤
│ Period: [Q1 2026 ▾] (Jan-Mar)                  │
│                                    [Generate]   │
├─────────────────────────────────────────────────┤
│ Purchase VAT (Input)                            │
│ ┌─────────────────────────────────────────────┐ │
│ │Supplier      │Amount    │VAT Amount         ││ │
│ ├──────────────┼──────────┼───────────────────┤│ │
│ │Supplier-A    │৳100,000  │৳15,000            ││ │
│ │Supplier-B    │৳ 50,000  │৳ 7,500            ││ │
│ │Total Input   │৳150,000  │৳22,500            ││ │
│ └─────────────────────────────────────────────┘ │
│                                                 │
│ Sales VAT (Output)                              │
│ ┌─────────────────────────────────────────────┐ │
│ │Customer      │Amount    │VAT Amount         ││ │
│ ├──────────────┼──────────┼───────────────────┤│ │
│ │Customer-A    │৳200,000  │৳30,000            ││ │
│ │Customer-B    │৳100,000  │৳15,000            ││ │
│ │Total Output  │৳300,000  │৳45,000            ││ │
│ └─────────────────────────────────────────────┘ │
│                                                 │
│ Net VAT Payable: ৳22,500 (45,000 - 22,500)     │
│ Export: Excel (primary), PDF (secondary)        │
└─────────────────────────────────────────────────┘
```

---

## 🧩 COMPONENT LIBRARY

### Core Reusable Components

#### 1. **DataTable Component**
```typescript
interface DataTableProps {
  columns: Column[];
  data: any[];
  pagination?: boolean;
  sorting?: boolean;
  filters?: Filter[];
  bulkActions?: Action[];
  rowActions?: Action[];
  onRowClick?: (row: any) => void;
}
```

Features:
- Sortable columns
- Inline filters
- Checkbox selection
- Pagination
- Export (CSV, PDF)
- Loading skeleton

#### 2. **FormField Component**
```typescript
interface FormFieldProps {
  label: string;
  name: string;
  type: 'text' | 'number' | 'date' | 'select' | 'autocomplete';
  required?: boolean;
  validation?: ValidationRule[];
  bilingual?: boolean; // EN/BN labels
}
```

#### 3. **StatusBadge Component**
```typescript
const STATUS_COLORS = {
  draft: 'gray',
  approved: 'blue',
  confirmed: 'green',
  shipped: 'purple',
  received: 'teal',
  cancelled: 'red',
};
```

#### 4. **KpiCard Component**
```typescript
interface KpiCardProps {
  title: string;
  value: number | string;
  icon: ReactNode;
  trend?: { value: number; direction: 'up' | 'down' };
  onClick?: () => void;
}
```

#### 5. **ItemPicker Component**
- Autocomplete with search
- Shows item code, name (EN/BN), current stock
- Supports batch selection
- Keyboard navigation

#### 6. **WarehousePicker Component**
- Dropdown with warehouse info
- Show warehouse code and name
- Filter by active status

#### 7. **NotificationToast Component**
- Success (green)
- Error (red)
- Warning (yellow)
- Info (blue)
- Auto-dismiss or persistent

---

## 🔄 USER WORKFLOWS

### Purchase Flow
```
1. Dashboard → Click "New PO"
2. Fill PO form → Add items → Save
3. Approve PO (if authorized)
4. GRN → Load PO → Receive items → Save
   └─> Stock automatically updated
5. (Optional) Record Supplier Invoice
```

### Sales Flow
```
1. Dashboard → Click "New SO"
2. Fill SO form → Add items → Save
   └─> Stock automatically reserved
3. Confirm SO
4. Create Delivery Note → Pack items → Save
   └─> Stock automatically reduced
5. (Optional) Record Sales Invoice
```

### Transfer Flow
```
1. Inventory → Stock Transfers → New
2. Select warehouses → Add items → Save
   └─> Stock reserved at source
3. Ship Transfer
   └─> Stock removed from source
4. Receive Transfer
   └─> Stock added to destination
```

### Adjustment Flow
```
1. Inventory → Stock Adjustments → New
2. Select warehouse → Add items → Enter physical count
3. Review variances
4. Approve adjustment
   └─> Stock updated with variance
```

---

## 📱 RESPONSIVE DESIGN

### Breakpoints
```css
Mobile:  320px - 767px
Tablet:  768px - 1023px
Desktop: 1024px+
```

### Mobile Adaptations

#### Navigation
- Hamburger menu (collapsed sidebar)
- Bottom tab bar for key sections
- Swipe gestures

#### Tables
- Convert to card view on mobile
- Horizontal scroll for detailed tables
- Hide less critical columns

#### Forms
- Stack fields vertically
- Full-width inputs
- Floating labels
- Touch-friendly buttons (44px min)

#### Dashboard
- Stack KPI cards (2x2 grid)
- Scroll charts horizontally
- Collapsible sections

---

## 🌐 INTERNATIONALIZATION (i18n)

### Language Support

#### English (Default)
```json
{
  "purchase_order": "Purchase Order",
  "create_new": "Create New",
  "save": "Save",
  "cancel": "Cancel"
}
```

#### Bangla (বাংলা)
```json
{
  "purchase_order": "ক্রয় আদেশ",
  "create_new": "নতুন তৈরি করুন",
  "save": "সংরক্ষণ করুন",
  "cancel": "বাতিল করুন"
}
```

### Number & Date Formatting

#### Numbers
- English: 1,000.00
- Bangla: ১,০০০.০০ (optional)
- Bangladesh style: 1,00,000.00 (lakh system)

#### Dates
- English: DD-MM-YYYY or 02-Feb-2026
- Bangla: ০২-০২-২০২৬

#### Currency
- Symbol: ৳ (Taka)
- Format: ৳1,00,000.00

---

## 🎨 VISUAL DESIGN SYSTEM

### Color Palette

```css
/* Primary */
--primary-50: #E3F2FD;
--primary-500: #2196F3;
--primary-700: #1976D2;

/* Secondary */
--secondary-500: #FF9800;

/* Status Colors */
--success: #4CAF50;
--warning: #FFC107;
--error: #F44336;
--info: #2196F3;

/* Neutrals */
--gray-50: #FAFAFA;
--gray-100: #F5F5F5;
--gray-200: #EEEEEE;
--gray-500: #9E9E9E;
--gray-900: #212121;
```

### Typography

```css
/* Headings */
h1: 32px, Bold, gray-900
h2: 24px, Bold, gray-900
h3: 20px, Semi-Bold, gray-900

/* Body */
body: 14px, Regular, gray-700
small: 12px, Regular, gray-600

/* Fonts */
Primary: Inter, Roboto, sans-serif
Bangla: Noto Sans Bengali
Monospace: Roboto Mono (for numbers)
```

### Spacing Scale
```
4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px
```

### Shadows
```css
shadow-sm: 0 1px 2px rgba(0,0,0,0.05)
shadow-md: 0 4px 6px rgba(0,0,0,0.1)
shadow-lg: 0 10px 15px rgba(0,0,0,0.1)
```

### Border Radius
```css
rounded-sm: 2px
rounded: 4px
rounded-md: 6px
rounded-lg: 8px
```

---

## 🚀 IMPLEMENTATION ROADMAP

### Phase 1: Foundation (Week 1-2)
- [ ] Set up React + TypeScript + Vite
- [ ] Configure routing
- [ ] Create layout components (TopNav, Sidebar, Main)
- [ ] Implement authentication flow
- [ ] Set up Axios with interceptors
- [ ] Create base component library

### Phase 2: Core Modules (Week 3-5)
- [ ] Dashboard page
- [ ] Purchase Order module (list, create, edit, approve)
- [ ] GRN module
- [ ] Sales Order module
- [ ] Delivery Note module
- [ ] Stock Balance view

### Phase 3: Inventory Management (Week 6-7)
- [ ] Stock Transfer module
- [ ] Stock Adjustment module
- [ ] Low stock alerts
- [ ] Batch/lot tracking UI

### Phase 4: Masters & Settings (Week 8)
- [ ] Items master
- [ ] Warehouses master
- [ ] Suppliers & Customers
- [ ] User & Role management
- [ ] System settings

### Phase 5: Reports & Analytics (Week 9-10)
- [ ] Stock reports
- [ ] Purchase analytics
- [ ] Sales analytics
- [ ] VAT reports (NBR format)
- [ ] Dashboard charts

### Phase 6: Polish & Testing (Week 11-12)
- [ ] Internationalization (Bangla)
- [ ] Responsive design refinement
- [ ] Performance optimization
- [ ] End-to-end testing
- [ ] User acceptance testing
- [ ] Documentation

---

## 📊 PERFORMANCE TARGETS

### Loading Times
- Initial Load: < 3s
- Page Navigation: < 500ms
- API Calls: < 1s
- Search/Filter: < 300ms

### Optimization Strategies
- Code splitting (lazy load routes)
- Virtual scrolling for large tables
- Debounced search inputs
- Optimistic UI updates
- Cache API responses (React Query)
- Image optimization
- Server-side pagination for large datasets (50k+)
- Disable client-side sorting for heavy reports

---

## ♿ ACCESSIBILITY

### WCAG 2.1 Level AA Compliance
- [ ] Keyboard navigation for all actions
- [ ] ARIA labels for screen readers
- [ ] Focus indicators
- [ ] Color contrast ratios (4.5:1 min)
- [ ] Alt text for images/icons
- [ ] Skip links
- [ ] Error announcements

### Keyboard Shortcuts
```
Ctrl + S: Save form
Ctrl + N: New record
Ctrl + F: Search
Esc: Close modal
Tab: Navigate fields
Enter: Submit form
```

---

## 📏 STOCK UPDATE RULE (STRICT)

✅ Update stock **only** on pack / receive / approve actions  
❌ Never update stock on **Save Draft**

---

## 🔐 SECURITY CONSIDERATIONS

### Frontend Security
- [ ] Sanitize user inputs (XSS prevention)
- [ ] Secure token storage (httpOnly cookies)
- [ ] Auto-logout on inactivity
- [ ] CSRF protection
- [ ] Content Security Policy headers
- [ ] Role-based UI rendering
- [ ] Hide unauthorized actions (do not show disabled buttons)

---

## 📦 DELIVERABLES

### Design Assets
1. Figma/Adobe XD mockups
2. Component library documentation
3. Style guide
4. Icon set
5. Wireframes for all screens

### Development
1. React component library
2. TypeScript type definitions
3. API integration layer
4. Unit tests (80%+ coverage)
5. E2E test scenarios
6. Build & deployment scripts

### Documentation
1. User manual (EN/BN)
2. Admin guide
3. Developer setup guide
4. API integration guide
5. Training videos

---

## 🎯 SUCCESS METRICS

### User Experience
- Task completion time < 3 min (create PO)
- Error rate < 2%
- User satisfaction score > 4.5/5

### Performance
- Lighthouse score > 90
- Core Web Vitals (LCP < 2.5s, FID < 100ms, CLS < 0.1)

### Adoption
- Daily active users > 80% of total
- Feature utilization > 70%
- Support ticket reduction > 50%

---

## 📝 NOTES

### Design Principles Summary
1. **Mobile-first**: Design for small screens first
2. **Progressive disclosure**: Show only what's needed
3. **Feedback**: Immediate response to user actions
4. **Consistency**: Same patterns throughout app
5. **Forgiveness**: Easy undo/cancel options

### Future Enhancements (Post-MVP)
- [ ] Barcode scanning (mobile)
- [ ] Offline mode (PWA)
- [ ] Real-time notifications (WebSockets)
- [ ] Advanced analytics dashboard
- [ ] Batch operations via CSV upload
- [ ] Integration with accounting software
- [ ] Mobile native apps (React Native)

---

**Document Status**: Draft  
**Last Updated**: 2026-02-02  
**Approved By**: Pending Review  
**Next Review**: 2026-02-09  

---

**END OF UI DESIGN PLAN**
