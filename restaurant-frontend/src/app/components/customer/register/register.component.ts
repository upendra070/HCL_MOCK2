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
import { CustomerRegister } from '../../../models/models';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSnackBarModule],
  template: `
    <div class="page-header">
      <h1>Customer Registration</h1>
    </div>

    <mat-card style="max-width: 500px; margin: 0 auto;">
      <mat-card-content>
        <form (ngSubmit)="onSubmit()" #registerForm="ngForm">
          <mat-form-field class="full-width" appearance="outline">
            <mat-label>Name</mat-label>
            <input matInput [(ngModel)]="customer.name" name="name" required>
          </mat-form-field>

          <mat-form-field class="full-width" appearance="outline">
            <mat-label>Email</mat-label>
            <input matInput type="email" [(ngModel)]="customer.email" name="email" required email>
            <mat-error>Please enter a valid email</mat-error>
          </mat-form-field>

          <mat-form-field class="full-width" appearance="outline">
            <mat-label>Phone (10 digits)</mat-label>
            <input matInput [(ngModel)]="customer.phone" name="phone" required
                   pattern="^[0-9]{10}$" maxlength="10" minlength="10">
            <mat-hint>Enter exactly 10 digits</mat-hint>
            <mat-error>Phone must be exactly 10 digits</mat-error>
          </mat-form-field>

          <mat-form-field class="full-width" appearance="outline">
            <mat-label>Address</mat-label>
            <textarea matInput [(ngModel)]="customer.address" name="address" rows="3" required></textarea>
          </mat-form-field>

          <mat-form-field class="full-width" appearance="outline">
            <mat-label>Password</mat-label>
            <input matInput type="password" [(ngModel)]="customer.password" name="password" required minlength="6">
            <mat-hint>Minimum 6 characters</mat-hint>
            <mat-error>Password must be at least 6 characters</mat-error>
          </mat-form-field>

          <button mat-raised-button color="primary" type="submit" class="full-width" [disabled]="!registerForm.valid">
            Register
          </button>

          <div class="login-link">
            <p>Already have an account? <a routerLink="/login">Login here</a></p>
          </div>
        </form>
      </mat-card-content>
    </mat-card>
  `,
  styles: [`
    .login-link { text-align: center; margin-top: 16px; }
    .login-link a { color: #1976d2; text-decoration: none; }
    .login-link a:hover { text-decoration: underline; }
  `]
})
export class RegisterComponent {
  private customerService = inject(CustomerService);
  private snackBar = inject(MatSnackBar);
  private router = inject(Router);

  customer: CustomerRegister = { name: '', email: '', phone: '', address: '', password: '' };

  onSubmit(): void {
    this.customerService.register(this.customer).subscribe({
      next: res => {
        if (res.success) {
          this.customerService.saveCustomerId(res.data.id);
          this.snackBar.open('Registration successful!', 'OK', {
            duration: 3000, panelClass: ['success-snackbar']
          });
          this.router.navigate(['/menu']);
        } else {
          this.snackBar.open(res.message, 'OK', { duration: 3000, panelClass: ['error-snackbar'] });
        }
      },
      error: err => {
        const msg = err.error?.message || 'Registration failed';
        this.snackBar.open(msg, 'OK', { duration: 3000, panelClass: ['error-snackbar'] });
      }
    });
  }
}
