using RestaurantOrderAPI.Models;

namespace RestaurantOrderAPI.Interfaces;

public interface ICategoryRepository : IGenericRepository<Category>
{
    Task<Category?> GetCategoryWithMenuItemsAsync(int categoryId);
}
