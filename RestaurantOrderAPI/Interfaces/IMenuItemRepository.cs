using RestaurantOrderAPI.Models;

namespace RestaurantOrderAPI.Interfaces;

public interface IMenuItemRepository : IGenericRepository<MenuItem>
{
    Task<IEnumerable<MenuItem>> GetByCategoryAsync(int categoryId);
    Task<IEnumerable<MenuItem>> GetAllWithCategoryAsync();
    Task<MenuItem?> GetWithCategoryAsync(int id);
}
