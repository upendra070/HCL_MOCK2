import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDialogModule } from '@angular/material/dialog';
import { CategoryService } from '../../../services/category.service';
import { Category, CategoryCreate } from '../../../models/models';

@Component({
  selector: 'app-manage-categories',
  standalone: true,
  imports: [CommonModule, FormsModule, MatCardModule, MatButtonModule, MatIconModule, MatFormFieldModule, MatInputModule, MatTableModule, MatSnackBarModule, MatDialogModule],
  template: `
    <div class="page-header" style="display:flex;justify-content:space-between;align-items:center">
      <h1>Manage Categories</h1>
      <button mat-raised-button color="primary" (click)="showForm = !showForm">
        <mat-icon>{{ showForm ? 'close' : 'add' }}</mat-icon>
        {{ showForm ? 'Cancel' : 'Add Category' }}
      </button>
    </div>

    @if (showForm) {
      <mat-card class="mb-16">
        <mat-card-content>
          <h3>{{ editingId ? 'Edit Category' : 'Add Category' }}</h3>
          <form (ngSubmit)="onSubmit()" #catForm="ngForm">
            <mat-form-field class="full-width" appearance="outline">
              <mat-label>Name</mat-label>
              <input matInput [(ngModel)]="formData.name" name="name" required>
            </mat-form-field>
            <mat-form-field class="full-width" appearance="outline">
              <mat-label>Description</mat-label>
              <textarea matInput [(ngModel)]="formData.description" name="description" rows="2"></textarea>
            </mat-form-field>
            <button mat-raised-button color="primary" type="submit" [disabled]="!catForm.valid">
              {{ editingId ? 'Update' : 'Create' }}
            </button>
          </form>
        </mat-card-content>
      </mat-card>
    }

    <table mat-table [dataSource]="categories" class="full-width">
      <ng-container matColumnDef="id">
        <th mat-header-cell *matHeaderCellDef>ID</th>
        <td mat-cell *matCellDef="let c">{{ c.id }}</td>
      </ng-container>
      <ng-container matColumnDef="name">
        <th mat-header-cell *matHeaderCellDef>Name</th>
        <td mat-cell *matCellDef="let c">{{ c.name }}</td>
      </ng-container>
      <ng-container matColumnDef="description">
        <th mat-header-cell *matHeaderCellDef>Description</th>
        <td mat-cell *matCellDef="let c">{{ c.description }}</td>
      </ng-container>
      <ng-container matColumnDef="actions">
        <th mat-header-cell *matHeaderCellDef>Actions</th>
        <td mat-cell *matCellDef="let c">
          <button mat-icon-button color="primary" (click)="onEdit(c)"><mat-icon>edit</mat-icon></button>
          <button mat-icon-button color="warn" (click)="onDelete(c.id)"><mat-icon>delete</mat-icon></button>
        </td>
      </ng-container>

      <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
      <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
    </table>
  `
})
export class ManageCategoriesComponent implements OnInit {
  private categoryService = inject(CategoryService);
  private snackBar = inject(MatSnackBar);

  categories: Category[] = [];
  displayedColumns = ['id', 'name', 'description', 'actions'];
  showForm = false;
  editingId: number | null = null;
  formData: CategoryCreate = { name: '', description: '' };

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    this.categoryService.getAll().subscribe(res => {
      if (res.success) this.categories = res.data;
    });
  }

  onSubmit(): void {
    if (this.editingId) {
      this.categoryService.update(this.editingId, this.formData).subscribe(res => {
        if (res.success) {
          this.snackBar.open('Category updated', 'OK', { duration: 2000, panelClass: ['success-snackbar'] });
          this.resetForm();
          this.loadCategories();
        }
      });
    } else {
      this.categoryService.add(this.formData).subscribe(res => {
        if (res.success) {
          this.snackBar.open('Category created', 'OK', { duration: 2000, panelClass: ['success-snackbar'] });
          this.resetForm();
          this.loadCategories();
        }
      });
    }
  }

  onEdit(category: Category): void {
    this.editingId = category.id;
    this.formData = { name: category.name, description: category.description };
    this.showForm = true;
  }

  onDelete(id: number): void {
    if (confirm('Are you sure you want to delete this category?')) {
      this.categoryService.delete(id).subscribe(res => {
        if (res.success) {
          this.snackBar.open('Category deleted', 'OK', { duration: 2000, panelClass: ['success-snackbar'] });
          this.loadCategories();
        }
      });
    }
  }

  resetForm(): void {
    this.formData = { name: '', description: '' };
    this.editingId = null;
    this.showForm = false;
  }
}
