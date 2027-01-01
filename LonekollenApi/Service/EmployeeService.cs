using LonekollenApi.Data;
using Microsoft.EntityFrameworkCore;
using Dapper;
using Microsoft.Data.SqlClient;
using Microsoft.AspNetCore.Identity;
using System.ComponentModel;
using System.Numerics;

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
        // Öppnar en egen anslutning, eftersom Dapper inte går via DbContext. using stänger den automatiskt när metoden är slut.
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

    public async Task<List<Employee>> GetByRollMedDapper(string roll)
    {
        using var connection = new SqlConnection(_connectionString);
        var anstallda = await connection.QueryAsync<Employee>("SELECT Id, Namn, Roll, Lon FROM EMPLOYEES WHERE ROLL = @Roll", new { Roll = roll });
        return anstallda.ToList();
    }

    public async Task<List<LonekostnadPerRoll>> GetSalaryCostByRole()
    {
        return await _db.Employees
        .GroupBy(e => e.Roll)
        .Select(grupp => new LonekostnadPerRoll
        {
            Roll = grupp.Key,
            Antal = grupp.Count(),
            TotalLon = grupp.Sum(e => e.Lon)
        })
        .ToListAsync();
    }

    public async Task<List<LonekostnadPerRoll>> GetSalaryCostByRoleMedDapper()
    {
        using var connection = new SqlConnection(_connectionString);
        var resultat = await connection.QueryAsync<LonekostnadPerRoll>("SELECT Roll, COUNT(*) AS Antal, SUM(Lon) AS TotalLon FROM Employees GROUP BY Roll");
        return resultat.ToList();
    }

    public async Task<Employee?> GetEmployeeWithHighestSalary()
    {
        return await _db.Employees.OrderByDescending(e => e.Lon).FirstOrDefaultAsync();
    }

    public async Task<decimal?> GetAverageSalaryByRole(string role)
    {
        var employees = await _db.Employees.Where(e => e.Roll == role).ToListAsync();

        if (employees.Count == 0)
        {
            return null;
        }

        return employees.Average(e => e.Lon);
    }

    public async Task<List<SalaryByRole>> GetAverageSalaryByRole()
    {
        // Skapar en lista med listor. Varje roll blir en lista i listan och får en etikett (key)
        var employees = await _db.Employees.GroupBy(e => e.Roll).ToListAsync();
        List<SalaryByRole> medellon = new List<SalaryByRole>();
        foreach (var roll in employees)
        {
            decimal sum = 0;
            foreach (var e in roll)
            {
                sum += e.Lon;
            }
            sum = sum / roll.Count();
            medellon.Add(new SalaryByRole { Total = sum, Roll = roll.Key });
        }
        return medellon;
    }
}
