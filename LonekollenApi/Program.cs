using LonekollenApi;
using LonekollenApi.Data;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

var connectionString =
  builder.Configuration.GetConnectionString("LonekollenDb");

/* Registrerar LonekollenDbContext i DI-container. Den blir scoped by default, alltså en ny instans per
request. I lambdan säger vi att vi använder SQL-Server och skickar med connectionsträngen. */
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
