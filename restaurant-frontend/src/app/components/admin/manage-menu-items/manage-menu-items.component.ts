import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatTableModule } from '@angular/material/table';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MenuService } from '../../../services/menu.service';
import { CategoryService } from '../../../services/category.service';
import { MenuItem, MenuItemCreate, Category } from '../../../models/models';

@Component({
  selector: 'app-manage-menu-items',
  standalone: true,
  imports: [CommonModule, FormsModule, MatCardModule, MatButtonModule, MatIconModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatSlideToggleModule, MatTableModule, MatSnackBarModule],
  template: `
    <div class="page-header" style="display:flex;justify-content:space-between;align-items:center">
      <h1>Manage Menu Items</h1>
      <button mat-raised-button color="primary" (click)="showForm = !showForm">
        <mat-icon>{{ showForm ? 'close' : 'add' }}</mat-icon>
        {{ showForm ? 'Cancel' : 'Add Menu Item' }}
      </button>
    </div>

    @if (showForm) {
      <mat-card class="mb-16">
        <mat-card-content>
          <h3>{{ editingId ? 'Edit Menu Item' : 'Add Menu Item' }}</h3>
          <form (ngSubmit)="onSubmit()" #menuForm="ngForm">
            <mat-form-field class="full-width" appearance="outline">
              <mat-label>Name</mat-label>
              <input matInput [(ngModel)]="formData.name" name="name" required>
            </mat-form-field>

            <mat-form-field class="full-width" appearance="outline">
              <mat-label>Category</mat-label>
              <mat-select [(ngModel)]="formData.categoryId" name="categoryId" required>
                @for (cat of categories; track cat.id) {
                  <mat-option [value]="cat.id">{{ cat.name }}</mat-option>
                }
              </mat-select>
            </mat-form-field>

            <mat-form-field class="full-width" appearance="outline">
              <mat-label>Price</mat-label>
              <input matInput type="number" [(ngModel)]="formData.price" name="price" required min="0" step="0.01">
            </mat-form-field>

            <mat-form-field class="full-width" appearance="outline">
              <mat-label>Description</mat-label>
              <textarea matInput [(ngModel)]="formData.description" name="description" rows="2"></textarea>
            </mat-form-field>

            <div class="mb-16">
              <mat-slide-toggle [(ngModel)]="formData.isAvailable" name="isAvailable">
                Available
              </mat-slide-toggle>
            </div>

            <button mat-raised-button color="primary" type="submit" [disabled]="!menuForm.valid">
              {{ editingId ? 'Update' : 'Create' }}
            </button>
          </form>
        </mat-card-content>
      </mat-card>
    }

    <table mat-table [dataSource]="menuItems" class="full-width">
      <ng-container matColumnDef="id">
        <th mat-header-cell *matHeaderCellDef>ID</th>
        <td mat-cell *matCellDef="let m">{{ m.id }}</td>
      </ng-container>
      <ng-container matColumnDef="name">
        <th mat-header-cell *matHeaderCellDef>Name</th>
        <td mat-cell *matCellDef="let m">{{ m.name }}</td>
      </ng-container>
      <ng-container matColumnDef="category">
        <th mat-header-cell *matHeaderCellDef>Category</th>
        <td mat-cell *matCellDef="let m">{{ m.categoryName }}</td>
      </ng-container>
      <ng-container matColumnDef="price">
        <th mat-header-cell *matHeaderCellDef>Price</th>
        <td mat-cell *matCellDef="let m">{{ m.price | currency:'INR':'symbol':'1.2-2' }}</td>
      </ng-container>
      <ng-container matColumnDef="available">
        <th mat-header-cell *matHeaderCellDef>Available</th>
        <td mat-cell *matCellDef="let m">{{ m.isAvailable ? 'Yes' : 'No' }}</td>
      </ng-container>
      <ng-container matColumnDef="actions">
        <th mat-header-cell *matHeaderCellDef>Actions</th>
        <td mat-cell *matCellDef="let m">
          <button mat-icon-button color="primary" (click)="onEdit(m)"><mat-icon>edit</mat-icon></button>
          <button mat-icon-button color="warn" (click)="onDelete(m.id)"><mat-icon>delete</mat-icon></button>
        </td>
      </ng-container>

      <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
      <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
    </table>
  `
})
export class ManageMenuItemsComponent implements OnInit {
  private menuService = inject(MenuService);
  private categoryService = inject(CategoryService);
  private snackBar = inject(MatSnackBar);

  menuItems: MenuItem[] = [];
  categories: Category[] = [];
  displayedColumns = ['id', 'name', 'category', 'price', 'available', 'actions'];
  showForm = false;
  editingId: number | null = null;
  formData: MenuItemCreate = { name: '', categoryId: 0, price: 0, description: '', isAvailable: true };

  ngOnInit(): void {
    this.loadMenuItems();
    this.loadCategories();
  }

  loadMenuItems(): void {
    this.menuService.getAll().subscribe(res => {
      if (res.success) this.menuItems = res.data;
    });
  }

  loadCategories(): void {
    this.categoryService.getAll().subscribe(res => {
      if (res.success) this.categories = res.data;
    });
  }

  onSubmit(): void {
    if (this.editingId) {
      this.menuService.update(this.editingId, this.formData).subscribe(res => {
        if (res.success) {
          this.snackBar.open('Menu item updated', 'OK', { duration: 2000, panelClass: ['success-snackbar'] });
          this.resetForm();
          this.loadMenuItems();
        }
      });
    } else {
      this.menuService.add(this.formData).subscribe(res => {
        if (res.success) {
          this.snackBar.open('Menu item created', 'OK', { duration: 2000, panelClass: ['success-snackbar'] });
          this.resetForm();
          this.loadMenuItems();
        }
      });
    }
  }

  onEdit(item: MenuItem): void {
    this.editingId = item.id;
    this.formData = {
      name: item.name,
      categoryId: item.categoryId,
      price: item.price,
      description: item.description,
      isAvailable: item.isAvailable
    };
    this.showForm = true;
  }

  onDelete(id: number): void {
    if (confirm('Are you sure you want to delete this menu item?')) {
      this.menuService.delete(id).subscribe(res => {
        if (res.success) {
          this.snackBar.open('Menu item deleted', 'OK', { duration: 2000, panelClass: ['success-snackbar'] });
          this.loadMenuItems();
        }
      });
    }
  }

  resetForm(): void {
    this.formData = { name: '', categoryId: 0, price: 0, description: '', isAvailable: true };
    this.editingId = null;
    this.showForm = false;
  }
}
