import { Product, Category } from '../models/product.model';
import { User } from '../models/user.model';

export const SEED_USERS: User[] = [
  { id: 'U001', username: 'admin', password: 'admin', fullName: 'System Administrator', role: 'Admin' },
  { id: 'U002', username: 'manager', password: 'manager', fullName: 'Warehouse Manager', role: 'Manager' },
  { id: 'U003', username: 'clerk', password: 'clerk', fullName: 'Inventory Clerk', role: 'Clerk' }
];

export const SEED_PRODUCTS: Product[] = [
  { id: 'P10001', name: 'Laptop Pro 15', description: 'High-performance laptop with 16GB RAM', category: Category.Electronics, quantityOnHand: 25, reorderLevel: 10, unitPrice: 1299.99 },
  { id: 'P10002', name: 'Wireless Mouse', description: 'Ergonomic wireless mouse with USB receiver', category: Category.Electronics, quantityOnHand: 150, reorderLevel: 50, unitPrice: 29.99 },
  { id: 'P10003', name: 'USB-C Hub', description: '7-in-1 USB-C docking station', category: Category.Electronics, quantityOnHand: 5, reorderLevel: 20, unitPrice: 59.99 },
  { id: 'P10004', name: 'A4 Copy Paper', description: 'White copy paper, 500 sheets per ream', category: Category.OfficeSupplies, quantityOnHand: 200, reorderLevel: 100, unitPrice: 8.99 },
  { id: 'P10005', name: 'Ballpoint Pens (Box)', description: 'Blue ballpoint pens, box of 50', category: Category.OfficeSupplies, quantityOnHand: 0, reorderLevel: 30, unitPrice: 12.49 },
  { id: 'P10006', name: 'Standing Desk', description: 'Electric height-adjustable standing desk', category: Category.Furniture, quantityOnHand: 8, reorderLevel: 5, unitPrice: 549.00 },
  { id: 'P10007', name: 'Office Chair Deluxe', description: 'Ergonomic office chair with lumbar support', category: Category.Furniture, quantityOnHand: 3, reorderLevel: 5, unitPrice: 399.00 },
  { id: 'P10008', name: 'Steel Rods (Bundle)', description: 'Stainless steel rods, 1m length, bundle of 10', category: Category.RawMaterials, quantityOnHand: 45, reorderLevel: 20, unitPrice: 89.50 },
  { id: 'P10009', name: 'Copper Wire Spool', description: 'Insulated copper wire, 100m spool', category: Category.RawMaterials, quantityOnHand: 12, reorderLevel: 15, unitPrice: 124.00 },
  { id: 'P10010', name: 'Widget Assembly Kit', description: 'Pre-assembled widget kit ready for shipping', category: Category.FinishedGoods, quantityOnHand: 60, reorderLevel: 25, unitPrice: 45.00 },
  { id: 'P10011', name: 'Sensor Module v2', description: 'IoT sensor module with WiFi connectivity', category: Category.FinishedGoods, quantityOnHand: 0, reorderLevel: 10, unitPrice: 34.99 },
  { id: 'P10012', name: 'Packaging Tape', description: 'Heavy-duty packaging tape, 6 rolls', category: Category.Other, quantityOnHand: 80, reorderLevel: 40, unitPrice: 15.99 }
];
