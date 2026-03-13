using RestaurantOrderAPI.DTOs;
using RestaurantOrderAPI.Interfaces;
using RestaurantOrderAPI.Models;

namespace RestaurantOrderAPI.Services;

public class CustomerService : ICustomerService
{
    private readonly ICustomerRepository _customerRepo;
    private readonly IOrderRepository _orderRepo;

    public CustomerService(ICustomerRepository customerRepo, IOrderRepository orderRepo)
    {
        _customerRepo = customerRepo;
        _orderRepo = orderRepo;
    }

    public async Task<ApiResponse<CustomerDto>> RegisterAsync(CustomerRegisterDto dto)
    {
        var existing = await _customerRepo.GetByEmailAsync(dto.Email);
        if (existing != null)
            return ApiResponse<CustomerDto>.FailResponse("Email already registered.");

        var customer = new Customer
        {
            Name = dto.Name,
            Email = dto.Email,
            Phone = dto.Phone,
            Address = dto.Address,
            Password = dto.Password,
            CreatedAt = DateTime.UtcNow
        };

        await _customerRepo.AddAsync(customer);

        return ApiResponse<CustomerDto>.SuccessResponse(MapToDto(customer), "Customer registered successfully.");
    }

    public async Task<ApiResponse<CustomerDto>> LoginAsync(CustomerLoginDto dto)
    {
        var customer = await _customerRepo.GetByEmailAsync(dto.Email);
        if (customer == null)
            return ApiResponse<CustomerDto>.FailResponse("Customer not found with this email.");

        if (dto.Password != customer.Password)
            return ApiResponse<CustomerDto>.FailResponse("Invalid password.");

        return ApiResponse<CustomerDto>.SuccessResponse(MapToDto(customer), "Login successful.");
    }

    public async Task<ApiResponse<CustomerDto>> GetByIdAsync(int id)
    {
        var customer = await _customerRepo.GetByIdAsync(id);
        if (customer == null)
            return ApiResponse<CustomerDto>.FailResponse("Customer not found.");

        return ApiResponse<CustomerDto>.SuccessResponse(MapToDto(customer));
    }

    public async Task<ApiResponse<List<OrderDto>>> GetOrderHistoryAsync(int customerId)
    {
        var orders = await _orderRepo.GetOrdersByCustomerAsync(customerId);
        var orderDtos = orders.Select(MapOrderToDto).ToList();
        return ApiResponse<List<OrderDto>>.SuccessResponse(orderDtos);
    }

    private static CustomerDto MapToDto(Customer c) => new()
    {
        Id = c.Id,
        Name = c.Name,
        Email = c.Email,
        Phone = c.Phone,
        Address = c.Address,
        CreatedAt = c.CreatedAt
    };

    private static OrderDto MapOrderToDto(Order o) => new()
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
