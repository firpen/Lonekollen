using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace LonekollenApi.Migrations
{
    /// <inheritdoc />
    public partial class SpHamtaAnstalldaMedRoll : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.Sql(@"
                CREATE PROCEDURE sp_HamtaAnstalldaMedRoll
                @Roll nvarchar(max)
            AS
            BEGIN
                SELECT * FROM Employees WHERE Roll = @Roll
            END
        ");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.Sql("DROP PROCEDURE sp_HamtaAnstalldaMedRoll");
        }
    }
}
