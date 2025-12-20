

// ============================================================================
// Controllers/CategoriesController.cs - Controller de Categorias
// ============================================================================
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ExpenseTracker.Data;
using ExpenseTracker.Models;

namespace ExpenseTracker.Controllers
{
    /// <summary>
    /// Controller responsável pelo gerenciamento de categorias.
    /// Endpoints: GET /api/categories, POST /api/categories
    /// </summary>
    [ApiController]
    [Route("api/[controller]")]
    public class CategoriesController : ControllerBase
    {
        private readonly ExpenseTrackerDbContext _context;

        public CategoriesController(ExpenseTrackerDbContext context)
        {
            _context = context;
        }

        /// <summary>
        /// Lista todas as categorias cadastradas
        /// </summary>
        /// <returns>Lista de categorias</returns>
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Category>>> GetCategories()
        {
            return await _context.Categories.ToListAsync();
        }

        /// <summary>
        /// Obtém uma categoria específica por ID
        /// </summary>
        /// <param name="id">ID da categoria</param>
        /// <returns>Dados da categoria</returns>
        [HttpGet("{id}")]
        public async Task<ActionResult<Category>> GetCategory(int id)
        {
            var category = await _context.Categories.FindAsync(id);

            if (category == null)
            {
                return NotFound(new { message = "Categoria não encontrada" });
            }

            return category;
        }

        /// <summary>
        /// Cria uma nova categoria
        /// Validações:
        /// - Descrição não pode ser vazia
        /// - Purpose deve ser um valor válido (Expense, Income ou Both)
        /// </summary>
        /// <param name="category">Dados da categoria</param>
        /// <returns>Categoria criada</returns>
        [HttpPost]
        public async Task<ActionResult<Category>> CreateCategory(Category category)
        {
            // Validação de descrição
            if (string.IsNullOrWhiteSpace(category.Description))
            {
                return BadRequest(new { message = "Descrição é obrigatória" });
            }

            // Validação de finalidade
            if (!Enum.IsDefined(typeof(CategoryPurpose), category.Purpose))
            {
                return BadRequest(new { message = "Finalidade inválida" });
            }

            _context.Categories.Add(category);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetCategory), new { id = category.Id }, category);
        }
    }
}

