using System.ComponentModel.DataAnnotations;

namespace RestaurantOrderAPI.DTOs;

// ─── Customer DTOs ───
public class CustomerRegisterDto
{
    [Required] public string Name { get; set; } = string.Empty;
    [Required][EmailAddress] public string Email { get; set; } = string.Empty;
    [Required]
    [StringLength(10, MinimumLength = 10, ErrorMessage = "Phone number must be exactly 10 digits")]
    [RegularExpression(@"^\d{10}$", ErrorMessage = "Phone number must be exactly 10 digits")]
    public string Phone { get; set; } = string.Empty;
    [Required] public string Address { get; set; } = string.Empty;
    [Required]
    [MinLength(6, ErrorMessage = "Password must be at least 6 characters")]
    public string Password { get; set; } = string.Empty;
}

public class CustomerLoginDto
{
    [Required][EmailAddress] public string Email { get; set; } = string.Empty;
    [Required] public string Password { get; set; } = string.Empty;
}

public class CustomerDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Phone { get; set; } = string.Empty;
    public string Address { get; set; } = string.Empty;
    public DateTime CreatedAt { get; set; }
}

// ─── Admin DTOs ───
public class AdminLoginDto
{
    [Required][EmailAddress] public string Email { get; set; } = string.Empty;
    [Required] public string Password { get; set; } = string.Empty;
}

public class AdminLoginResponseDto
{
    public string Token { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public string Email { get; set; } = string.Empty;
    public string Role { get; set; } = string.Empty;
}

public class DashboardStatsDto
{
    public int TotalCustomers { get; set; }
    public int TotalOrders { get; set; }
    public int TotalMenuItems { get; set; }
    public int TotalCategories { get; set; }
    public decimal TotalRevenue { get; set; }
    public int PendingOrders { get; set; }
    public int CompletedOrders { get; set; }
}

// ─── Category DTOs ───
public class CategoryDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string? Description { get; set; }
}

public class CategoryCreateDto
{
    [Required] public string Name { get; set; } = string.Empty;
    public string? Description { get; set; }
}

public class CategoryUpdateDto
{
    [Required] public string Name { get; set; } = string.Empty;
    public string? Description { get; set; }
}

// ─── MenuItem DTOs ───
public class MenuItemDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public int CategoryId { get; set; }
    public string CategoryName { get; set; } = string.Empty;
    public decimal Price { get; set; }
    public string? Description { get; set; }
    public bool IsAvailable { get; set; }
}

public class MenuItemCreateDto
{
    [Required] public string Name { get; set; } = string.Empty;
    [Required] public int CategoryId { get; set; }
    [Required] public decimal Price { get; set; }
    public string? Description { get; set; }
    public bool IsAvailable { get; set; } = true;
}

public class MenuItemUpdateDto
{
    [Required] public string Name { get; set; } = string.Empty;
    [Required] public int CategoryId { get; set; }
    [Required] public decimal Price { get; set; }
    public string? Description { get; set; }
    public bool IsAvailable { get; set; }
}

// ─── Order DTOs ───
public class OrderDto
{
    public int Id { get; set; }
    public int CustomerId { get; set; }
    public string CustomerName { get; set; } = string.Empty;
    public DateTime OrderDate { get; set; }
    public decimal TotalAmount { get; set; }
    public string Status { get; set; } = string.Empty;
    public List<OrderItemDto> OrderItems { get; set; } = new();
}

public class OrderItemDto
{
    public int Id { get; set; }
    public int MenuItemId { get; set; }
    public string MenuItemName { get; set; } = string.Empty;
    public int Quantity { get; set; }
    public decimal Price { get; set; }
}

public class PlaceOrderDto
{
    [Required] public int CustomerId { get; set; }
    [Required] public List<PlaceOrderItemDto> Items { get; set; } = new();
}

public class PlaceOrderItemDto
{
    [Required] public int MenuItemId { get; set; }
    [Required] public int Quantity { get; set; }
}

public class UpdateOrderStatusDto
{
    [Required] public string Status { get; set; } = string.Empty;
}

// ─── Generic API Response ───
public class ApiResponse<T>
{
    public bool Success { get; set; }
    public string Message { get; set; } = string.Empty;
    public T? Data { get; set; }

    public static ApiResponse<T> SuccessResponse(T data, string message = "Success")
        => new() { Success = true, Message = message, Data = data };

    public static ApiResponse<T> FailResponse(string message)
        => new() { Success = false, Message = message };
}
