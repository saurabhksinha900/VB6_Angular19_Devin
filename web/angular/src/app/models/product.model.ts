export enum Category {
  Electronics = 'Electronics',
  OfficeSupplies = 'Office Supplies',
  Furniture = 'Furniture',
  RawMaterials = 'Raw Materials',
  FinishedGoods = 'Finished Goods',
  Other = 'Other'
}

export enum StockStatus {
  InStock = 'In Stock',
  LowStock = 'Low Stock',
  OutOfStock = 'Out of Stock'
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: Category;
  quantityOnHand: number;
  reorderLevel: number;
  unitPrice: number;
}
