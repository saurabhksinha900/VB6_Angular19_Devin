import { Injectable, signal, computed } from '@angular/core';
import { Product, Category, StockStatus } from '../models/product.model';
import { StockSummaryRow, LowStockRow, ValuationRow, CategorySummary } from '../models/report.model';
import { SEED_PRODUCTS } from '../data/seed-data';
import { STORAGE_KEYS } from '../constants/constants';
import { UtilService } from './util.service';

@Injectable({ providedIn: 'root' })
export class InventoryService {
  private productsSignal = signal<Product[]>([]);

  readonly products = this.productsSignal.asReadonly();
  readonly count = computed(() => this.productsSignal().length);

  constructor(private utilService: UtilService) {
    this.initialize();
  }

  private initialize(): void {
    const initialized = localStorage.getItem(STORAGE_KEYS.INITIALIZED);
    if (!initialized) {
      this.productsSignal.set([...SEED_PRODUCTS]);
      this.persist();
      localStorage.setItem(STORAGE_KEYS.INITIALIZED, 'true');
    } else {
      this.loadFromStorage();
    }
  }

  private loadFromStorage(): void {
    const stored = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    if (stored) {
      try {
        this.productsSignal.set(JSON.parse(stored));
      } catch {
        this.productsSignal.set([...SEED_PRODUCTS]);
        this.persist();
      }
    }
  }

  private persist(): void {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(this.productsSignal()));
  }

  getAll(): Product[] {
    return this.productsSignal();
  }

  getById(id: string): Product | undefined {
    return this.productsSignal().find(p => p.id === id);
  }

  create(product: Omit<Product, 'id'>): Product {
    const newProduct: Product = {
      ...product,
      id: this.utilService.generateId()
    };
    this.productsSignal.update(products => [...products, newProduct]);
    this.persist();
    return newProduct;
  }

  update(id: string, changes: Partial<Product>): Product | undefined {
    let updated: Product | undefined;
    this.productsSignal.update(products =>
      products.map(p => {
        if (p.id === id) {
          updated = { ...p, ...changes, id };
          return updated;
        }
        return p;
      })
    );
    this.persist();
    return updated;
  }

  delete(id: string): boolean {
    const before = this.productsSignal().length;
    this.productsSignal.update(products => products.filter(p => p.id !== id));
    this.persist();
    return this.productsSignal().length < before;
  }

  getLowStockProducts(): Product[] {
    return this.productsSignal().filter(
      p => p.quantityOnHand <= p.reorderLevel
    );
  }

  getTotalValuation(): number {
    return this.productsSignal().reduce(
      (sum, p) => sum + p.quantityOnHand * p.unitPrice, 0
    );
  }

  getStockSummary(): StockSummaryRow[] {
    return this.productsSignal().map(p => ({
      product: p.name,
      category: p.category,
      quantity: p.quantityOnHand,
      status: this.utilService.getStockStatus(p.quantityOnHand, p.reorderLevel)
    }));
  }

  getLowStockReport(): LowStockRow[] {
    return this.getLowStockProducts().map(p => ({
      product: p.name,
      quantityOnHand: p.quantityOnHand,
      reorderLevel: p.reorderLevel,
      deficit: p.reorderLevel - p.quantityOnHand
    }));
  }

  getValuationReport(): ValuationRow[] {
    return this.productsSignal().map(p => ({
      product: p.name,
      quantity: p.quantityOnHand,
      unitPrice: p.unitPrice,
      totalValue: p.quantityOnHand * p.unitPrice
    }));
  }

  getCategorySummary(): CategorySummary[] {
    const map = new Map<string, CategorySummary>();
    for (const p of this.productsSignal()) {
      const existing = map.get(p.category);
      if (existing) {
        existing.productCount++;
        existing.totalQuantity += p.quantityOnHand;
        existing.totalValue += p.quantityOnHand * p.unitPrice;
      } else {
        map.set(p.category, {
          category: p.category,
          productCount: 1,
          totalQuantity: p.quantityOnHand,
          totalValue: p.quantityOnHand * p.unitPrice
        });
      }
    }
    return Array.from(map.values());
  }
}
