using Microsoft.EntityFrameworkCore;
using RestaurantOrderAPI.Data;
using RestaurantOrderAPI.Interfaces;
using RestaurantOrderAPI.Models;

namespace RestaurantOrderAPI.Repositories;

public class CustomerRepository : GenericRepository<Customer>, ICustomerRepository
{
    public CustomerRepository(RestaurantDbContext context) : base(context) { }

    public async Task<Customer?> GetByEmailAsync(string email)
        => await _dbSet.FirstOrDefaultAsync(c => c.Email == email);

    public async Task<Customer?> GetCustomerWithOrdersAsync(int customerId)
        => await _dbSet
            .Include(c => c.Orders)
                .ThenInclude(o => o.OrderItems)
                    .ThenInclude(oi => oi.MenuItem)
            .FirstOrDefaultAsync(c => c.Id == customerId);
}
