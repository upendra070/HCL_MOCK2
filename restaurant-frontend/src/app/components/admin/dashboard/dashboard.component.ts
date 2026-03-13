import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AuthService } from '../../../services/auth.service';
import { DashboardStats } from '../../../models/models';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatProgressSpinnerModule],
  template: `
    <div class="page-header">
      <h1>Admin Dashboard</h1>
    </div>

    @if (loading) {
      <div class="text-center mt-16">
        <mat-spinner diameter="40" style="margin: 0 auto"></mat-spinner>
      </div>
    } @else if (stats) {
      <div class="stats-grid">
        <mat-card class="stat-card">
          <mat-icon>people</mat-icon>
          <div class="stat-value">{{ stats.totalCustomers }}</div>
          <div class="stat-label">Total Customers</div>
        </mat-card>

        <mat-card class="stat-card">
          <mat-icon>receipt_long</mat-icon>
          <div class="stat-value">{{ stats.totalOrders }}</div>
          <div class="stat-label">Total Orders</div>
        </mat-card>

        <mat-card class="stat-card">
          <mat-icon>restaurant_menu</mat-icon>
          <div class="stat-value">{{ stats.totalMenuItems }}</div>
          <div class="stat-label">Menu Items</div>
        </mat-card>

        <mat-card class="stat-card">
          <mat-icon>category</mat-icon>
          <div class="stat-value">{{ stats.totalCategories }}</div>
          <div class="stat-label">Categories</div>
        </mat-card>

        <mat-card class="stat-card revenue">
          <mat-icon>currency_rupee</mat-icon>
          <div class="stat-value">{{ stats.totalRevenue | currency:'INR':'symbol':'1.2-2' }}</div>
          <div class="stat-label">Total Revenue</div>
        </mat-card>

        <mat-card class="stat-card pending">
          <mat-icon>pending_actions</mat-icon>
          <div class="stat-value">{{ stats.pendingOrders }}</div>
          <div class="stat-label">Pending Orders</div>
        </mat-card>

        <mat-card class="stat-card completed">
          <mat-icon>check_circle</mat-icon>
          <div class="stat-value">{{ stats.completedOrders }}</div>
          <div class="stat-label">Completed Orders</div>
        </mat-card>
      </div>
    }
  `,
  styles: [`
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
      gap: 20px;
    }
    .stat-card {
      text-align: center;
      padding: 24px;
      mat-icon { font-size: 40px; width: 40px; height: 40px; color: #1976d2; }
    }
    .stat-value { font-size: 32px; font-weight: 700; margin: 8px 0 4px; }
    .stat-label { color: #666; font-size: 14px; }
    .revenue .stat-value { color: #2e7d32; }
    .pending .stat-value { color: #e65100; }
    .completed .stat-value { color: #1565c0; }
  `]
})
export class DashboardComponent implements OnInit {
  private authService = inject(AuthService);

  stats: DashboardStats | null = null;
  loading = true;

  ngOnInit(): void {
    this.authService.getDashboardStats().subscribe({
      next: res => {
        if (res.success) this.stats = res.data;
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }
}
