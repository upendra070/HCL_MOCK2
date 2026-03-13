import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@environments/environment';
import { ApiResponse, Customer, CustomerRegister, CustomerLogin } from '../models/models';

@Injectable({ providedIn: 'root' })
export class CustomerService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/customer`;

  register(dto: CustomerRegister): Observable<ApiResponse<Customer>> {
    return this.http.post<ApiResponse<Customer>>(`${this.apiUrl}/register`, dto);
  }

  login(dto: CustomerLogin): Observable<ApiResponse<Customer>> {
    return this.http.post<ApiResponse<Customer>>(`${this.apiUrl}/login`, dto);
  }

  getById(id: number): Observable<ApiResponse<Customer>> {
    return this.http.get<ApiResponse<Customer>>(`${this.apiUrl}/${id}`);
  }

  getOrderHistory(customerId: number): Observable<ApiResponse<any[]>> {
    return this.http.get<ApiResponse<any[]>>(`${this.apiUrl}/${customerId}/orders`);
  }

  saveCustomerId(id: number): void {
    localStorage.setItem('customer_id', id.toString());
  }

  getCustomerId(): number | null {
    const id = localStorage.getItem('customer_id');
    return id ? parseInt(id, 10) : null;
  }

  isLoggedIn(): boolean {
    return this.getCustomerId() !== null;
  }

  logout(): void {
    localStorage.removeItem('customer_id');
  }
}
