import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatBadgeModule } from '@angular/material/badge';
import { AuthService } from '../../../services/auth.service';
import { CartService } from '../../../services/cart.service';
import { CustomerService } from '../../../services/customer.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, MatToolbarModule, MatButtonModule, MatIconModule, MatBadgeModule],
  template: `
    <mat-toolbar color="primary">
      <span routerLink="/menu" style="cursor:pointer">Restaurant</span>
      <span class="spacer"></span>

      <a mat-button routerLink="/menu" routerLinkActive="active">Menu</a>
      <a mat-button routerLink="/cart" routerLinkActive="active">
        <mat-icon [matBadge]="cartCount()" matBadgeColor="warn" matBadgeSize="small"
                  [matBadgeHidden]="cartCount() === 0">shopping_cart</mat-icon>
        Cart
      </a>
      <a mat-button routerLink="/order-history" routerLinkActive="active">My Orders</a>

      @if (customerService.isLoggedIn()) {
        <button mat-button (click)="customerLogout()">
          <mat-icon>logout</mat-icon> Logout
        </button>
      } @else {
        <a mat-button routerLink="/login" routerLinkActive="active">Login</a>
        <a mat-button routerLink="/register" routerLinkActive="active">Register</a>
      }

      @if (authService.isLoggedIn()) {
        <a mat-button routerLink="/admin/dashboard" routerLinkActive="active">Dashboard</a>
        <a mat-button routerLink="/admin/categories" routerLinkActive="active">Categories</a>
        <a mat-button routerLink="/admin/menu-items" routerLinkActive="active">Menu Items</a>
        <a mat-button routerLink="/admin/orders" routerLinkActive="active">Orders</a>
        <button mat-button (click)="authService.logout()">Admin Logout</button>
      } @else {
        <a mat-button routerLink="/admin/login" routerLinkActive="active">Admin</a>
      }
    </mat-toolbar>
  `,
  styles: [`
    .spacer { flex: 1 1 auto; }
    .active { background: rgba(255,255,255,.15); }
    mat-toolbar { position: sticky; top: 0; z-index: 1000; }
  `]
})
export class NavbarComponent {
  authService = inject(AuthService);
  customerService = inject(CustomerService);
  private cartService = inject(CartService);

  cartCount(): number {
    return this.cartService.getItemCount();
  }

  customerLogout(): void {
    this.customerService.logout();
    this.cartService.clearCart();
  }
}
