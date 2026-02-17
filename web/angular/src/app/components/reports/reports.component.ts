import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { InventoryService } from '../../services/inventory.service';
import { UtilService } from '../../services/util.service';
import { AuthService } from '../../services/auth.service';
import { Permission } from '../../models/user.model';

type ReportType = 'stock' | 'lowstock' | 'valuation' | 'category';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatSelectModule, MatFormFieldModule, MatButtonModule, MatTableModule, MatIconModule, FormsModule],
  template: `
    <h2>Inventory Reports</h2>

    <mat-card>
      <mat-card-content>
        <div class="report-controls">
          <mat-form-field appearance="outline">
            <mat-label>Report Type</mat-label>
            <mat-select [(ngModel)]="selectedReport">
              <mat-option value="stock">Stock Summary</mat-option>
              <mat-option value="lowstock">Low Stock Alert</mat-option>
              <mat-option value="valuation">Inventory Valuation</mat-option>
              <mat-option value="category">Category Breakdown</mat-option>
            </mat-select>
          </mat-form-field>

          <button mat-raised-button color="primary" (click)="onGenerate()">
            <mat-icon>assessment</mat-icon> Generate
          </button>

          @if (generated() && authService.hasPermission(Permission.ExportCsv)) {
            <button mat-raised-button (click)="onExport()">
              <mat-icon>download</mat-icon> Export CSV
            </button>
          }
        </div>

        @if (generated()) {
          @switch (selectedReport) {
            @case ('stock') {
              <table mat-table [dataSource]="stockData" class="full-width">
                <ng-container matColumnDef="product"><th mat-header-cell *matHeaderCellDef>Product</th><td mat-cell *matCellDef="let r">{{ r.product }}</td></ng-container>
                <ng-container matColumnDef="category"><th mat-header-cell *matHeaderCellDef>Category</th><td mat-cell *matCellDef="let r">{{ r.category }}</td></ng-container>
                <ng-container matColumnDef="quantity"><th mat-header-cell *matHeaderCellDef>Qty</th><td mat-cell *matCellDef="let r">{{ r.quantity }}</td></ng-container>
                <ng-container matColumnDef="status"><th mat-header-cell *matHeaderCellDef>Status</th><td mat-cell *matCellDef="let r">{{ r.status }}</td></ng-container>
                <tr mat-header-row *matHeaderRowDef="['product','category','quantity','status']"></tr>
                <tr mat-row *matRowDef="let row; columns: ['product','category','quantity','status']"></tr>
              </table>
            }
            @case ('lowstock') {
              <table mat-table [dataSource]="lowStockData" class="full-width">
                <ng-container matColumnDef="product"><th mat-header-cell *matHeaderCellDef>Product</th><td mat-cell *matCellDef="let r">{{ r.product }}</td></ng-container>
                <ng-container matColumnDef="quantityOnHand"><th mat-header-cell *matHeaderCellDef>Qty On Hand</th><td mat-cell *matCellDef="let r">{{ r.quantityOnHand }}</td></ng-container>
                <ng-container matColumnDef="reorderLevel"><th mat-header-cell *matHeaderCellDef>Reorder Level</th><td mat-cell *matCellDef="let r">{{ r.reorderLevel }}</td></ng-container>
                <ng-container matColumnDef="deficit"><th mat-header-cell *matHeaderCellDef>Deficit</th><td mat-cell *matCellDef="let r">{{ r.deficit }}</td></ng-container>
                <tr mat-header-row *matHeaderRowDef="['product','quantityOnHand','reorderLevel','deficit']"></tr>
                <tr mat-row *matRowDef="let row; columns: ['product','quantityOnHand','reorderLevel','deficit']"></tr>
              </table>
            }
            @case ('valuation') {
              <table mat-table [dataSource]="valuationData" class="full-width">
                <ng-container matColumnDef="product"><th mat-header-cell *matHeaderCellDef>Product</th><td mat-cell *matCellDef="let r">{{ r.product }}</td></ng-container>
                <ng-container matColumnDef="quantity"><th mat-header-cell *matHeaderCellDef>Qty</th><td mat-cell *matCellDef="let r">{{ r.quantity }}</td></ng-container>
                <ng-container matColumnDef="unitPrice"><th mat-header-cell *matHeaderCellDef>Unit Price</th><td mat-cell *matCellDef="let r">{{ utilService.formatCurrency(r.unitPrice) }}</td></ng-container>
                <ng-container matColumnDef="totalValue"><th mat-header-cell *matHeaderCellDef>Total Value</th><td mat-cell *matCellDef="let r">{{ utilService.formatCurrency(r.totalValue) }}</td></ng-container>
                <tr mat-header-row *matHeaderRowDef="['product','quantity','unitPrice','totalValue']"></tr>
                <tr mat-row *matRowDef="let row; columns: ['product','quantity','unitPrice','totalValue']"></tr>
              </table>
            }
            @case ('category') {
              <table mat-table [dataSource]="categoryData" class="full-width">
                <ng-container matColumnDef="category"><th mat-header-cell *matHeaderCellDef>Category</th><td mat-cell *matCellDef="let r">{{ r.category }}</td></ng-container>
                <ng-container matColumnDef="productCount"><th mat-header-cell *matHeaderCellDef>Product Count</th><td mat-cell *matCellDef="let r">{{ r.productCount }}</td></ng-container>
                <ng-container matColumnDef="totalQuantity"><th mat-header-cell *matHeaderCellDef>Total Qty</th><td mat-cell *matCellDef="let r">{{ r.totalQuantity }}</td></ng-container>
                <ng-container matColumnDef="totalValue"><th mat-header-cell *matHeaderCellDef>Total Value</th><td mat-cell *matCellDef="let r">{{ utilService.formatCurrency(r.totalValue) }}</td></ng-container>
                <tr mat-header-row *matHeaderRowDef="['category','productCount','totalQuantity','totalValue']"></tr>
                <tr mat-row *matRowDef="let row; columns: ['category','productCount','totalQuantity','totalValue']"></tr>
              </table>
            }
          }
        }
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .report-controls { display: flex; align-items: center; gap: 16px; margin-bottom: 16px; flex-wrap: wrap; }
    .full-width { width: 100%; }
  `]
})
export class ReportsComponent {
  Permission = Permission;
  selectedReport: ReportType = 'stock';
  generated = signal(false);

