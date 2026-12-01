using LonekollenApi;
using LonekollenApi.Data;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

var connectionString =
  builder.Configuration.GetConnectionString("LonekollenDb");

/* Lägger till LonekollenDbContext i DI-container, den blir scoped by default. I lambdan säger vi att vi anvnänder 
SQL-Server och skickar med connectionstränge. */
builder.Services.AddDbContext<LonekollenDbContext>(options =>
  options.UseSqlServer(connectionString));

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

builder.Services.AddScoped<EmployeeService>();

builder.Services.AddCors(options =>
{
  options.AddPolicy("AngularApp", policy => policy.WithOrigins("http://localhost:4200")
  .AllowAnyHeader()
  .AllowAnyMethod());
});

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
  app.MapOpenApi();
}

app.UseCors("AngularApp");

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.Run();
