using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;
using RestaurantOrderAPI.DTOs;
using RestaurantOrderAPI.Interfaces;

namespace RestaurantOrderAPI.Services;

public class AdminService : IAdminService
{
    private readonly IAdminRepository _adminRepo;
    private readonly ICustomerRepository _customerRepo;
    private readonly IOrderRepository _orderRepo;
    private readonly IMenuItemRepository _menuItemRepo;
    private readonly ICategoryRepository _categoryRepo;
    private readonly IConfiguration _configuration;

    public AdminService(
        IAdminRepository adminRepo,
        ICustomerRepository customerRepo,
        IOrderRepository orderRepo,
        IMenuItemRepository menuItemRepo,
        ICategoryRepository categoryRepo,
        IConfiguration configuration)
    {
        _adminRepo = adminRepo;
        _customerRepo = customerRepo;
        _orderRepo = orderRepo;
        _menuItemRepo = menuItemRepo;
        _categoryRepo = categoryRepo;
        _configuration = configuration;
    }

    public async Task<ApiResponse<AdminLoginResponseDto>> LoginAsync(AdminLoginDto dto)
    {
        var admin = await _adminRepo.GetByEmailAsync(dto.Email);
        if (admin == null)
            return ApiResponse<AdminLoginResponseDto>.FailResponse("Invalid email or password.");

        if (dto.Password != admin.Password)
            return ApiResponse<AdminLoginResponseDto>.FailResponse("Invalid email or password.");

        var token = GenerateJwtToken(admin.Id, admin.Email, admin.Role);

        return ApiResponse<AdminLoginResponseDto>.SuccessResponse(new AdminLoginResponseDto
        {
            Token = token,
            Name = admin.Name,
            Email = admin.Email,
            Role = admin.Role
        }, "Login successful.");
    }

    public async Task<ApiResponse<DashboardStatsDto>> GetDashboardStatsAsync()
    {
        var stats = new DashboardStatsDto
        {
            TotalCustomers = await _customerRepo.CountAsync(),
            TotalOrders = await _orderRepo.CountAsync(),
            TotalMenuItems = await _menuItemRepo.CountAsync(),
            TotalCategories = await _categoryRepo.CountAsync(),
            TotalRevenue = await _orderRepo.GetTotalRevenueAsync(),
            PendingOrders = await _orderRepo.CountAsync(o => o.Status == "Pending"),
            CompletedOrders = await _orderRepo.CountAsync(o => o.Status == "Completed")
        };

        return ApiResponse<DashboardStatsDto>.SuccessResponse(stats);
    }

    private string GenerateJwtToken(int adminId, string email, string role)
    {
        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(
            _configuration["Jwt:Key"]!));

        var claims = new[]
        {
            new Claim(ClaimTypes.NameIdentifier, adminId.ToString()),
            new Claim(ClaimTypes.Email, email),
            new Claim(ClaimTypes.Role, role)
        };

        var credentials = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);
        var expiryMinutes = int.Parse(_configuration["Jwt:ExpiryInMinutes"] ?? "60");

        var token = new JwtSecurityToken(
            issuer: _configuration["Jwt:Issuer"],
            audience: _configuration["Jwt:Audience"],
            claims: claims,
            expires: DateTime.UtcNow.AddMinutes(expiryMinutes),
            signingCredentials: credentials
        );

        return new JwtSecurityTokenHandler().WriteToken(token);
    }
}
