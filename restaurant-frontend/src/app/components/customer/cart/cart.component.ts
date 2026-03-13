import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatDividerModule } from '@angular/material/divider';
import { CartService } from '../../../services/cart.service';
import { OrderService } from '../../../services/order.service';
import { CustomerService } from '../../../services/customer.service';
import { CartItem, PlaceOrder } from '../../../models/models';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, MatSnackBarModule, MatDividerModule],
  template: `
    <div class="page-header">
      <h1>Shopping Cart</h1>
    </div>

    @if (cartItems.length === 0) {
      <mat-card>
        <mat-card-content class="text-center">
          <mat-icon style="font-size:48px;width:48px;height:48px;color:#ccc">shopping_cart</mat-icon>
          <p>Your cart is empty</p>
          <button mat-raised-button color="primary" (click)="router.navigate(['/menu'])">Browse Menu</button>
        </mat-card-content>
      </mat-card>
    } @else {
      <mat-card>
        <mat-card-content>
          @for (item of cartItems; track item.menuItem.id) {
            <div class="cart-item">
              <div class="item-info">
                <h3>{{ item.menuItem.name }}</h3>
                <p>{{ item.menuItem.price | currency:'INR':'symbol':'1.2-2' }} each</p>
              </div>
              <div class="item-actions">
                <button mat-icon-button (click)="updateQuantity(item.menuItem.id, item.quantity - 1)">
                  <mat-icon>remove</mat-icon>
                </button>
                <span class="quantity">{{ item.quantity }}</span>
                <button mat-icon-button (click)="updateQuantity(item.menuItem.id, item.quantity + 1)">
                  <mat-icon>add</mat-icon>
                </button>
                <span class="item-total">{{ item.menuItem.price * item.quantity | currency:'INR':'symbol':'1.2-2' }}</span>
                <button mat-icon-button color="warn" (click)="removeItem(item.menuItem.id)">
                  <mat-icon>delete</mat-icon>
                </button>
              </div>
            </div>
            <mat-divider></mat-divider>
          }

          <div class="cart-total">
            <h2>Total: {{ cartService.getTotal() | currency:'INR':'symbol':'1.2-2' }}</h2>
          </div>

          <div class="cart-actions">
            <button mat-button color="warn" (click)="cartService.clearCart(); loadCart()">Clear Cart</button>
            <button mat-raised-button color="primary" (click)="placeOrder()">Place Order</button>
          </div>
        </mat-card-content>
      </mat-card>
    }
  `,
  styles: [`
    .cart-item { display: flex; justify-content: space-between; align-items: center; padding: 12px 0; }
    .item-actions { display: flex; align-items: center; gap: 8px; }
    .quantity { font-size: 18px; font-weight: 500; min-width: 30px; text-align: center; }
    .item-total { font-weight: 500; min-width: 80px; text-align: right; }
    .cart-total { text-align: right; padding: 16px 0; }
    .cart-actions { display: flex; justify-content: flex-end; gap: 12px; }
  `]
})
export class CartComponent {
  cartService = inject(CartService);
  private orderService = inject(OrderService);
  private customerService = inject(CustomerService);
  private snackBar = inject(MatSnackBar);
  router = inject(Router);

  cartItems: CartItem[] = [];

  ngOnInit(): void {
    this.loadCart();
    this.cartService.cart$.subscribe(() => this.loadCart());
  }

  loadCart(): void {
    this.cartItems = this.cartService.getItems();
  }

  updateQuantity(menuItemId: number, quantity: number): void {
    this.cartService.updateQuantity(menuItemId, quantity);
  }

  removeItem(menuItemId: number): void {
    this.cartService.removeFromCart(menuItemId);
  }

  placeOrder(): void {
    const customerId = this.customerService.getCustomerId();
    if (!customerId) {
      this.snackBar.open('Please register first to place an order', 'Register', {
        duration: 4000, panelClass: ['error-snackbar']
      }).onAction().subscribe(() => this.router.navigate(['/register']));
      return;
    }

    const order: PlaceOrder = {
      customerId,
      items: this.cartItems.map(i => ({
        menuItemId: i.menuItem.id,
        quantity: i.quantity
      }))
    };

    this.orderService.placeOrder(order).subscribe({
      next: res => {
        if (res.success) {
          this.cartService.clearCart();
          this.snackBar.open('Order placed successfully!', 'OK', {
            duration: 3000, panelClass: ['success-snackbar']
          });
          this.router.navigate(['/order-history']);
        } else {
          this.snackBar.open(res.message, 'OK', { duration: 3000, panelClass: ['error-snackbar'] });
        }
      },
      error: () => {
        this.snackBar.open('Failed to place order', 'OK', { duration: 3000, panelClass: ['error-snackbar'] });
      }
    });
  }
}
