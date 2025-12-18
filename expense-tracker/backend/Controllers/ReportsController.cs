

// ============================================================================
// Controllers/ReportsController.cs - Controller de Relatórios
// ============================================================================
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ExpenseTracker.Data;
using ExpenseTracker.Models;

namespace ExpenseTracker.Controllers
{
    /// <summary>
    /// Controller responsável pela geração de relatórios financeiros.
    /// Endpoints: GET /api/reports/by-person, GET /api/reports/by-category
    /// </summary>
    [ApiController]
    [Route("api/[controller]")]
    public class ReportsController : ControllerBase
    {
        private readonly ExpenseTrackerDbContext _context;

        public ReportsController(ExpenseTrackerDbContext context)
        {
            _context = context;
        }

        /// <summary>
        /// DTO para resumo financeiro por pessoa
        /// </summary>
        public class PersonSummary
        {
            public Person Person { get; set; } = null!;
            public decimal TotalIncome { get; set; }
            public decimal TotalExpense { get; set; }
            public decimal Balance { get; set; }
        }

        /// <summary>
        /// DTO para resposta do relatório por pessoa
        /// </summary>
        public class PersonReportResponse
        {
            public List<PersonSummary> Summaries { get; set; } = new();
            public decimal TotalBalance { get; set; }
        }

        /// <summary>
        /// Gera relatório de totais por pessoa
        /// Calcula receitas, despesas e saldo para cada pessoa
        /// Retorna também o saldo geral total de todas as pessoas
        /// </summary>
        /// <returns>Relatório completo por pessoa</returns>
        [HttpGet("by-person")]
        public async Task<ActionResult<PersonReportResponse>> GetPersonReport()
        {
            var people = await _context.People.ToListAsync();
            var transactions = await _context.Transactions.ToListAsync();

            var summaries = people.Select(person =>
            {
                var personTransactions = transactions.Where(t => t.PersonId == person.Id);
                
                var totalIncome = personTransactions
                    .Where(t => t.Type == TransactionType.Income)
                    .Sum(t => t.Amount);
                
                var totalExpense = personTransactions
                    .Where(t => t.Type == TransactionType.Expense)
                    .Sum(t => t.Amount);

                return new PersonSummary
                {
                    Person = person,
                    TotalIncome = totalIncome,
                    TotalExpense = totalExpense,
                    Balance = totalIncome - totalExpense
                };
            }).ToList();

            var totalBalance = summaries.Sum(s => s.Balance);

            return new PersonReportResponse
            {
                Summaries = summaries,
                TotalBalance = totalBalance
            };
        }

        /// <summary>
        /// DTO para resumo financeiro por categoria
        /// </summary>
        public class CategorySummary
        {
            public Category Category { get; set; } = null!;
            public decimal TotalIncome { get; set; }
            public decimal TotalExpense { get; set; }
            public decimal Balance { get; set; }
        }

        /// <summary>
        /// DTO para resposta do relatório por categoria
        /// </summary>
        public class CategoryReportResponse
        {
            public List<CategorySummary> Summaries { get; set; } = new();
            public decimal TotalBalance { get; set; }
        }

        /// <summary>
        /// Gera relatório de totais por categoria (opcional conforme requisitos)
        /// Calcula receitas, despesas e saldo para cada categoria
        /// Retorna também o saldo geral total de todas as categorias
        /// </summary>
        /// <returns>Relatório completo por categoria</returns>
        [HttpGet("by-category")]
        public async Task<ActionResult<CategoryReportResponse>> GetCategoryReport()
        {
            var categories = await _context.Categories.ToListAsync();
            var transactions = await _context.Transactions.ToListAsync();

            var summaries = categories.Select(category =>
            {
                var categoryTransactions = transactions.Where(t => t.CategoryId == category.Id);
                
                var totalIncome = categoryTransactions
                    .Where(t => t.Type == TransactionType.Income)
                    .Sum(t => t.Amount);
                
                var totalExpense = categoryTransactions
                    .Where(t => t.Type == TransactionType.Expense)
                    .Sum(t => t.Amount);

                return new CategorySummary
                {
                    Category = category,
                    TotalIncome = totalIncome,
                    TotalExpense = totalExpense,
                    Balance = totalIncome - totalExpense
                };
            }).ToList();

            var totalBalance = summaries.Sum(s => s.Balance);

            return new CategoryReportResponse
            {
                Summaries = summaries,
                TotalBalance = totalBalance
            };
        }
    }
}