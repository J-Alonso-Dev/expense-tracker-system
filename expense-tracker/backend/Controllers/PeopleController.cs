

// ============================================================================
// Controllers/PeopleController.cs - Controller de Pessoas
// ============================================================================
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ExpenseTracker.Data;
using ExpenseTracker.Models;

namespace ExpenseTracker.Controllers
{
    /// <summary>
    /// Controller responsável pelo gerenciamento de pessoas.
    /// Endpoints: GET /api/people, POST /api/people, DELETE /api/people/{id}
    /// </summary>
    [ApiController]
    [Route("api/[controller]")]
    public class PeopleController : ControllerBase
    {
        private readonly ExpenseTrackerDbContext _context;

        public PeopleController(ExpenseTrackerDbContext context)
        {
            _context = context;
        }

        /// <summary>
        /// Lista todas as pessoas cadastradas
        /// </summary>
        /// <returns>Lista de pessoas</returns>
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Person>>> GetPeople()
        {
            return await _context.People.ToListAsync();
        }

        /// <summary>
        /// Obtém uma pessoa específica por ID
        /// </summary>
        /// <param name="id">ID da pessoa</param>
        /// <returns>Dados da pessoa</returns>
        [HttpGet("{id}")]
        public async Task<ActionResult<Person>> GetPerson(int id)
        {
            var person = await _context.People.FindAsync(id);

            if (person == null)
            {
                return NotFound(new { message = "Pessoa não encontrada" });
            }

            return person;
        }

        /// <summary>
        /// Cria uma nova pessoa
        /// Validações:
        /// - Nome não pode ser vazio
        /// - Idade deve ser positiva
        /// </summary>
        /// <param name="person">Dados da pessoa</param>
        /// <returns>Pessoa criada</returns>
        [HttpPost]
        public async Task<ActionResult<Person>> CreatePerson(Person person)
        {
            // Validação de nome
            if (string.IsNullOrWhiteSpace(person.Name))
            {
                return BadRequest(new { message = "Nome é obrigatório" });
            }

            // Validação de idade
            if (person.Age <= 0)
            {
                return BadRequest(new { message = "Idade deve ser um número positivo" });
            }

            _context.People.Add(person);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(GetPerson), new { id = person.Id }, person);
        }

        /// <summary>
        /// Deleta uma pessoa e todas suas transações
        /// Importante: Esta operação é irreversível e remove todas as transações associadas
        /// </summary>
        /// <param name="id">ID da pessoa</param>
        /// <returns>Status da operação</returns>
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeletePerson(int id)
        {
            var person = await _context.People.FindAsync(id);

            if (person == null)
            {
                return NotFound(new { message = "Pessoa não encontrada" });
            }

            // O cascade delete configurado no DbContext irá remover automaticamente
            // todas as transações associadas a esta pessoa
            _context.People.Remove(person);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Pessoa e suas transações removidas com sucesso" });
        }
    }
}

