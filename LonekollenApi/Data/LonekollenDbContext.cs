using Microsoft.EntityFrameworkCore;

namespace LonekollenApi.Data;

public class LonekollenDbContext : DbContext
{
    /* Konstruktorn tar emot inställningarna som lambdan i Program.cs byggde och skickar dem vidare till DbContext
    med : base(options). DbContext är klassen som faktiskt pratar med databasen så den behöver veta vilken databas 
    och anslutningssträng som den ska använda. */
        public LonekollenDbContext(DbContextOptions<LonekollenDbContext> options)
        : base(options)
    {
    }

    // Definierar tabellen Employees i databasen. Nås i koden via _db.Employees
    public DbSet<Employee> Employees => Set<Employee>();

    /* Vi overridar en metod från DbContext som används för att ställa in databasen, och använder vi den
    för att lägga vi in startdata. */
    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Employee>().HasData(
        new Employee { Id = 1, Namn = "Anna Svensson", Roll = "Lönekonsult", Lon = 42000 },
        new Employee { Id = 2, Namn = "Erik Berg", Roll = "Utvecklare", Lon = 48000 },
        new Employee { Id = 3, Namn = "Sara Lind", Roll = "HR-specialist", Lon = 39000 }
        );
    }
}