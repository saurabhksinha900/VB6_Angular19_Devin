# Angular 19 Migration — Architecture & Design Document

## 1. High-Level Architecture

```
┌─────────────────────────────────────────────────────────┐
│                      Browser                            │
│                                                         │
│  ┌───────────────────────────────────────────────────┐  │
│  │              Angular 19 SPA                       │  │
│  │                                                   │  │
│  │  ┌─────────┐  ┌───────────┐  ┌────────────────┐  │  │
│  │  │  Login   │  │ Dashboard │  │  Product Form  │  │  │
│  │  │Component │  │ Component │  │   Component    │  │  │
│  │  └────┬─────┘  └─────┬─────┘  └──────┬────────┘  │  │
│  │       │              │               │            │  │
│  │  ┌────┴──────┐  ┌────┴────────┐  ┌───┴─────────┐ │  │
│  │  │  Reports  │  │    About    │  │   Shared     │ │  │
│  │  │ Component │  │  Component  │  │  Components  │ │  │
│  │  └────┬──────┘  └─────┬──────┘  └──────┬───────┘ │  │
│  │       │               │                │          │  │
│  │  ─────┴───────────────┴────────────────┴────────  │  │
│  │                  Service Layer                    │  │
│  │  ┌──────────┐ ┌────────────────┐ ┌────────────┐  │  │
│  │  │  Auth    │ │   Inventory    │ │    Util     │  │  │
│  │  │ Service  │ │    Service     │ │   Service   │  │  │
│  │  └────┬─────┘ └───────┬────────┘ └─────┬──────┘  │  │
│  │       │               │                │          │  │
│  │  ─────┴───────────────┴────────────────┴────────  │  │
│  │              Data / State Layer                   │  │
│  │         ┌──────────────────────────┐              │  │
│  │         │    localStorage + Seed   │              │  │
│  │         └──────────────────────────┘              │  │
│  └───────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────┘
```

## 2. Component Tree

```
AppComponent (root)
│
├── LoginComponent          (/login)
│
├── LayoutComponent         (authenticated shell)
│   ├── NavbarComponent     (top toolbar)
│   │
│   ├── <router-outlet>
│   │   ├── DashboardComponent    (/dashboard)
│   │   ├── ProductFormComponent  (/products)
│   │   │   └── ProductDialogComponent (create/edit modal)
│   │   ├── ReportsComponent      (/reports)
│   │   └── AboutComponent        (/about)
│   │
│   └── FooterComponent     (status bar)
│
└── ConfirmDialogComponent  (shared modal)
```

## 3. Routing Configuration

```typescript
const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  {
    path: '',
    component: LayoutComponent,
    canActivate: [AuthGuard],
    children: [
      { path: 'dashboard', component: DashboardComponent },
      {
        path: 'products',
        component: ProductFormComponent,
        canActivate: [RoleGuard],
        data: { roles: ['Admin', 'Manager'] }
      },
      { path: 'reports', component: ReportsComponent },
      { path: 'about', component: AboutComponent },
    ]
  },
  { path: '**', redirectTo: '/login' }
];
```

### Route Guards

| Guard | Purpose | Logic |
|-------|---------|-------|
| `AuthGuard` | Blocks unauthenticated access | Check `AuthService.isLoggedIn()`, redirect to `/login` |
| `RoleGuard` | Enforces RBAC per route | Check `AuthService.currentUser.role` against `route.data.roles` |

## 4. Service APIs

### 4.1 AuthService

```typescript
@Injectable({ providedIn: 'root' })
class AuthService {
  currentUser: Signal<User | null>;

  login(username: string, password: string): boolean;
  logout(): void;
  isLoggedIn(): boolean;
  hasRole(...roles: string[]): boolean;
  hasPermission(permission: Permission): boolean;
  getLoginAttempts(): number;
}
```

**State:** Stores authenticated user in `localStorage` key `inv_auth_user`. Tracks login attempts in memory (resets on page reload).

### 4.2 InventoryService

```typescript
@Injectable({ providedIn: 'root' })
class InventoryService {
  products: Signal<Product[]>;

  getAll(): Product[];
  getById(id: string): Product | undefined;
  create(product: Omit<Product, 'id'>): Product;
  update(id: string, product: Partial<Product>): Product;
  delete(id: string): boolean;
  getLowStockProducts(): Product[];
  getTotalValuation(): number;
  getCategorySummary(): CategorySummary[];
  getStockSummary(): StockSummaryRow[];
  exportToCsv(data: any[], filename: string): void;
}
```

**State:** Products stored in `localStorage` key `inv_products`. Seed data loaded on first run.

### 4.3 UtilService

