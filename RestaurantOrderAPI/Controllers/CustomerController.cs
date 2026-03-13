using Microsoft.AspNetCore.Mvc;
using RestaurantOrderAPI.DTOs;
using RestaurantOrderAPI.Interfaces;

namespace RestaurantOrderAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CustomerController : ControllerBase
{
    private readonly ICustomerService _customerService;

    public CustomerController(ICustomerService customerService)
    {
        _customerService = customerService;
    }

    [HttpPost("register")]
    public async Task<IActionResult> Register([FromBody] CustomerRegisterDto dto)
    {
        var result = await _customerService.RegisterAsync(dto);
        if (!result.Success) return BadRequest(result);
        return Ok(result);
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] CustomerLoginDto dto)
    {
        var result = await _customerService.LoginAsync(dto);
        if (!result.Success) return BadRequest(result);
        return Ok(result);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(int id)
    {
        var result = await _customerService.GetByIdAsync(id);
        if (!result.Success) return NotFound(result);
        return Ok(result);
    }

    [HttpGet("{id}/orders")]
    public async Task<IActionResult> GetOrderHistory(int id)
    {
        var result = await _customerService.GetOrderHistoryAsync(id);
        return Ok(result);
    }
}
