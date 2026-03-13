using RestaurantOrderAPI.Models;

namespace RestaurantOrderAPI.Interfaces;

public interface IAdminRepository : IGenericRepository<Admin>
{
    Task<Admin?> GetByEmailAsync(string email);
}
