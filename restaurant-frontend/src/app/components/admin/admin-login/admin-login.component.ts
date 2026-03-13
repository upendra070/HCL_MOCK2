import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from '../../../services/auth.service';
import { AdminLogin } from '../../../models/models';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [CommonModule, FormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatSnackBarModule],
  template: `
    <div class="page-header">
      <h1>Admin Login</h1>
    </div>

    <mat-card style="max-width: 400px; margin: 0 auto;">
      <mat-card-content>
        <form (ngSubmit)="onLogin()" #loginForm="ngForm">
          <mat-form-field class="full-width" appearance="outline">
            <mat-label>Email</mat-label>
            <input matInput type="email" [(ngModel)]="credentials.email" name="email" required>
          </mat-form-field>

          <mat-form-field class="full-width" appearance="outline">
            <mat-label>Password</mat-label>
            <input matInput type="password" [(ngModel)]="credentials.password" name="password" required>
          </mat-form-field>

          <button mat-raised-button color="primary" type="submit" class="full-width" [disabled]="!loginForm.valid">
            Login
          </button>
        </form>
      </mat-card-content>
    </mat-card>
  `
})
export class AdminLoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);
  private snackBar = inject(MatSnackBar);

  credentials: AdminLogin = { email: '', password: '' };

  onLogin(): void {
    this.authService.login(this.credentials).subscribe({
      next: res => {
        if (res.success) {
          this.authService.saveToken(res.data.token);
          this.snackBar.open('Login successful', 'OK', { duration: 2000, panelClass: ['success-snackbar'] });
          this.router.navigate(['/admin/dashboard']);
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
