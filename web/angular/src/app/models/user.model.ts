export type Role = 'Admin' | 'Manager' | 'Clerk';

export enum Permission {
  ViewDashboard = 'VIEW_DASHBOARD',
  ViewProducts = 'VIEW_PRODUCTS',
  CreateProduct = 'CREATE_PRODUCT',
  EditProduct = 'EDIT_PRODUCT',
  DeleteProduct = 'DELETE_PRODUCT',
  ViewReports = 'VIEW_REPORTS',
  ExportCsv = 'EXPORT_CSV',
  UserAdmin = 'USER_ADMIN'
}

export interface User {
  id: string;
  username: string;
  password: string;
  fullName: string;
  role: Role;
}

export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  Admin: [
    Permission.ViewDashboard,
    Permission.ViewProducts,
    Permission.CreateProduct,
    Permission.EditProduct,
    Permission.DeleteProduct,
    Permission.ViewReports,
    Permission.ExportCsv,
    Permission.UserAdmin
  ],
  Manager: [
    Permission.ViewDashboard,
    Permission.ViewProducts,
    Permission.CreateProduct,
    Permission.EditProduct,
    Permission.ViewReports,
    Permission.ExportCsv
  ],
  Clerk: [
    Permission.ViewDashboard,
    Permission.ViewProducts,
    Permission.ViewReports
  ]
};
