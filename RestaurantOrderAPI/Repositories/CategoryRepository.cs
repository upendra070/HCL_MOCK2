using Microsoft.EntityFrameworkCore;
using RestaurantOrderAPI.Data;
using RestaurantOrderAPI.Interfaces;
using RestaurantOrderAPI.Models;

namespace RestaurantOrderAPI.Repositories;

public class CategoryRepository : GenericRepository<Category>, ICategoryRepository
{
    public CategoryRepository(RestaurantDbContext context) : base(context) { }

    public async Task<Category?> GetCategoryWithMenuItemsAsync(int categoryId)
        => await _dbSet
            .Include(c => c.MenuItems)
            .FirstOrDefaultAsync(c => c.Id == categoryId);
}
