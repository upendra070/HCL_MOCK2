// ─── API Response ───
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

// ─── Customer ───
export interface Customer {
  id: number;
  name: string;
  email: string;
  phone: string;
  address: string;
  createdAt: string;
}

export interface CustomerRegister {
  name: string;
  email: string;
  phone: string;
  address: string;
  password: string;
}

export interface CustomerLogin {
  email: string;
  password: string;
}

// ─── Admin ───
export interface AdminLogin {
  email: string;
  password: string;
}

export interface AdminLoginResponse {
  token: string;
  name: string;
  email: string;
  role: string;
}

export interface DashboardStats {
  totalCustomers: number;
  totalOrders: number;
  totalMenuItems: number;
  totalCategories: number;
  totalRevenue: number;
  pendingOrders: number;
  completedOrders: number;
}

// ─── Category ───
export interface Category {
  id: number;
  name: string;
  description: string;
}

export interface CategoryCreate {
  name: string;
  description: string;
}

// ─── MenuItem ───
export interface MenuItem {
  id: number;
  name: string;
  categoryId: number;
  categoryName: string;
  price: number;
  description: string;
  isAvailable: boolean;
}

export interface MenuItemCreate {
  name: string;
  categoryId: number;
  price: number;
  description: string;
  isAvailable: boolean;
}

// ─── Order ───
export interface Order {
  id: number;
  customerId: number;
  customerName: string;
  orderDate: string;
  totalAmount: number;
  status: string;
  orderItems: OrderItem[];
}

export interface OrderItem {
  id: number;
  menuItemId: number;
  menuItemName: string;
  quantity: number;
  price: number;
}

export interface PlaceOrder {
  customerId: number;
  items: PlaceOrderItem[];
}

export interface PlaceOrderItem {
  menuItemId: number;
  quantity: number;
}

export interface UpdateOrderStatus {
  status: string;
}

// ─── Cart ───
export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
}
