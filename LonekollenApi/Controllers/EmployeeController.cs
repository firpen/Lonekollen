using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.Tokens;

namespace LonekollenApi;

[ApiController]
[Route("api/[controller]")]
public class EmployeeController(EmployeeService employeeService) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<List<Employee>>> GetEmployees()
    {
        return await employeeService.GetAll();
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<Employee>> GetEmployee(int id)
    {
        Employee? employee = await employeeService.GetEmployeeById(id);
        if (employee == null)
        {
            return NotFound();
        }
        return employee;
    }

    [HttpGet("role/{role}")]
    public async Task<ActionResult<List<Employee>>> GetEmployeesByRole(string role)
    {
        return await employeeService.GetByRoll(role);
    }

    [HttpGet("dapper")]
    public async Task<ActionResult<List<Employee>>> GetEmployeesMedDapper()
    {
        return await employeeService.GetAllMedDapper();
    }

    [HttpGet("dapper/role/{role}")]
    public async Task<ActionResult<List<Employee>>> GetEmployeesByRoleMedDapper(string role)
    {
        return await employeeService.GetByRollMedDapper(role);
    }

    [HttpGet("salarycostbyrole")]
    public async Task<ActionResult<List<LonekostnadPerRoll>>> GetSalaryCostByRole()
    {
        return await employeeService.GetSalaryCostByRole();
    }

    [HttpGet("dapper/salarycostbyrole")]
    public async Task<ActionResult<List<LonekostnadPerRoll>>> GetSalaryCostByRoleMedDapper()
    {
        return await employeeService.GetSalaryCostByRoleMedDapper();
    }

    [HttpGet("highestsalary")]
    public async Task<ActionResult<Employee>> GetEmployeeWithHighestSalary()
    {
        var employee = await employeeService.GetEmployeeWithHighestSalary();

        if (employee == null)
        {
            return NotFound();
        }
        return employee;
    }

    [HttpGet("averagesalarybyrole")]
    public async Task<ActionResult<decimal>> GetAverageSalaryByRole(string role)
    {
        var salary = await employeeService.GetAverageSalaryByRole(role);
        if (salary == null)
        {
            return NotFound();
        }
        return salary;
    }

    [HttpGet("averagesalaryperrole")]
    public async Task<ActionResult<List<SalaryByRole>>> GetAverageSalaryByRole()
    {
        return await employeeService.GetAverageSalaryByRole();    
    }

}