```typescript
@Injectable({ providedIn: 'root' })
class UtilService {
  formatCurrency(value: number): string;
  getStockStatus(qty: number, reorderLevel: number): StockStatus;
  generateId(): string;
  isValidNumber(value: string): boolean;
  exportToCsv(headers: string[], rows: string[][], filename: string): void;
}
```

## 5. Data Models

### 5.1 Product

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

### 5.2 User

```typescript
interface User {
  id: string;
  username: string;
  password: string;      // seed data only — plaintext for demo
  fullName: string;
  role: Role;
}

type Role = 'Admin' | 'Manager' | 'Clerk';

enum Permission {
  ViewDashboard = 'VIEW_DASHBOARD',
  ViewProducts = 'VIEW_PRODUCTS',
  CreateProduct = 'CREATE_PRODUCT',
  EditProduct = 'EDIT_PRODUCT',
  DeleteProduct = 'DELETE_PRODUCT',
  ViewReports = 'VIEW_REPORTS',
  ExportCsv = 'EXPORT_CSV',
  UserAdmin = 'USER_ADMIN'
}
```

### 5.3 Report Types

```typescript
interface StockSummaryRow {
  product: string;
  category: string;
  quantity: number;
  status: StockStatus;
}

interface LowStockRow {
  product: string;
  quantityOnHand: number;
  reorderLevel: number;
  deficit: number;
}

interface ValuationRow {
  product: string;
  quantity: number;
  unitPrice: number;
  totalValue: number;
}

interface CategorySummary {
  category: string;
  productCount: number;
  totalQuantity: number;
  totalValue: number;
}
```

## 6. RBAC Design

### 6.1 Permission Matrix

```
Permission          Admin   Manager   Clerk
─────────────────   ─────   ───────   ─────
VIEW_DASHBOARD      ✓       ✓         ✓
VIEW_PRODUCTS       ✓       ✓         ✓
CREATE_PRODUCT      ✓       ✓         ✗
EDIT_PRODUCT        ✓       ✓         ✗
DELETE_PRODUCT      ✓       ✗         ✗
VIEW_REPORTS        ✓       ✓         ✓
EXPORT_CSV          ✓       ✓         ✗
USER_ADMIN          ✓       ✗         ✗
```

### 6.2 Implementation

- **Route level:** `RoleGuard` checks `route.data.roles` against `AuthService.currentUser.role`
- **UI level:** `*ngIf="authService.hasPermission(Permission.DeleteProduct)"` hides/shows buttons
- **Service level:** Service methods check permission before executing mutations

## 7. UX Flow Diagram

```
┌──────────────────────────────────────────────────────────────────┐
│                        APPLICATION FLOW                          │
│                                                                  │
│  ┌─────────┐    success    ┌─────────────────────────────────┐  │
│  │  LOGIN   │─────────────>│          LAYOUT SHELL            │  │
│  │  /login  │              │  ┌───────────────────────────┐   │  │
│  │          │              │  │       NAVBAR               │   │  │
│  │ username │              │  │ [Dashboard] [Products]     │   │  │
│  │ password │              │  │ [Reports]  [About] [Logout]│   │  │
│  │ [Login]  │              │  └───────────────────────────┘   │  │
│  │          │              │                                   │  │
│  │ 3 max    │   failure    │  ┌───────────────────────────┐   │  │
│  │ attempts │<─────────────│  │     ROUTER OUTLET         │   │  │
│  └─────────┘    (logout)   │  │                           │   │  │
│                             │  │  /dashboard               │   │  │
│                             │  │    Product table           │   │  │
│                             │  │    Stock status badges     │   │  │
│                             │  │    Summary statistics      │   │  │
│                             │  │                           │   │  │
│                             │  │  /products                │   │  │
│                             │  │    [New] → form dialog     │   │  │
│                             │  │    [Edit] → form dialog    │   │  │
│                             │  │    [Delete] → confirm      │   │  │
│                             │  │                           │   │  │
│                             │  │  /reports                 │   │  │
│                             │  │    Report type selector    │   │  │
│                             │  │    [Generate] → table      │   │  │
│                             │  │    [Export CSV]            │   │  │
│                             │  │                           │   │  │
│                             │  │  /about                   │   │  │
│                             │  │    Version & copyright     │   │  │
│                             │  └───────────────────────────┘   │  │
│                             │                                   │  │
│                             │  ┌───────────────────────────┐   │  │
│                             │  │       FOOTER / STATUS     │   │  │
│                             │  │ "Total products: N"       │   │  │
│                             │  └───────────────────────────┘   │  │
│                             └─────────────────────────────────┘  │
└──────────────────────────────────────────────────────────────────┘
```

## 8. Theme & Styling Plan

### 8.1 Angular Material Theme

