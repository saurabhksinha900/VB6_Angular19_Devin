import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { InventoryService } from '../../services/inventory.service';
import { AuthService } from '../../services/auth.service';
import { Product, Category } from '../../models/product.model';
import { Permission } from '../../models/user.model';
import { UtilService } from '../../services/util.service';
import { ConfirmDialogComponent } from '../shared/confirm-dialog.component';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [
    CommonModule, FormsModule, MatCardModule, MatFormFieldModule, MatInputModule,
    MatSelectModule, MatButtonModule, MatIconModule, MatTableModule, MatDialogModule, MatSnackBarModule
  ],
  template: `
    <h2>Product Management</h2>

    <div class="product-layout">
      <mat-card class="form-card">
        <mat-card-header>
          <mat-card-title>{{ isEditing() ? 'Edit Product' : 'New Product' }}</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <form (ngSubmit)="onSave()" class="product-form">
            @if (isEditing()) {
              <mat-form-field appearance="outline" class="full-width">
                <mat-label>Product ID</mat-label>
                <input matInput [value]="formData.id" disabled>
              </mat-form-field>
            }

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Product Name</mat-label>
              <input matInput [(ngModel)]="formData.name" name="name" required>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Description</mat-label>
              <textarea matInput [(ngModel)]="formData.description" name="description" rows="3"></textarea>
            </mat-form-field>

            <mat-form-field appearance="outline" class="full-width">
              <mat-label>Category</mat-label>
              <mat-select [(ngModel)]="formData.category" name="category" required>
                @for (cat of categories; track cat) {
                  <mat-option [value]="cat">{{ cat }}</mat-option>
                }
              </mat-select>
            </mat-form-field>

            <div class="form-row">
              <mat-form-field appearance="outline">
                <mat-label>Qty On Hand</mat-label>
                <input matInput type="number" [(ngModel)]="formData.quantityOnHand" name="quantityOnHand" min="0" required>
              </mat-form-field>

              <mat-form-field appearance="outline">
                <mat-label>Reorder Level</mat-label>
                <input matInput type="number" [(ngModel)]="formData.reorderLevel" name="reorderLevel" min="0" required>
              </mat-form-field>

              <mat-form-field appearance="outline">
                <mat-label>Unit Price ($)</mat-label>
                <input matInput type="number" [(ngModel)]="formData.unitPrice" name="unitPrice" min="0" step="0.01" required>
              </mat-form-field>
            </div>

            <div class="form-actions">
              @if (authService.hasPermission(Permission.CreateProduct)) {
                <button mat-raised-button color="primary" type="submit">
                  <mat-icon>save</mat-icon> {{ isEditing() ? 'Update' : 'Save' }}
                </button>
              }
              <button mat-button type="button" (click)="onNew()">
                <mat-icon>add</mat-icon> New
              </button>
              @if (isEditing() && authService.hasPermission(Permission.DeleteProduct)) {
                <button mat-raised-button color="warn" type="button" (click)="onDelete()">
                  <mat-icon>delete</mat-icon> Delete
                </button>
              }
            </div>
          </form>
        </mat-card-content>
      </mat-card>

      <mat-card class="table-card">
        <mat-card-header>
          <mat-card-title>Product List</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <table mat-table [dataSource]="inventoryService.getAll()" class="full-width">
            <ng-container matColumnDef="name">
              <th mat-header-cell *matHeaderCellDef>Name</th>
              <td mat-cell *matCellDef="let p">{{ p.name }}</td>
            </ng-container>

            <ng-container matColumnDef="category">
              <th mat-header-cell *matHeaderCellDef>Category</th>
              <td mat-cell *matCellDef="let p">{{ p.category }}</td>
            </ng-container>

            <ng-container matColumnDef="quantityOnHand">
              <th mat-header-cell *matHeaderCellDef>Qty</th>
              <td mat-cell *matCellDef="let p">{{ p.quantityOnHand }}</td>
            </ng-container>

            <ng-container matColumnDef="unitPrice">
              <th mat-header-cell *matHeaderCellDef>Price</th>
              <td mat-cell *matCellDef="let p">{{ utilService.formatCurrency(p.unitPrice) }}</td>
            </ng-container>

            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef>Actions</th>
              <td mat-cell *matCellDef="let p">
                <button mat-icon-button color="primary" (click)="onEdit(p)" matTooltip="Edit">
                  <mat-icon>edit</mat-icon>
                </button>
              </td>
            </ng-container>

            <tr mat-header-row *matHeaderRowDef="tableColumns"></tr>
            <tr mat-row *matRowDef="let row; columns: tableColumns;" 
                [class.selected-row]="row.id === formData.id"></tr>
          </table>
        </mat-card-content>
      </mat-card>
    </div>
  `,
  styles: [`
    .product-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
    .product-form { display: flex; flex-direction: column; gap: 4px; }
    .full-width { width: 100%; }
    .form-row { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 12px; }
    .form-actions { display: flex; gap: 8px; margin-top: 8px; }
    .table-card { overflow-x: auto; }
    .selected-row { background: #e8eaf6; }
    @media (max-width: 960px) {
      .product-layout { grid-template-columns: 1fr; }
      .form-row { grid-template-columns: 1fr; }
    }
  `]
})
export class ProductFormComponent {
  Permission = Permission;
  categories = Object.values(Category);
  tableColumns = ['name', 'category', 'quantityOnHand', 'unitPrice', 'actions'];
  isEditing = signal(false);

  formData: Partial<Product> & { name: string; description: string; category: Category; quantityOnHand: number; reorderLevel: number; unitPrice: number } = {
    id: '',
    name: '',
    description: '',
    category: Category.Electronics,
    quantityOnHand: 0,
    reorderLevel: 0,
    unitPrice: 0
  };

  constructor(
    public inventoryService: InventoryService,
    public authService: AuthService,
    public utilService: UtilService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  onNew(): void {
    this.formData = { id: '', name: '', description: '', category: Category.Electronics, quantityOnHand: 0, reorderLevel: 0, unitPrice: 0 };
    this.isEditing.set(false);
  }

  onEdit(product: Product): void {
    this.formData = { ...product };
    this.isEditing.set(true);
  }

  onSave(): void {
    if (!this.formData.name.trim()) {
      this.snackBar.open('Product name is required.', 'OK', { duration: 3000 });
      return;
    }

    if (this.isEditing() && this.formData.id) {
      this.inventoryService.update(this.formData.id, this.formData);
      this.snackBar.open('Product updated.', 'OK', { duration: 3000 });
    } else {
      this.inventoryService.create({
        name: this.formData.name,
        description: this.formData.description,
        category: this.formData.category,
        quantityOnHand: this.formData.quantityOnHand,
        reorderLevel: this.formData.reorderLevel,
        unitPrice: this.formData.unitPrice
      });
      this.snackBar.open('Product added.', 'OK', { duration: 3000 });
    }
    this.onNew();
  }

  onDelete(): void {
    if (!this.formData.id) return;
    const ref = this.dialog.open(ConfirmDialogComponent, {
      data: { title: 'Delete Product', message: `Delete "${this.formData.name}"?` }
    });
    ref.afterClosed().subscribe(confirmed => {
      if (confirmed && this.formData.id) {
        this.inventoryService.delete(this.formData.id);
        this.snackBar.open('Product deleted.', 'OK', { duration: 3000 });
        this.onNew();
      }
    });
  }
}
