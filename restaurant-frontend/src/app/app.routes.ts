import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'menu', pathMatch: 'full' },

  // Customer routes
  { path: 'menu', loadComponent: () => import('./components/customer/menu-list/menu-list.component').then(m => m.MenuListComponent) },
  { path: 'cart', loadComponent: () => import('./components/customer/cart/cart.component').then(m => m.CartComponent) },
  { path: 'order-history', loadComponent: () => import('./components/customer/order-history/order-history.component').then(m => m.OrderHistoryComponent) },
  { path: 'register', loadComponent: () => import('./components/customer/register/register.component').then(m => m.RegisterComponent) },
  { path: 'login', loadComponent: () => import('./components/customer/login/login.component').then(m => m.LoginComponent) },

  // Admin routes
  { path: 'admin/login', loadComponent: () => import('./components/admin/admin-login/admin-login.component').then(m => m.AdminLoginComponent) },
  {
    path: 'admin',
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', loadComponent: () => import('./components/admin/dashboard/dashboard.component').then(m => m.DashboardComponent) },
      { path: 'categories', loadComponent: () => import('./components/admin/manage-categories/manage-categories.component').then(m => m.ManageCategoriesComponent) },
      { path: 'menu-items', loadComponent: () => import('./components/admin/manage-menu-items/manage-menu-items.component').then(m => m.ManageMenuItemsComponent) },
      { path: 'orders', loadComponent: () => import('./components/admin/view-orders/view-orders.component').then(m => m.ViewOrdersComponent) },
    ]
  },

  { path: '**', redirectTo: 'menu' }
];
