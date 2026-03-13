import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { CustomerService } from '../../../services/customer.service';
import { CustomerLogin } from '../../../models/models';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSnackBarModule],
  template: `
    <div class="page-header">
      <h1>Customer Login</h1>
    </div>

    <mat-card style="max-width: 500px; margin: 0 auto;">
      <mat-card-content>
        <form (ngSubmit)="onSubmit()" #loginForm="ngForm">
          <mat-form-field class="full-width" appearance="outline">
            <mat-label>Email</mat-label>
            <input matInput type="email" [(ngModel)]="credentials.email" name="email" required email>
            <mat-error>Please enter a valid email</mat-error>
          </mat-form-field>

          <mat-form-field class="full-width" appearance="outline">
            <mat-label>Password</mat-label>
            <input matInput type="password" [(ngModel)]="credentials.password" name="password" required minlength="6">
            <mat-error>Password is required (min 6 characters)</mat-error>
          </mat-form-field>

          <button mat-raised-button color="primary" type="submit" class="full-width" [disabled]="!loginForm.valid">
            Login
          </button>

          <div class="register-link">
            <p>Don't have an account? <a routerLink="/register">Register here</a></p>
          </div>
        </form>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .register-link { text-align: center; margin-top: 16px; }
    .register-link a { color: #1976d2; text-decoration: none; }
    .register-link a:hover { text-decoration: underline; }
  `]
})
export class LoginComponent {
  private customerService = inject(CustomerService);
  private snackBar = inject(MatSnackBar);
  private router = inject(Router);

  credentials: CustomerLogin = { email: '', password: '' };

  onSubmit(): void {
    this.customerService.login(this.credentials).subscribe({
      next: res => {
        if (res.success) {
          this.customerService.saveCustomerId(res.data.id);
          this.snackBar.open('Login successful!', 'OK', {
            duration: 3000, panelClass: ['success-snackbar']
          });
          this.router.navigate(['/menu']);
        } else {
          this.snackBar.open(res.message, 'OK', { duration: 3000, panelClass: ['error-snackbar'] });
        }
      },
      error: err => {
        const msg = err.error?.message || 'Login failed';
        this.snackBar.open(msg, 'OK', { duration: 3000, panelClass: ['error-snackbar'] });
      }
    });
  }
}
