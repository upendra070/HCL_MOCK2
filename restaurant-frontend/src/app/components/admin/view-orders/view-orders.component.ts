import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatTableModule } from '@angular/material/table';
import { MatChipsModule } from '@angular/material/chips';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatExpansionModule } from '@angular/material/expansion';
import { OrderService } from '../../../services/order.service';
import { Order } from '../../../models/models';

@Component({
  selector: 'app-view-orders',
  standalone: true,
  imports: [CommonModule, FormsModule, MatCardModule, MatButtonModule, MatIconModule, MatSelectModule, MatFormFieldModule, MatTableModule, MatChipsModule, MatSnackBarModule, MatExpansionModule],
  template: `
    <div class="page-header">
      <h1>Manage Orders</h1>
    </div>

    <mat-accordion>
      @for (order of orders; track order.id) {
        <mat-expansion-panel>
          <mat-expansion-panel-header>
            <mat-panel-title>
              Order #{{ order.id }} - {{ order.customerName }}
            </mat-panel-title>
            <mat-panel-description>
              {{ order.orderDate | date:'medium' }} |
              {{ order.totalAmount | currency:'INR':'symbol':'1.2-2' }} |
              <span [class]="'status-text status-' + order.status.toLowerCase()">{{ order.status }}</span>
            </mat-panel-description>
          </mat-expansion-panel-header>

          <table class="order-detail-table">
            <thead>
              <tr><th>Item</th><th>Qty</th><th>Price</th><th>Total</th></tr>
            </thead>
            <tbody>
              @for (item of order.orderItems; track item.id) {
                <tr>
                  <td>{{ item.menuItemName }}</td>
                  <td>{{ item.quantity }}</td>
                  <td>{{ item.price | currency:'INR':'symbol':'1.2-2' }}</td>
                  <td>{{ item.price * item.quantity | currency:'INR':'symbol':'1.2-2' }}</td>
                </tr>
              }
            </tbody>
          </table>

          <div class="status-update">
            <mat-form-field appearance="outline">
              <mat-label>Update Status</mat-label>
              <mat-select [(ngModel)]="order.status" (selectionChange)="updateStatus(order.id, order.status)">
                <mat-option value="Pending">Pending</mat-option>
                <mat-option value="Preparing">Preparing</mat-option>
                <mat-option value="Completed">Completed</mat-option>
                <mat-option value="Cancelled">Cancelled</mat-option>
              </mat-select>
            </mat-form-field>
          </div>
        </mat-expansion-panel>
      }
    </mat-accordion>

    @if (orders.length === 0) {
      <mat-card>
        <mat-card-content class="text-center">
          <p>No orders found.</p>
        </mat-card-content>
      </mat-card>
    }
  `,
  styles: [`
    .order-detail-table { width: 100%; border-collapse: collapse; margin: 12px 0; }
    .order-detail-table th, .order-detail-table td { padding: 8px 12px; text-align: left; border-bottom: 1px solid #eee; }
    .order-detail-table th { font-weight: 500; color: #666; }
    .status-update { margin-top: 12px; }
    .status-text { font-weight: 500; }
    .status-pending { color: #e65100; }
    .status-preparing { color: #1565c0; }
    .status-completed { color: #2e7d32; }
    .status-cancelled { color: #c62828; }
  `]
})
export class ViewOrdersComponent implements OnInit {
  private orderService = inject(OrderService);
  private snackBar = inject(MatSnackBar);

  orders: Order[] = [];

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    this.orderService.getAll().subscribe(res => {
      if (res.success) this.orders = res.data;
    });
  }

  updateStatus(orderId: number, status: string): void {
    this.orderService.updateStatus(orderId, { status }).subscribe({
      next: res => {
        if (res.success) {
          this.snackBar.open('Order status updated', 'OK', { duration: 2000, panelClass: ['success-snackbar'] });
        }
      },
      error: () => {
        this.snackBar.open('Failed to update status', 'OK', { duration: 3000, panelClass: ['error-snackbar'] });
      }
    });
  }
}
