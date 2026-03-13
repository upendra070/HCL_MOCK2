using Microsoft.EntityFrameworkCore;
using RestaurantOrderAPI.Data;
using RestaurantOrderAPI.Interfaces;
using RestaurantOrderAPI.Models;

namespace RestaurantOrderAPI.Repositories;

public class MenuItemRepository : GenericRepository<MenuItem>, IMenuItemRepository
{
    public MenuItemRepository(RestaurantDbContext context) : base(context) { }

    public async Task<IEnumerable<MenuItem>> GetByCategoryAsync(int categoryId)
        => await _dbSet
            .Include(m => m.Category)
            .Where(m => m.CategoryId == categoryId)
            .ToListAsync();

    public async Task<IEnumerable<MenuItem>> GetAllWithCategoryAsync()
        => await _dbSet
            .Include(m => m.Category)
            .ToListAsync();

    public async Task<MenuItem?> GetWithCategoryAsync(int id)
        => await _dbSet
            .Include(m => m.Category)
            .FirstOrDefaultAsync(m => m.Id == id);
}