  stockData: any[] = [];
  lowStockData: any[] = [];
  valuationData: any[] = [];
  categoryData: any[] = [];

  constructor(
    private inventoryService: InventoryService,
    public utilService: UtilService,
    public authService: AuthService
  ) {}

  onGenerate(): void {
    switch (this.selectedReport) {
      case 'stock':
        this.stockData = this.inventoryService.getStockSummary();
        break;
      case 'lowstock':
        this.lowStockData = this.inventoryService.getLowStockReport();
        break;
      case 'valuation':
        this.valuationData = this.inventoryService.getValuationReport();
        break;
      case 'category':
        this.categoryData = this.inventoryService.getCategorySummary();
        break;
    }
    this.generated.set(true);
  }

  onExport(): void {
    let headers: string[] = [];
    let rows: string[][] = [];

    switch (this.selectedReport) {
      case 'stock':
        headers = ['Product', 'Category', 'Qty', 'Status'];
        rows = this.stockData.map(r => [r.product, r.category, String(r.quantity), r.status]);
        break;
      case 'lowstock':
        headers = ['Product', 'Qty On Hand', 'Reorder Level', 'Deficit'];
        rows = this.lowStockData.map(r => [r.product, String(r.quantityOnHand), String(r.reorderLevel), String(r.deficit)]);
        break;
      case 'valuation':
        headers = ['Product', 'Qty', 'Unit Price', 'Total Value'];
        rows = this.valuationData.map(r => [r.product, String(r.quantity), String(r.unitPrice), String(r.totalValue)]);
        break;
      case 'category':
        headers = ['Category', 'Product Count', 'Total Qty', 'Total Value'];
        rows = this.categoryData.map(r => [r.category, String(r.productCount), String(r.totalQuantity), String(r.totalValue)]);
        break;
    }

    this.utilService.exportToCsv(headers, rows, `inventory_${this.selectedReport}`);
  }
}
