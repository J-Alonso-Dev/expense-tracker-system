
// ============================================================================
// Data/ExpenseTrackerDbContext.cs - Contexto do Entity Framework
// ============================================================================
using Microsoft.EntityFrameworkCore;
using ExpenseTracker.Models;

namespace ExpenseTracker.Data
{
    /// <summary>
    /// Contexto do banco de dados para o sistema de controle de gastos.
    /// Gerencia as entidades Person, Category e Transaction.
    /// </summary>
    public class ExpenseTrackerDbContext : DbContext
    {
        public ExpenseTrackerDbContext(DbContextOptions<ExpenseTrackerDbContext> options)
            : base(options)
        {
        }

        /// <summary>
        /// DbSet de Pessoas
        /// </summary>
        public DbSet<Person> People { get; set; }

        /// <summary>
        /// DbSet de Categorias
        /// </summary>
        public DbSet<Category> Categories { get; set; }

        /// <summary>
        /// DbSet de Transações
        /// </summary>
        public DbSet<Transaction> Transactions { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            // Configuração de Person
            modelBuilder.Entity<Person>(entity =>
            {
                entity.HasKey(e => e.Id);
                entity.Property(e => e.Name).IsRequired().HasMaxLength(200);
                entity.Property(e => e.Age).IsRequired();

                // Quando uma pessoa é deletada, todas suas transações também são
                entity.HasMany(e => e.Transactions)
                      .WithOne(e => e.Person)
                      .HasForeignKey(e => e.PersonId)
                      .OnDelete(DeleteBehavior.Cascade);
            });

            // Configuração de Category
            modelBuilder.Entity<Category>(entity =>
            {
                entity.HasKey(e => e.Id);
                entity.Property(e => e.Description).IsRequired().HasMaxLength(200);
                entity.Property(e => e.Purpose).IsRequired();

                // Relacionamento com transações
                entity.HasMany(e => e.Transactions)
                      .WithOne(e => e.Category)
                      .HasForeignKey(e => e.CategoryId)
                      .OnDelete(DeleteBehavior.Restrict);
            });

            // Configuração de Transaction
            modelBuilder.Entity<Transaction>(entity =>
            {
                entity.HasKey(e => e.Id);
                entity.Property(e => e.Description).IsRequired().HasMaxLength(500);
                entity.Property(e => e.Amount).IsRequired().HasColumnType("decimal(18,2)");
                entity.Property(e => e.Type).IsRequired();
                entity.Property(e => e.CreatedAt).IsRequired();
            });
        }
    }
}
