using RestaurantOrderAPI.DTOs;
using RestaurantOrderAPI.Interfaces;
using RestaurantOrderAPI.Models;

namespace RestaurantOrderAPI.Services;

public class OrderService : IOrderService
{
    private readonly IOrderRepository _orderRepo;
    private readonly IMenuItemRepository _menuItemRepo;
    private readonly ICustomerRepository _customerRepo;

    public OrderService(
        IOrderRepository orderRepo,
        IMenuItemRepository menuItemRepo,
        ICustomerRepository customerRepo)
    {
        _orderRepo = orderRepo;
        _menuItemRepo = menuItemRepo;
        _customerRepo = customerRepo;
    }

    public async Task<ApiResponse<OrderDto>> PlaceOrderAsync(PlaceOrderDto dto)
    {
        var customer = await _customerRepo.GetByIdAsync(dto.CustomerId);
        if (customer == null)
            return ApiResponse<OrderDto>.FailResponse("Customer not found.");

        var orderItems = new List<OrderItem>();
        decimal totalAmount = 0;

        foreach (var item in dto.Items)
        {
            var menuItem = await _menuItemRepo.GetByIdAsync(item.MenuItemId);
            if (menuItem == null)
                return ApiResponse<OrderDto>.FailResponse($"Menu item with ID {item.MenuItemId} not found.");

            if (!menuItem.IsAvailable)
                return ApiResponse<OrderDto>.FailResponse($"Menu item '{menuItem.Name}' is not available.");

            var itemTotal = menuItem.Price * item.Quantity;
            totalAmount += itemTotal;

            orderItems.Add(new OrderItem
            {
                MenuItemId = item.MenuItemId,
                Quantity = item.Quantity,
                Price = menuItem.Price
            });
        }

        var order = new Order
        {
            CustomerId = dto.CustomerId,
            OrderDate = DateTime.UtcNow,
            TotalAmount = totalAmount,
            Status = "Pending",
            OrderItems = orderItems
        };

        await _orderRepo.AddAsync(order);

        var created = await _orderRepo.GetOrderWithDetailsAsync(order.Id);
        return ApiResponse<OrderDto>.SuccessResponse(MapToDto(created!), "Order placed successfully.");
    }

    public async Task<ApiResponse<OrderDto>> GetByIdAsync(int id)
    {
        var order = await _orderRepo.GetOrderWithDetailsAsync(id);
        if (order == null)
            return ApiResponse<OrderDto>.FailResponse("Order not found.");

        return ApiResponse<OrderDto>.SuccessResponse(MapToDto(order));
    }

    public async Task<ApiResponse<List<OrderDto>>> GetByCustomerAsync(int customerId)
    {
        var orders = await _orderRepo.GetOrdersByCustomerAsync(customerId);
        var dtos = orders.Select(MapToDto).ToList();
        return ApiResponse<List<OrderDto>>.SuccessResponse(dtos);
    }

    public async Task<ApiResponse<List<OrderDto>>> GetAllAsync()
    {
        var orders = await _orderRepo.GetAllOrdersWithDetailsAsync();
        var dtos = orders.Select(MapToDto).ToList();
        return ApiResponse<List<OrderDto>>.SuccessResponse(dtos);
    }

    public async Task<ApiResponse<OrderDto>> UpdateStatusAsync(int id, UpdateOrderStatusDto dto)
    {
        var validStatuses = new[] { "Pending", "Preparing", "Completed", "Cancelled" };
        if (!validStatuses.Contains(dto.Status))
            return ApiResponse<OrderDto>.FailResponse("Invalid status. Must be: Pending, Preparing, Completed, or Cancelled.");

        var order = await _orderRepo.GetOrderWithDetailsAsync(id);
        if (order == null)
            return ApiResponse<OrderDto>.FailResponse("Order not found.");

        order.Status = dto.Status;
        await _orderRepo.UpdateAsync(order);

        return ApiResponse<OrderDto>.SuccessResponse(MapToDto(order), "Order status updated successfully.");
    }

    private static OrderDto MapToDto(Order o) => new()
    {
        Id = o.Id,
        CustomerId = o.CustomerId,
        CustomerName = o.Customer?.Name ?? "",
        OrderDate = o.OrderDate,
        TotalAmount = o.TotalAmount,
        Status = o.Status,
        OrderItems = o.OrderItems.Select(oi => new OrderItemDto
        {
            Id = oi.Id,
            MenuItemId = oi.MenuItemId,
            MenuItemName = oi.MenuItem?.Name ?? "",
            Quantity = oi.Quantity,
            Price = oi.Price
        }).ToList()
    };
}
