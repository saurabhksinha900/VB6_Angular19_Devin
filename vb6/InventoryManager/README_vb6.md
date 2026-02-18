# VB6 Inventory Management System

## Application Overview

The **Inventory Management System** is a Visual Basic 6 desktop application that provides comprehensive product inventory tracking, stock management, and reporting capabilities. It is designed for small-to-medium business environments running on Windows.

## Features

| Feature | Description |
|---------|-------------|
| **Login / Authentication** | Username/password authentication with role-based access (Admin, Manager, User). Max 3 login attempts before lockout. |
| **Dashboard** | Central hub displaying a summary ListView of all products with stock status. Navigation to Products, Reports, and About screens. |
| **Product CRUD** | Create, Read, Update, and Delete products. Fields: Product ID (auto-generated), Name, Description, Category, Quantity on Hand, Reorder Level, Unit Price. |
| **Reports** | Four report types: Stock Summary, Low Stock Alert, Inventory Valuation, Category Breakdown. Export to CSV. |
| **About / Help** | Application version info, copyright, and description. |

## UI Flow

```
frmLogin ──(authenticate)──> frmDashboard
                                  │
                    ┌─────────────┼─────────────┐
                    v             v             v
               frmProduct   frmReports     frmAbout
              (CRUD ops)    (generate/     (version &
                             export)        info)
                    │             │             │
                    └─────────────┴─────────────┘
                                  │
                          (Logout) ──> frmLogin
```

## Source Structure

```
vb6/InventoryManager/
├── InventoryManager.vbp        Project file
├── frmLogin.frm                Login form
├── frmDashboard.frm            Main dashboard
├── frmProduct.frm              Product CRUD form
├── frmReports.frm              Reporting form
├── frmAbout.frm                About dialog
├── modConstants.bas            Application constants
├── modDatabase.bas             ADO database helper
├── modUtilities.bas            Utility functions
├── clsProduct.cls              Product data class
├── clsInventory.cls            Inventory collection class
├── clsUser.cls                 User/auth class
└── README_vb6.md               This file
```

## Technical Details

- **Language:** Visual Basic 6.0 (SP6)
- **Database:** Microsoft Access (Jet 4.0 via ADO 2.8)
- **UI Controls:** Standard VB6 controls + Microsoft Common Controls 6.0 (ListView)
- **Architecture:** Forms + BAS modules + CLS classes (no MVC/MVVM)

## Modernization Plan — Target: Angular 19

### Objective
Migrate the VB6 Inventory Management System to a modern **Angular 19** web application while preserving all existing functionality and business logic.

### Migration Strategy

| Phase | Description |
|-------|-------------|
| **1. Baseline & Requirements** | Capture VB6 source in Git, document features and acceptance criteria, create Jira requirement spec. Gate: Approved before proceeding. |
| **2. Architecture Design** | Design Angular 19 component tree, service layer, and REST API. Map VB6 forms to Angular components, modules to services, classes to TypeScript models. |
| **3. Backend API** | Build a RESTful API (Node.js/Express or .NET) replacing the Jet database layer. Implement JWT authentication replacing VB6 login. |
| **4. Frontend Implementation** | Scaffold Angular 19 app with standalone components. Implement: Login, Dashboard, Product CRUD, Reports, About pages. Use Angular Material or PrimeNG for UI. |
| **5. Data Migration** | Migrate Access DB data to PostgreSQL or SQL Server. Write migration scripts. |
| **6. Testing & QA** | Unit tests (Jasmine/Karma), E2E tests (Cypress/Playwright). Validate feature parity with VB6 app. |
| **7. Deployment** | CI/CD pipeline, containerized deployment. Retire VB6 desktop app. |

### Component Mapping

| VB6 Source | Angular 19 Target |
|------------|-------------------|
| `frmLogin.frm` | `LoginComponent` + `AuthService` + JWT Guard |
| `frmDashboard.frm` | `DashboardComponent` + `InventoryService` |
| `frmProduct.frm` | `ProductFormComponent` + `ProductService` |
| `frmReports.frm` | `ReportsComponent` + `ReportService` |
| `frmAbout.frm` | `AboutComponent` |
| `modConstants.bas` | `environment.ts` + `constants.ts` |
| `modDatabase.bas` | `HttpClient` + REST API |
| `modUtilities.bas` | `UtilityService` (shared pipe/helpers) |
| `clsProduct.cls` | `Product` interface/model |
| `clsInventory.cls` | `InventoryService` (state management) |
| `clsUser.cls` | `User` model + `AuthService` |

### Key Modernization Benefits

- **Cross-platform:** Browser-based, no Windows dependency
- **Responsive UI:** Mobile-friendly with Angular Material
- **Scalable backend:** REST API with proper database (PostgreSQL)
- **Security:** JWT authentication, HTTPS, input sanitization
- **Maintainability:** TypeScript, component-based architecture, automated testing
- **CI/CD:** Automated build, test, and deployment pipeline

## Jira Tracking

- **Requirement Spec:** [VAD-4](https://saurabhksinha900.atlassian.net/browse/VAD-4) — *VB6 Baseline & Modernization Requirement Spec*
- **Gate Policy:** No SDLC step proceeds until VAD-4 status = **Approved**
