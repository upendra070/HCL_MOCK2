using RestaurantOrderAPI.DTOs;

namespace RestaurantOrderAPI.Interfaces;

public interface ICustomerService
{
    Task<ApiResponse<CustomerDto>> RegisterAsync(CustomerRegisterDto dto);
    Task<ApiResponse<CustomerDto>> LoginAsync(CustomerLoginDto dto);
    Task<ApiResponse<CustomerDto>> GetByIdAsync(int id);
    Task<ApiResponse<List<OrderDto>>> GetOrderHistoryAsync(int customerId);
}

public interface IAdminService
{
    Task<ApiResponse<AdminLoginResponseDto>> LoginAsync(AdminLoginDto dto);
    Task<ApiResponse<DashboardStatsDto>> GetDashboardStatsAsync();
}

public interface ICategoryService
{
    Task<ApiResponse<List<CategoryDto>>> GetAllAsync();
    Task<ApiResponse<CategoryDto>> AddAsync(CategoryCreateDto dto);
    Task<ApiResponse<CategoryDto>> UpdateAsync(int id, CategoryUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}

public interface IMenuItemService
{
    Task<ApiResponse<List<MenuItemDto>>> GetAllAsync();
    Task<ApiResponse<List<MenuItemDto>>> GetByCategoryAsync(int categoryId);
    Task<ApiResponse<MenuItemDto>> AddAsync(MenuItemCreateDto dto);
    Task<ApiResponse<MenuItemDto>> UpdateAsync(int id, MenuItemUpdateDto dto);
    Task<ApiResponse<bool>> DeleteAsync(int id);
}

public interface IOrderService
{
    Task<ApiResponse<OrderDto>> PlaceOrderAsync(PlaceOrderDto dto);
    Task<ApiResponse<OrderDto>> GetByIdAsync(int id);
    Task<ApiResponse<List<OrderDto>>> GetByCustomerAsync(int customerId);
    Task<ApiResponse<List<OrderDto>>> GetAllAsync();
    Task<ApiResponse<OrderDto>> UpdateStatusAsync(int id, UpdateOrderStatusDto dto);
}
