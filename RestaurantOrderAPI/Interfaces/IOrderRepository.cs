using RestaurantOrderAPI.Models;

namespace RestaurantOrderAPI.Interfaces;

public interface IOrderRepository : IGenericRepository<Order>
{
    Task<Order?> GetOrderWithDetailsAsync(int orderId);
    Task<IEnumerable<Order>> GetOrdersByCustomerAsync(int customerId);
    Task<IEnumerable<Order>> GetAllOrdersWithDetailsAsync();
    Task<decimal> GetTotalRevenueAsync();
}
