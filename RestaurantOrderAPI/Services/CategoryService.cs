using RestaurantOrderAPI.DTOs;
using RestaurantOrderAPI.Interfaces;
using RestaurantOrderAPI.Models;

namespace RestaurantOrderAPI.Services;

public class CategoryService : ICategoryService
{
    private readonly ICategoryRepository _categoryRepo;

    public CategoryService(ICategoryRepository categoryRepo)
    {
        _categoryRepo = categoryRepo;
    }

    public async Task<ApiResponse<List<CategoryDto>>> GetAllAsync()
    {
        var categories = await _categoryRepo.GetAllAsync();
        var dtos = categories.Select(c => new CategoryDto
        {
            Id = c.Id,
            Name = c.Name,
            Description = c.Description
        }).ToList();

        return ApiResponse<List<CategoryDto>>.SuccessResponse(dtos);
    }

    public async Task<ApiResponse<CategoryDto>> AddAsync(CategoryCreateDto dto)
    {
        var category = new Category
        {
            Name = dto.Name,
            Description = dto.Description
        };

        await _categoryRepo.AddAsync(category);

        return ApiResponse<CategoryDto>.SuccessResponse(new CategoryDto
        {
            Id = category.Id,
            Name = category.Name,
            Description = category.Description
        }, "Category created successfully.");
    }

    public async Task<ApiResponse<CategoryDto>> UpdateAsync(int id, CategoryUpdateDto dto)
    {
        var category = await _categoryRepo.GetByIdAsync(id);
        if (category == null)
            return ApiResponse<CategoryDto>.FailResponse("Category not found.");

        category.Name = dto.Name;
        category.Description = dto.Description;

        await _categoryRepo.UpdateAsync(category);

        return ApiResponse<CategoryDto>.SuccessResponse(new CategoryDto
        {
            Id = category.Id,
            Name = category.Name,
            Description = category.Description
        }, "Category updated successfully.");
    }

    public async Task<ApiResponse<bool>> DeleteAsync(int id)
    {
        var category = await _categoryRepo.GetByIdAsync(id);
        if (category == null)
            return ApiResponse<bool>.FailResponse("Category not found.");

        await _categoryRepo.DeleteAsync(category);

        return ApiResponse<bool>.SuccessResponse(true, "Category deleted successfully.");
    }
}
