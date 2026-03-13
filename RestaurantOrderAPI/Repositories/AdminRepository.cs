using Microsoft.EntityFrameworkCore;
using RestaurantOrderAPI.Data;
using RestaurantOrderAPI.Interfaces;
using RestaurantOrderAPI.Models;

namespace RestaurantOrderAPI.Repositories;

public class AdminRepository : GenericRepository<Admin>, IAdminRepository
{
    public AdminRepository(RestaurantDbContext context) : base(context) { }

    public async Task<Admin?> GetByEmailAsync(string email)
        => await _dbSet.FirstOrDefaultAsync(a => a.Email == email);
}
