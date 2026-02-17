import { Injectable } from '@angular/core';
import { StockStatus } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class UtilService {
  formatCurrency(value: number): string {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(value);
  }

  getStockStatus(qty: number, reorderLevel: number): StockStatus {
    if (qty === 0) return StockStatus.OutOfStock;
    if (qty <= reorderLevel) return StockStatus.LowStock;
    return StockStatus.InStock;
  }

  generateId(): string {
    return 'P' + Math.floor(10000 + Math.random() * 90000).toString();
  }

  isValidNumber(value: string): boolean {
    const num = Number(value);
    return !isNaN(num) && num >= 0;
  }

  exportToCsv(headers: string[], rows: string[][], filename: string): void {
    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${filename}_${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
  }
}
