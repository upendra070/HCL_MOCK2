import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MenuService } from '../../../services/menu.service';
import { CategoryService } from '../../../services/category.service';
import { CartService } from '../../../services/cart.service';
import { MenuItem, Category } from '../../../models/models';

@Component({
  selector: 'app-menu-list',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, MatChipsModule, MatSnackBarModule, MatProgressSpinnerModule],
  template: `
    <div class="page-header">
      <h1>Our Menu</h1>
    </div>

    <!-- Category Filter -->
    <div class="category-filter mb-16">
      <mat-chip-listbox>
        <mat-chip-option [selected]="selectedCategory === 0" (click)="filterByCategory(0)">
          All
        </mat-chip-option>
        @for (cat of categories; track cat.id) {
          <mat-chip-option [selected]="selectedCategory === cat.id" (click)="filterByCategory(cat.id)">
            {{ cat.name }}
          </mat-chip-option>
        }
      </mat-chip-listbox>
    </div>

    @if (loading) {
      <div class="text-center mt-16">
        <mat-spinner diameter="40" style="margin: 0 auto"></mat-spinner>
      </div>
    } @else {
      <div class="card-grid">
        @for (item of filteredItems; track item.id) {
          <mat-card>
            <mat-card-header>
              <mat-card-title>{{ item.name }}</mat-card-title>
              <mat-card-subtitle>{{ item.categoryName }}</mat-card-subtitle>
            </mat-card-header>
            <mat-card-content>
              <p>{{ item.description }}</p>
              <p class="price">{{ item.price | currency:'INR':'symbol':'1.2-2' }}</p>
              @if (!item.isAvailable) {
                <p class="unavailable">Currently Unavailable</p>
              }
            </mat-card-content>
            <mat-card-actions>
              <button mat-raised-button color="primary" [disabled]="!item.isAvailable" (click)="addToCart(item)">
                <mat-icon>add_shopping_cart</mat-icon> Add to Cart
              </button>
            </mat-card-actions>
          </mat-card>
        }
      </div>
    }
  `,
  styles: [`
    .category-filter { padding: 8px 0; }
    .price { font-size: 20px; font-weight: 500; color: #1976d2; margin-top: 8px; }
    .unavailable { color: #f44336; font-weight: 500; }
    mat-card { display: flex; flex-direction: column; }
    mat-card-content { flex: 1; }
    mat-card-actions { padding: 8px 16px 16px; }
  `]
})
export class MenuListComponent implements OnInit {
  private menuService = inject(MenuService);
  private categoryService = inject(CategoryService);
  private cartService = inject(CartService);
  private snackBar = inject(MatSnackBar);

  menuItems: MenuItem[] = [];
  filteredItems: MenuItem[] = [];
  categories: Category[] = [];
  selectedCategory = 0;
  loading = true;

  ngOnInit(): void {
    this.loadCategories();
    this.loadMenuItems();
  }

  loadCategories(): void {
    this.categoryService.getAll().subscribe(res => {
      if (res.success) this.categories = res.data;
    });
  }

  loadMenuItems(): void {
    this.loading = true;
    this.menuService.getAll().subscribe({
      next: res => {
        if (res.success) {
          this.menuItems = res.data;
          this.filteredItems = res.data;
        }
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  filterByCategory(categoryId: number): void {
    this.selectedCategory = categoryId;
    if (categoryId === 0) {
      this.filteredItems = this.menuItems;
    } else {
      this.filteredItems = this.menuItems.filter(i => i.categoryId === categoryId);
    }
  }

  addToCart(item: MenuItem): void {
    this.cartService.addToCart(item);
    this.snackBar.open(`${item.name} added to cart`, 'OK', {
      duration: 2000,
      panelClass: ['success-snackbar']
    });
  }
}
