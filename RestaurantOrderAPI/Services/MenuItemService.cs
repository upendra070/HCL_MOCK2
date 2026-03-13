using RestaurantOrderAPI.DTOs;
using RestaurantOrderAPI.Interfaces;
using RestaurantOrderAPI.Models;

namespace RestaurantOrderAPI.Services;

public class MenuItemService : IMenuItemService
{
    private readonly IMenuItemRepository _menuItemRepo;

    public MenuItemService(IMenuItemRepository menuItemRepo)
    {
        _menuItemRepo = menuItemRepo;
    }

    public async Task<ApiResponse<List<MenuItemDto>>> GetAllAsync()
    {
        var items = await _menuItemRepo.GetAllWithCategoryAsync();
        var dtos = items.Select(MapToDto).ToList();
        return ApiResponse<List<MenuItemDto>>.SuccessResponse(dtos);
    }

    public async Task<ApiResponse<List<MenuItemDto>>> GetByCategoryAsync(int categoryId)
    {
        var items = await _menuItemRepo.GetByCategoryAsync(categoryId);
        var dtos = items.Select(MapToDto).ToList();
        return ApiResponse<List<MenuItemDto>>.SuccessResponse(dtos);
    }

    public async Task<ApiResponse<MenuItemDto>> AddAsync(MenuItemCreateDto dto)
    {
        var menuItem = new MenuItem
        {
            Name = dto.Name,
            CategoryId = dto.CategoryId,
            Price = dto.Price,
            Description = dto.Description,
            IsAvailable = dto.IsAvailable
        };

        await _menuItemRepo.AddAsync(menuItem);

        var created = await _menuItemRepo.GetWithCategoryAsync(menuItem.Id);
        return ApiResponse<MenuItemDto>.SuccessResponse(MapToDto(created!), "Menu item created successfully.");
    }

    public async Task<ApiResponse<MenuItemDto>> UpdateAsync(int id, MenuItemUpdateDto dto)
    {
        var menuItem = await _menuItemRepo.GetByIdAsync(id);
        if (menuItem == null)
            return ApiResponse<MenuItemDto>.FailResponse("Menu item not found.");

        menuItem.Name = dto.Name;
        menuItem.CategoryId = dto.CategoryId;
        menuItem.Price = dto.Price;
        menuItem.Description = dto.Description;
        menuItem.IsAvailable = dto.IsAvailable;

        await _menuItemRepo.UpdateAsync(menuItem);

        var updated = await _menuItemRepo.GetWithCategoryAsync(menuItem.Id);
        return ApiResponse<MenuItemDto>.SuccessResponse(MapToDto(updated!), "Menu item updated successfully.");
    }

    public async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var menuItem = await _menuItemRepo.GetByIdAsync(id);
        if (menuItem == null)
            return ApiResponse<bool>.FailResponse("Menu item not found.");

        await _menuItemRepo.DeleteAsync(menuItem);
        return ApiResponse<bool>.SuccessResponse(true, "Menu item deleted successfully.");
    }

    private static MenuItemDto MapToDto(MenuItem m) => new()
    {
        Id = m.Id,
        Name = m.Name,
        CategoryId = m.CategoryId,
        CategoryName = m.Category?.Name ?? "",
        Price = m.Price,
        Description = m.Description,
        IsAvailable = m.IsAvailable
    };
}
