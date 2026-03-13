using RestaurantOrderAPI.Models;

namespace RestaurantOrderAPI.Interfaces;

public interface ICustomerRepository : IGenericRepository<Customer>
{
    Task<Customer?> GetByEmailAsync(string email);
    Task<Customer?> GetCustomerWithOrdersAsync(int customerId);
}
