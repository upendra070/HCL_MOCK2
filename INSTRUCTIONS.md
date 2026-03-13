# Restaurant Order Management System

## Project Structure

```
HCL_MOCK2/
├── Database/
│   └── RestaurantDB.sql              # MySQL database script
├── RestaurantOrderAPI/                # ASP.NET Core Web API
│   ├── Controllers/
│   │   ├── AdminController.cs
│   │   ├── CategoryController.cs
│   │   ├── CustomerController.cs
│   │   ├── MenuItemController.cs
│   │   └── OrderController.cs
│   ├── Data/
│   │   └── RestaurantDbContext.cs
│   ├── DTOs/
│   │   └── Dtos.cs
│   ├── Interfaces/
│   │   ├── IGenericRepository.cs
│   │   ├── IAdminRepository.cs
│   │   ├── ICategoryRepository.cs
│   │   ├── ICustomerRepository.cs
│   │   ├── IMenuItemRepository.cs
│   │   ├── IOrderRepository.cs
│   │   └── IServices.cs
│   ├── Middleware/
│   │   └── GlobalExceptionHandlerMiddleware.cs
│   ├── Models/
│   │   ├── Admin.cs
│   │   ├── Category.cs
│   │   ├── Customer.cs
│   │   ├── MenuItem.cs
│   │   ├── Order.cs
│   │   └── OrderItem.cs
│   ├── Repositories/
│   │   ├── GenericRepository.cs
│   │   ├── AdminRepository.cs
│   │   ├── CategoryRepository.cs
│   │   ├── CustomerRepository.cs
│   │   ├── MenuItemRepository.cs
│   │   └── OrderRepository.cs
│   ├── Services/
│   │   ├── AdminService.cs
│   │   ├── CategoryService.cs
│   │   ├── CustomerService.cs
│   │   ├── MenuItemService.cs
│   │   └── OrderService.cs
│   ├── Properties/
│   │   └── launchSettings.json
│   ├── Program.cs
│   ├── appsettings.json
│   ├── appsettings.Development.json
│   └── RestaurantOrderAPI.csproj
└── restaurant-frontend/               # Angular Frontend
    ├── src/
    │   ├── app/
    │   │   ├── components/
    │   │   │   ├── admin/
    │   │   │   │   ├── admin-login/
    │   │   │   │   ├── dashboard/
    │   │   │   │   ├── manage-categories/
    │   │   │   │   ├── manage-menu-items/
    │   │   │   │   └── view-orders/
    │   │   │   ├── customer/
    │   │   │   │   ├── cart/
    │   │   │   │   ├── menu-list/
    │   │   │   │   ├── order-history/
    │   │   │   │   └── register/
    │   │   │   └── shared/
    │   │   │       └── navbar/
    │   │   ├── guards/
    │   │   │   └── auth.guard.ts
    │   │   ├── interceptors/
    │   │   │   └── auth.interceptor.ts
    │   │   ├── models/
    │   │   │   └── models.ts
    │   │   ├── services/
    │   │   │   ├── auth.service.ts
    │   │   │   ├── cart.service.ts
    │   │   │   ├── category.service.ts
    │   │   │   ├── customer.service.ts
    │   │   │   ├── menu.service.ts
    │   │   │   └── order.service.ts
    │   │   ├── app.component.ts
    │   │   ├── app.config.ts
    │   │   └── app.routes.ts
    │   ├── environments/
    │   ├── index.html
    │   ├── main.ts
    │   └── styles.scss
    ├── angular.json
    ├── package.json
    └── tsconfig.json
```

---

## Prerequisites

- **Node.js** (v18+) and npm
- **.NET 8 SDK**
- **MySQL Server** (v8.0+)
- **Angular CLI**: `npm install -g @angular/cli`

---

## Steps to Run the Project Locally

### 1. Setup MySQL Database

Open MySQL Workbench or terminal and run:

```sql
source Database/RestaurantDB.sql
```

Or copy-paste the contents of `Database/RestaurantDB.sql` into your MySQL client.

**Important**: Update the seed admin password. You can generate a BCrypt hash for your password using an online tool or run a quick script. The default admin credentials to set up:

- Email: `admin@restaurant.com`
- Password: `Admin@123`

To generate the correct hash, run this after the API is running or use a BCrypt generator.

### 2. Configure Backend Connection String

Edit `RestaurantOrderAPI/appsettings.json` and update the connection string:

```json
"ConnectionStrings": {
    "DefaultConnection": "server=localhost;database=RestaurantDB;user=root;password=YOUR_MYSQL_PASSWORD"
}
```

Also update the JWT secret key if desired:

```json
"Jwt": {
    "Key": "YourSuperSecretKeyForJwtTokenGeneration2024!@#$%",
    "Issuer": "RestaurantOrderAPI",
    "Audience": "RestaurantOrderClient",
    "ExpiryInMinutes": 60
}
```

