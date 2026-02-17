import { StockStatus } from './product.model';

export interface StockSummaryRow {
  product: string;
  category: string;
  quantity: number;
  status: StockStatus;
}

export interface LowStockRow {
  product: string;
  quantityOnHand: number;
  reorderLevel: number;
  deficit: number;
}

export interface ValuationRow {
  product: string;
  quantity: number;
  unitPrice: number;
  totalValue: number;
}

export interface CategorySummary {
  category: string;
  productCount: number;
  totalQuantity: number;
  totalValue: number;
}
