// ============================================================================
// Controllers/TransactionsController.cs - Controller de Transações
// ============================================================================
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ExpenseTracker.Data;
using ExpenseTracker.Models;

namespace ExpenseTracker.Controllers
{
    /// <summary>
    /// Controller responsável pelo gerenciamento de transações.
    /// Endpoints: GET /api/transactions, POST /api/transactions
    /// Implementa regras de negócio complexas para validação de transações.
    /// </summary>
    [ApiController]
    [Route("api/[controller]")]
    public class TransactionsController : ControllerBase
    {
        private readonly ExpenseTrackerDbContext _context;

        public TransactionsController(ExpenseTrackerDbContext context)
        {
            _context = context;
        }

        /// <summary>
        /// Lista todas as transações com suas respectivas pessoas e categorias
        /// </summary>
        /// <returns>Lista de transações</returns>
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Transaction>>> GetTransactions()
        {
            return await _context.Transactions
                .Include(t => t.Person)
                .Include(t => t.Category)
                .OrderByDescending(t => t.CreatedAt)
                .ToListAsync();
        }

        /// <summary>
        /// Obtém uma transação específica por ID
        /// </summary>
        /// <param name="id">ID da transação</param>
        /// <returns>Dados da transação</returns>
        [HttpGet("{id}")]
        public async Task<ActionResult<Transaction>> GetTransaction(int id)
        {
            var transaction = await _context.Transactions
                .Include(t => t.Person)
                .Include(t => t.Category)
                .FirstOrDefaultAsync(t => t.Id == id);

            if (transaction == null)
            {
                return NotFound(new { message = "Transação não encontrada" });
            }

            return transaction;
        }

        /// <summary>
        /// Cria uma nova transação com validações completas de regras de negócio
        /// 
        /// Regras validadas:
        /// 1. Valor deve ser positivo
        /// 2. Pessoa deve existir no sistema
        /// 3. Categoria deve existir no sistema
        /// 4. Menores de 18 anos só podem registrar despesas
        /// 5. Categoria deve ter finalidade compatível com o tipo de transação
        /// </summary>
        /// <param name="transaction">Dados da transação</param>
        /// <returns>Transação criada</returns>
        [HttpPost]
        public async Task<ActionResult<Transaction>> CreateTransaction(Transaction transaction)
        {
            // Validação 1: Valor deve ser positivo
            if (transaction.Amount <= 0)
            {
                return BadRequest(new { message = "O valor deve ser positivo" });
            }

            // Validação 2: Descrição não pode ser vazia
            if (string.IsNullOrWhiteSpace(transaction.Description))
            {
                return BadRequest(new { message = "Descrição é obrigatória" });
            }

            // Validação 3: Pessoa deve existir
            var person = await _context.People.FindAsync(transaction.PersonId);
            if (person == null)
            {
                return BadRequest(new { message = "Pessoa não encontrada" });
            }

            // Validação 4: Categoria deve existir
            var category = await _context.Categories.FindAsync(transaction.CategoryId);
            if (category == null)
            {
                return BadRequest(new { message = "Categoria não encontrada" });
            }

            // REGRA DE NEGÓCIO 1: Menores de 18 anos só podem ter despesas
            if (person.Age < 18 && transaction.Type == TransactionType.Income)
            {
                return BadRequest(new 
                { 
                    message = "Menores de 18 anos só podem registrar despesas" 
                });
            }

            // REGRA DE NEGÓCIO 2: Validar finalidade da categoria
            if (category.Purpose == CategoryPurpose.Expense && 
                transaction.Type == TransactionType.Income)
            {
                return BadRequest(new 
                { 
                    message = "Esta categoria é apenas para despesas" 
                });
            }

            if (category.Purpose == CategoryPurpose.Income && 
                transaction.Type == TransactionType.Expense)
            {
                return BadRequest(new 
                { 
                    message = "Esta categoria é apenas para receitas" 
                });
            }

            // Definir data de criação
            transaction.CreatedAt = DateTime.UtcNow;

            _context.Transactions.Add(transaction);
            await _context.SaveChangesAsync();

            // Recarregar com dados relacionados
            await _context.Entry(transaction).Reference(t => t.Person).LoadAsync();
            await _context.Entry(transaction).Reference(t => t.Category).LoadAsync();

            return CreatedAtAction(nameof(GetTransaction), new { id = transaction.Id }, transaction);
        }
    }
}
