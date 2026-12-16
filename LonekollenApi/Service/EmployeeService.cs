using LonekollenApi.Data;
using Microsoft.EntityFrameworkCore;
using Dapper;
using Microsoft.Data.SqlClient;

namespace LonekollenApi;

public class EmployeeService
{
    private readonly LonekollenDbContext _db;
    private readonly string _connectionString;

    public EmployeeService(LonekollenDbContext db, IConfiguration configuration)
    {
        _db = db;
        _connectionString = configuration.GetConnectionString("LonekollenDb") ?? throw new InvalidOperationException("Connection-strängen LonekollenDb saknas");
    }

    public async Task<List<Employee>> GetAll() => await _db.Employees.ToListAsync();
    public async Task<Employee?> GetEmployeeById(int id)
    {
        return await _db.Employees.FirstOrDefaultAsync(employee => employee.Id == id);
    }

    public async Task<List<Employee>> GetAllMedDapper()
    {
        using var connection = new SqlConnection(_connectionString);
        var anstallda = await connection.QueryAsync<Employee>("SELECT Id, Namn, Roll, Lon FROM EMPLOYEES");
        return anstallda.ToList();
    }

    public async Task<List<Employee>> GetByRoll(string roll)
    {
        return await _db.Employees
            .FromSql($"EXEC sp_HamtaAnstalldaMedRoll @Roll = {roll}")
            .ToListAsync();
    }

}
