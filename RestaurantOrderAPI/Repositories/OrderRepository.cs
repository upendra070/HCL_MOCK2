using Microsoft.EntityFrameworkCore;
using RestaurantOrderAPI.Data;
using RestaurantOrderAPI.Interfaces;
using RestaurantOrderAPI.Models;

namespace RestaurantOrderAPI.Repositories;

public class OrderRepository : GenericRepository<Order>, IOrderRepository
{
    public OrderRepository(RestaurantDbContext context) : base(context) { }

    public async Task<Order?> GetOrderWithDetailsAsync(int orderId)
        => await _dbSet
            .Include(o => o.Customer)
            .Include(o => o.OrderItems)
                .ThenInclude(oi => oi.MenuItem)
            .FirstOrDefaultAsync(o => o.Id == orderId);

    public async Task<IEnumerable<Order>> GetOrdersByCustomerAsync(int customerId)
        => await _dbSet
            .Include(o => o.OrderItems)
                .ThenInclude(oi => oi.MenuItem)
            .Where(o => o.CustomerId == customerId)
            .OrderByDescending(o => o.OrderDate)
            .ToListAsync();

    public async Task<IEnumerable<Order>> GetAllOrdersWithDetailsAsync()
        => await _dbSet
            .Include(o => o.Customer)
            .Include(o => o.OrderItems)
                .ThenInclude(oi => oi.MenuItem)
            .OrderByDescending(o => o.OrderDate)
            .ToListAsync();

    public async Task<decimal> GetTotalRevenueAsync()
        => await _dbSet
            .Where(o => o.Status == "Completed")
            .SumAsync(o => o.TotalAmount);
}
