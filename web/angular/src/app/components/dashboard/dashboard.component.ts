import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatSortModule, Sort } from '@angular/material/sort';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { InventoryService } from '../../services/inventory.service';
import { UtilService } from '../../services/util.service';
import { Product, StockStatus } from '../../models/product.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatSortModule, MatCardModule, MatChipsModule, MatIconModule, MatButtonModule],
  template: `
    <h2>Dashboard</h2>

    <div class="summary-cards">
      <mat-card>
        <mat-card-content>
          <div class="stat-value">{{ totalProducts() }}</div>
          <div class="stat-label">Total Products</div>
        </mat-card-content>
      </mat-card>
      <mat-card>
        <mat-card-content>
          <div class="stat-value warn">{{ lowStockCount() }}</div>
          <div class="stat-label">Low Stock Items</div>
        </mat-card-content>
      </mat-card>
      <mat-card>
        <mat-card-content>
          <div class="stat-value accent">{{ outOfStockCount() }}</div>
          <div class="stat-label">Out of Stock</div>
        </mat-card-content>
      </mat-card>
      <mat-card>
        <mat-card-content>
          <div class="stat-value">{{ totalValuation() }}</div>
          <div class="stat-label">Total Valuation</div>
        </mat-card-content>
      </mat-card>
    </div>

    <mat-card class="table-card">
      <mat-card-content>
        <table mat-table [dataSource]="products()" matSort (matSortChange)="sortData($event)" class="full-width">
          <ng-container matColumnDef="id">
            <th mat-header-cell *matHeaderCellDef mat-sort-header>Product ID</th>
            <td mat-cell *matCellDef="let p">{{ p.id }}</td>
          </ng-container>

          <ng-container matColumnDef="name">
            <th mat-header-cell *matHeaderCellDef mat-sort-header>Name</th>
            <td mat-cell *matCellDef="let p">{{ p.name }}</td>
          </ng-container>

          <ng-container matColumnDef="category">
            <th mat-header-cell *matHeaderCellDef mat-sort-header>Category</th>
            <td mat-cell *matCellDef="let p">{{ p.category }}</td>
          </ng-container>

          <ng-container matColumnDef="quantityOnHand">
            <th mat-header-cell *matHeaderCellDef mat-sort-header>Qty On Hand</th>
            <td mat-cell *matCellDef="let p">{{ p.quantityOnHand }}</td>
          </ng-container>

          <ng-container matColumnDef="reorderLevel">
            <th mat-header-cell *matHeaderCellDef mat-sort-header>Reorder Level</th>
            <td mat-cell *matCellDef="let p">{{ p.reorderLevel }}</td>
          </ng-container>

          <ng-container matColumnDef="unitPrice">
            <th mat-header-cell *matHeaderCellDef mat-sort-header>Unit Price</th>
            <td mat-cell *matCellDef="let p">{{ utilService.formatCurrency(p.unitPrice) }}</td>
          </ng-container>

          <ng-container matColumnDef="status">
            <th mat-header-cell *matHeaderCellDef>Status</th>
            <td mat-cell *matCellDef="let p">
              <span class="status-badge" [class]="getStatusClass(p)">
                {{ getStatus(p) }}
              </span>
            </td>
          </ng-container>

          <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
          <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
        </table>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    h2 { margin-bottom: 16px; }
    .summary-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; margin-bottom: 24px; }
    .stat-value { font-size: 28px; font-weight: 700; color: #303f9f; }
    .stat-value.warn { color: #ff9800; }
    .stat-value.accent { color: #f44336; }
    .stat-label { font-size: 13px; color: #666; margin-top: 4px; }
    .table-card { overflow-x: auto; }
    .full-width { width: 100%; }
    .status-badge { padding: 4px 12px; border-radius: 12px; font-size: 12px; font-weight: 500; }
    .status-in-stock { background: #e8f5e9; color: #2e7d32; }
    .status-low-stock { background: #fff3e0; color: #e65100; }
    .status-out-of-stock { background: #ffebee; color: #c62828; }
  `]
})
export class DashboardComponent {
  displayedColumns = ['id', 'name', 'category', 'quantityOnHand', 'reorderLevel', 'unitPrice', 'status'];
  products = computed(() => this.inventoryService.getAll());
  totalProducts = computed(() => this.inventoryService.count());
  lowStockCount = computed(() => this.inventoryService.getAll().filter(p => p.quantityOnHand > 0 && p.quantityOnHand <= p.reorderLevel).length);
  outOfStockCount = computed(() => this.inventoryService.getAll().filter(p => p.quantityOnHand === 0).length);
  totalValuation = computed(() => this.utilService.formatCurrency(this.inventoryService.getTotalValuation()));

  constructor(
    private inventoryService: InventoryService,
    public utilService: UtilService
  ) {}

  getStatus(p: Product): string {
    return this.utilService.getStockStatus(p.quantityOnHand, p.reorderLevel);
  }

  getStatusClass(p: Product): string {
    const status = this.utilService.getStockStatus(p.quantityOnHand, p.reorderLevel);
    if (status === StockStatus.InStock) return 'status-in-stock';
    if (status === StockStatus.LowStock) return 'status-low-stock';
    return 'status-out-of-stock';
  }

  sortData(sort: Sort): void {
    // Sorting handled by MatSort directive
  }
}