### 3. Run the Backend API

```bash
cd RestaurantOrderAPI
dotnet restore
dotnet run
```

The API will be available at:
- HTTPS: `https://localhost:7200`
- Swagger UI: `https://localhost:7200/swagger`

### 4. Setup and Run Angular Frontend

```bash
cd restaurant-frontend
npm install
ng serve
```

The frontend will be available at: `http://localhost:4200`

---

## Database First Scaffolding (Reference)

If you need to regenerate models from the database:

```bash
cd RestaurantOrderAPI

dotnet ef dbcontext scaffold "server=localhost;database=RestaurantDB;user=root;password=YOUR_PASSWORD" Pomelo.EntityFrameworkCore.MySql -OutputDir Models -Context RestaurantDbContext -Force
```

Or in Package Manager Console (Visual Studio):

```powershell
Scaffold-DbContext "server=localhost;database=RestaurantDB;user=root;password=YOUR_PASSWORD" Pomelo.EntityFrameworkCore.MySql -OutputDir Models -Context RestaurantDbContext -Force
```

---

## Seeding Admin with Correct Password

After starting the API for the first time, you can create a proper admin by running this SQL with a valid BCrypt hash:

```sql
-- Generate BCrypt hash for "Admin@123" using the API or online tool
-- Then update the admin record:
UPDATE Admins SET Password = '$2a$11$...' WHERE Email = 'admin@restaurant.com';
```

Or add a seed endpoint (one-time use) or use the `BCrypt.Net.BCrypt.HashPassword("Admin@123")` method in a console app.

---

## API Endpoints Summary

| Method | Endpoint                          | Auth   | Description              |
|--------|-----------------------------------|--------|--------------------------|
| POST   | /api/customer/register            | No     | Register customer        |
| GET    | /api/customer/{id}                | No     | Get customer details     |
| GET    | /api/customer/{id}/orders         | No     | Get order history        |
| POST   | /api/admin/login                  | No     | Admin login              |
| GET    | /api/admin/dashboard              | Admin  | Dashboard statistics     |
| GET    | /api/category                     | No     | Get all categories       |
| POST   | /api/category                     | Admin  | Add category             |
| PUT    | /api/category/{id}                | Admin  | Update category          |
| DELETE | /api/category/{id}                | Admin  | Delete category          |
| GET    | /api/menuitem                     | No     | Get all menu items       |
| GET    | /api/menuitem/category/{id}       | No     | Get items by category    |
| POST   | /api/menuitem                     | Admin  | Add menu item            |
| PUT    | /api/menuitem/{id}                | Admin  | Update menu item         |
| DELETE | /api/menuitem/{id}                | Admin  | Delete menu item         |
| POST   | /api/order                        | No     | Place order              |
| GET    | /api/order/{id}                   | No     | Get order by ID          |
| GET    | /api/order/customer/{customerId}  | No     | Get orders by customer   |
| GET    | /api/order                        | Admin  | Get all orders           |
| PUT    | /api/order/{id}/status            | Admin  | Update order status      |

---

## NuGet Packages (Backend)

| Package                                         | Version |
|--------------------------------------------------|---------|
| Microsoft.AspNetCore.Authentication.JwtBearer    | 8.0.0   |
| Microsoft.EntityFrameworkCore                    | 8.0.0   |
| Microsoft.EntityFrameworkCore.Design             | 8.0.0   |
| Microsoft.EntityFrameworkCore.Tools              | 8.0.0   |
| Pomelo.EntityFrameworkCore.MySql                 | 8.0.0   |
| BCrypt.Net-Next                                  | 4.0.3   |
| Swashbuckle.AspNetCore                           | 6.5.0   |

## Angular Dependencies (Frontend)

| Package                    | Version |
|----------------------------|---------|
| @angular/core              | ^18.0.0 |
| @angular/material          | ^18.0.0 |
| @angular/cdk               | ^18.0.0 |
| @angular/forms             | ^18.0.0 |
| @angular/router            | ^18.0.0 |
| rxjs                       | ~7.8.0  |

---

## Architecture Highlights

- **Repository Pattern**: Generic repository with specific implementations for each entity
- **Service Layer**: Business logic separated from controllers
- **Dependency Injection**: All services and repositories registered in DI container
- **DTOs**: Clean API responses separate from database models
- **JWT Authentication**: Admin routes protected with Bearer token authentication
- **Global Exception Handling**: Middleware catches unhandled exceptions
- **Swagger**: Full API documentation with JWT support
- **Angular Route Guards**: Admin routes protected on the frontend
- **HTTP Interceptor**: Automatically attaches JWT token to outgoing requests
- **Standalone Components**: Modern Angular architecture using standalone components
- **Lazy Loading**: Routes use lazy-loaded components for better performance
