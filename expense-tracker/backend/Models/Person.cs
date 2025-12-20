// ============================================================================
// Models/Person.cs - Modelo de Pessoa
// ============================================================================
namespace ExpenseTracker.Models
{
    /// <summary>
    /// Representa uma pessoa no sistema de controle de gastos.
    /// Uma pessoa pode ter múltiplas transações associadas.
    /// </summary>
    public class Person
    {
        /// <summary>
        /// Identificador único da pessoa (gerado automaticamente)
        /// </summary>
        public int Id { get; set; }

        /// <summary>
        /// Nome completo da pessoa
        /// </summary>
        public string Name { get; set; } = string.Empty;

        /// <summary>
        /// Idade da pessoa em anos (deve ser positiva)
        /// Importante: Menores de 18 anos só podem registrar despesas
        /// </summary>
        public int Age { get; set; }

        /// <summary>
        /// Coleção de transações associadas a esta pessoa
        /// Quando uma pessoa é deletada, todas suas transações também são removidas
        /// </summary>
        public ICollection<Transaction> Transactions { get; set; } = new List<Transaction>();
    }
}

