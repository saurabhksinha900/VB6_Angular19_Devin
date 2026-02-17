# Angular 19 Migration — Requirements Specification

## 1. Overview

This document maps every VB6 form, module, and class in the Inventory Management System to its Angular 19 equivalent. The goal is full feature parity: every capability of the desktop app must be preserved in the web application.

## 2. VB6 → Angular Module/Component/Service Mapping

### 2.1 Forms → Components

| VB6 Form | Angular Component | Route | Description |
|---|---|---|---|
| `frmLogin.frm` | `LoginComponent` | `/login` | Username/password authentication, max 3 attempts, redirect to dashboard on success |
| `frmDashboard.frm` | `DashboardComponent` | `/dashboard` | Summary ListView of all products with stock status, navigation hub |
| `frmProduct.frm` | `ProductFormComponent` | `/products` | Full CRUD: create, read, update, delete products with validation |
| `frmReports.frm` | `ReportsComponent` | `/reports` | Four report types with generate and CSV export |
| `frmAbout.frm` | `AboutComponent` | `/about` | App version, copyright, description |

### 2.2 Modules → Services / Config

| VB6 Module | Angular Target | Responsibility |
|---|---|---|
| `modConstants.bas` | `environment.ts` + `constants.ts` | App name, version, categories, stock statuses, report types |
| `modDatabase.bas` | `InventoryService` (HttpClient) | Data access layer — replaced by in-memory store + REST-ready service |
| `modUtilities.bas` | `UtilService` | Currency formatting, stock status calculation, CSV export, ID generation |

### 2.3 Classes → Models + Services

| VB6 Class | Angular Target | Responsibility |
|---|---|---|
| `clsProduct.cls` | `Product` (interface) | Product data model: id, name, description, category, qty, reorderLevel, unitPrice |
| `clsInventory.cls` | `InventoryService` | Product collection management, filtering, aggregation, CRUD operations |
| `clsUser.cls` | `User` (interface) + `AuthService` | User model, authentication, role-based permissions |

## 3. Feature Requirements

### 3.1 Authentication & Authorization

| Requirement | VB6 Behavior | Angular Implementation |
|---|---|---|
| Login | `frmLogin` validates against DB | `LoginComponent` + `AuthService` with JWT-style tokens |
| Max attempts | 3 attempts then `End` | Login lockout with counter, redirect after 3 failures |
| Roles | Admin, Manager, User | Admin, Manager, Clerk — RBAC via `AuthGuard` |
| Logout | `Unload` dashboard, show login | Clear auth state, navigate to `/login` |
| Route protection | N/A (desktop) | `CanActivate` guard on all routes except `/login` |
| Button visibility | `HasPermission()` method | `*ngIf` / directive checking role permissions |

### 3.2 Dashboard

| Requirement | VB6 Behavior | Angular Implementation |
|---|---|---|
| Product list | `ListView` with 7 columns | Angular Material `mat-table` with sorting/pagination |
| Columns | ID, Name, Category, Qty, Reorder, Price, Status | Same columns, responsive layout |
| Navigation | `cmdProducts`, `cmdReports`, `cmdAbout` buttons | Angular Router links / toolbar buttons |
| Status bar | `lblStatus` with count and timestamp | Footer bar or toolbar subtitle |
| Auto-refresh | On form load | `OnInit` lifecycle + manual refresh button |

### 3.3 Product CRUD

| Requirement | VB6 Behavior | Angular Implementation |
|---|---|---|
| Create | `cmdNew` clears form, `cmdSave` inserts | Reactive form, "New" resets, "Save" calls service |
| Read | `LoadByID` via SQL | Service `getById()` |
| Update | `cmdSave` updates existing | Same reactive form, service `update()` |
| Delete | `cmdDelete` with confirmation | Confirm dialog, service `delete()` |
| Validation | `ValidateForm()` checks | Angular `Validators` (required, numeric, min) |
| Auto-ID | `GenerateID()` random | UUID or sequential ID generation |
| Categories | ComboBox with 6 fixed items | `mat-select` dropdown with same categories |

### 3.4 Reports

| Requirement | VB6 Behavior | Angular Implementation |
|---|---|---|
| Stock Summary | Product, Category, Qty, Status | `mat-table` filtered view |
| Low Stock Alert | Product, Qty, Reorder, Deficit | Filtered where qty <= reorderLevel |
| Inventory Valuation | Product, Qty, Price, Total Value | Computed totalValue column |
| Category Breakdown | Category, Count, Total Qty, Total Value | Grouped aggregation |
| CSV Export | `ExportListViewToCSV` to file | Client-side CSV generation + download |
| Report selection | `ComboBox` dropdown | `mat-select` for report type |

### 3.5 About

| Requirement | VB6 Behavior | Angular Implementation |
|---|---|---|
| App name | Label "Inventory Management System" | Heading |
| Version | "Version 1.0.0" | From `environment.ts` |
| Description | Multi-line label | Paragraph text |
| Copyright | Label | Footer text |

## 4. RBAC Matrix

| Feature | Admin | Manager | Clerk |
|---|---|---|---|
| View Dashboard | Yes | Yes | Yes |
| View Products | Yes | Yes | Yes |
| Create Product | Yes | Yes | No |
| Edit Product | Yes | Yes | No |
| Delete Product | Yes | No | No |
| View Reports | Yes | Yes | Yes |
| Export CSV | Yes | Yes | No |
| User Administration | Yes | No | No |

## 5. Data Model

### Product

```typescript
interface Product {
  id: string;
  name: string;
  description: string;
  category: Category;
  quantityOnHand: number;
  reorderLevel: number;
  unitPrice: number;
}
```

### User

```typescript
interface User {
  id: string;
  username: string;
  fullName: string;
  role: 'Admin' | 'Manager' | 'Clerk';
}
```

### Enums

```typescript
enum Category {
  Electronics = 'Electronics',
  OfficeSupplies = 'Office Supplies',
  Furniture = 'Furniture',
  RawMaterials = 'Raw Materials',
  FinishedGoods = 'Finished Goods',
  Other = 'Other'
}

enum StockStatus {
  InStock = 'In Stock',
  LowStock = 'Low Stock',
  OutOfStock = 'Out of Stock'
}
```

## 6. Seed Data

The Angular app will ship with in-memory seed data for demonstration:

- **Users:** admin/admin (Admin), manager/manager (Manager), clerk/clerk (Clerk)
- **Products:** 10+ sample products across all 6 categories with varied stock levels (including low-stock and out-of-stock items)
- **Persistence:** `localStorage` for session persistence across page reloads

## 7. Non-Functional Requirements

| Requirement | Target |
|---|---|
| Framework | Angular 19 (standalone components) |
| Node.js | 20.11.x |
| UI Library | Angular Material |
| State | In-memory + localStorage |
| Responsive | Mobile-friendly (Material breakpoints) |
| Accessibility | WCAG 2.1 AA (Material defaults) |
| Build | `ng build --configuration=production` |
| Testing | Jest/Karma (unit), Playwright/Cypress (e2e) |

## 8. Acceptance Criteria

1. All 5 VB6 forms have corresponding Angular components
2. All 3 VB6 modules have corresponding Angular services/configs
3. All 3 VB6 classes have corresponding Angular models/services
4. RBAC enforced on routes and UI elements for Admin/Manager/Clerk
5. Seed data pre-loaded, persisted in localStorage
6. All report types functional with CSV export
7. Login flow with max-attempts lockout
8. Product CRUD with full validation
9. Production build succeeds with zero errors