```scss
// Custom palette based on Indigo/Amber
$inv-primary: mat.define-palette(mat.$indigo-palette, 700);
$inv-accent: mat.define-palette(mat.$amber-palette, A200);
$inv-warn: mat.define-palette(mat.$red-palette);

$inv-theme: mat.define-light-theme((
  color: (
    primary: $inv-primary,
    accent: $inv-accent,
    warn: $inv-warn,
  ),
  typography: mat.define-typography-config(),
  density: 0,
));
```

### 8.2 CSS Custom Properties (Theme Variables)

```css
:root {
  /* Brand colors */
  --inv-primary: #303f9f;
  --inv-primary-light: #5c6bc0;
  --inv-accent: #ffc107;
  --inv-warn: #f44336;

  /* Status colors */
  --inv-status-in-stock: #4caf50;
  --inv-status-low-stock: #ff9800;
  --inv-status-out-of-stock: #f44336;

  /* Layout */
  --inv-toolbar-height: 64px;
  --inv-sidebar-width: 240px;
  --inv-content-max-width: 1200px;
  --inv-content-padding: 24px;

  /* Typography */
  --inv-font-family: 'Roboto', sans-serif;
  --inv-font-size-base: 14px;
  --inv-font-size-heading: 24px;
  --inv-font-size-small: 12px;

  /* Spacing */
  --inv-spacing-xs: 4px;
  --inv-spacing-sm: 8px;
  --inv-spacing-md: 16px;
  --inv-spacing-lg: 24px;
  --inv-spacing-xl: 32px;

  /* Shadows */
  --inv-shadow-card: 0 2px 4px rgba(0,0,0,0.1);
  --inv-shadow-dialog: 0 8px 24px rgba(0,0,0,0.2);

  /* Border radius */
  --inv-radius-sm: 4px;
  --inv-radius-md: 8px;
  --inv-radius-lg: 16px;
}
```

### 8.3 Responsive Breakpoints

| Breakpoint | Width | Layout |
|------------|-------|--------|
| Mobile | < 600px | Single column, stacked nav, collapsed table |
| Tablet | 600–960px | Two columns, side nav toggle |
| Desktop | > 960px | Full layout, expanded table |

## 9. Project Structure

```
web/angular/
├── angular.json
├── package.json
├── tsconfig.json
├── src/
│   ├── main.ts
│   ├── index.html
│   ├── styles.scss
│   ├── app/
│   │   ├── app.component.ts
│   │   ├── app.routes.ts
│   │   ├── app.config.ts
│   │   │
│   │   ├── models/
│   │   │   ├── product.model.ts
│   │   │   ├── user.model.ts
│   │   │   └── report.model.ts
│   │   │
│   │   ├── services/
│   │   │   ├── auth.service.ts
│   │   │   ├── inventory.service.ts
│   │   │   └── util.service.ts
│   │   │
│   │   ├── guards/
│   │   │   ├── auth.guard.ts
│   │   │   └── role.guard.ts
│   │   │
│   │   ├── data/
│   │   │   └── seed-data.ts
│   │   │
│   │   ├── components/
│   │   │   ├── login/
│   │   │   │   └── login.component.ts
│   │   │   ├── layout/
│   │   │   │   ├── layout.component.ts
│   │   │   │   ├── navbar.component.ts
│   │   │   │   └── footer.component.ts
│   │   │   ├── dashboard/
│   │   │   │   └── dashboard.component.ts
│   │   │   ├── product-form/
│   │   │   │   └── product-form.component.ts
│   │   │   ├── reports/
│   │   │   │   └── reports.component.ts
│   │   │   ├── about/
│   │   │   │   └── about.component.ts
│   │   │   └── shared/
│   │   │       └── confirm-dialog.component.ts
│   │   │
│   │   └── constants/
│   │       └── constants.ts
│   │
│   ├── environments/
│   │   ├── environment.ts
│   │   └── environment.prod.ts
│   │
│   └── assets/
│       └── (icons, images)
│
├── e2e/           (Playwright / Cypress tests)
└── karma.conf.js  (or jest.config.ts)
```

## 10. State Management Strategy

No external state library (NgRx, etc.). Services use Angular Signals for reactive state + `localStorage` for persistence.

```
                ┌─────────────────────┐
                │    Component        │
                │  (reads signals)    │
                └──────────┬──────────┘
                           │ calls
                ┌──────────▼──────────┐
                │     Service         │
                │  (Signals + logic)  │
                └──────────┬──────────┘
                           │ reads/writes
                ┌──────────▼──────────┐
                │   localStorage      │
                │  (JSON persistence) │
                └─────────────────────┘
```

**Keys:**
- `inv_products` — `Product[]` JSON
- `inv_auth_user` — `User` JSON (current session)
- `inv_initialized` — boolean flag (seed data loaded)
