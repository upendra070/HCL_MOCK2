import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { OrderService } from '../../../services/order.service';
import { CustomerService } from '../../../services/customer.service';
import { Order } from '../../../models/models';

@Component({
  selector: 'app-order-history',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatChipsModule, MatProgressSpinnerModule],
  template: `
    <div class="page-header">
      <h1>My Orders</h1>
    </div>

    @if (!customerId) {
      <mat-card>
        <mat-card-content class="text-center">
          <p>Please register to view your order history.</p>
        </mat-card-content>
      </mat-card>
    } @else if (loading) {
      <div class="text-center mt-16">
        <mat-spinner diameter="40" style="margin: 0 auto"></mat-spinner>
      </div>
    } @else if (orders.length === 0) {
      <mat-card>
        <mat-card-content class="text-center">
          <p>No orders found.</p>
        </mat-card-content>
      </mat-card>
    } @else {
      @for (order of orders; track order.id) {
        <mat-card class="mb-16">
          <mat-card-header>
            <mat-card-title>Order #{{ order.id }}</mat-card-title>
            <mat-card-subtitle>{{ order.orderDate | date:'medium' }}</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <div class="order-status">
              <mat-chip-set>
                <mat-chip [class]="'status-' + order.status.toLowerCase()">
                  {{ order.status }}
                </mat-chip>
              </mat-chip-set>
            </div>
            <table class="order-items-table">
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
            <div class="order-total">
              <strong>Total: {{ order.totalAmount | currency:'INR':'symbol':'1.2-2' }}</strong>
            </div>
          </mat-card-content>
        </mat-card>
      }
    }
  `,
  styles: [`
    .order-items-table { width: 100%; border-collapse: collapse; margin: 12px 0; }
    .order-items-table th, .order-items-table td { padding: 8px 12px; text-align: left; border-bottom: 1px solid #eee; }
    .order-items-table th { font-weight: 500; color: #666; }
    .order-total { text-align: right; font-size: 18px; padding: 8px 0; }
    .order-status { margin: 8px 0; }
    .status-pending { background-color: #fff3e0 !important; color: #e65100 !important; }
    .status-preparing { background-color: #e3f2fd !important; color: #1565c0 !important; }
    .status-completed { background-color: #e8f5e9 !important; color: #2e7d32 !important; }
    .status-cancelled { background-color: #ffebee !important; color: #c62828 !important; }
  `]
})
export class OrderHistoryComponent implements OnInit {
  private orderService = inject(OrderService);
  private customerService = inject(CustomerService);

  orders: Order[] = [];
  loading = false;
  customerId: number | null = null;

  ngOnInit(): void {
    this.customerId = this.customerService.getCustomerId();
    if (this.customerId) {
      this.loadOrders();
    }
  }

  loadOrders(): void {
    this.loading = true;
    this.orderService.getByCustomer(this.customerId!).subscribe({
      next: res => {
        if (res.success) this.orders = res.data;
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }
}
