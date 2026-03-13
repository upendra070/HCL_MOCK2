import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem, MenuItem } from '../models/models';

@Injectable({ providedIn: 'root' })
export class CartService {
  private items: CartItem[] = [];
  private cartSubject = new BehaviorSubject<CartItem[]>([]);
  cart$ = this.cartSubject.asObservable();

  addToCart(menuItem: MenuItem): void {
    const existing = this.items.find(i => i.menuItem.id === menuItem.id);
    if (existing) {
      existing.quantity++;
    } else {
      this.items.push({ menuItem, quantity: 1 });
    }
    this.cartSubject.next([...this.items]);
  }

  removeFromCart(menuItemId: number): void {
    this.items = this.items.filter(i => i.menuItem.id !== menuItemId);
    this.cartSubject.next([...this.items]);
  }

  updateQuantity(menuItemId: number, quantity: number): void {
    const item = this.items.find(i => i.menuItem.id === menuItemId);
    if (item) {
      item.quantity = quantity;
      if (item.quantity <= 0) {
        this.removeFromCart(menuItemId);
        return;
      }
    }
    this.cartSubject.next([...this.items]);
  }

  getItems(): CartItem[] {
    return [...this.items];
  }

  getItemCount(): number {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  }

  getTotal(): number {
    return this.items.reduce((total, item) => total + (item.menuItem.price * item.quantity), 0);
  }

  clearCart(): void {
    this.items = [];
    this.cartSubject.next([]);
  }
}
