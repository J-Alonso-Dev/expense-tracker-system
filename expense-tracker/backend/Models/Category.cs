// ============================================================================
// Models/Category.cs - Modelo de Categoria
// ============================================================================
namespace ExpenseTracker.Models
{
    /// <summary>
    /// Representa uma categoria de transação no sistema.
    /// Define se a categoria é para despesas, receitas ou ambas.
    /// </summary>
    public class Category
    {
        /// <summary>
        /// Identificador único da categoria (gerado automaticamente)
        /// </summary>
        public int Id { get; set; }

        /// <summary>
        /// Descrição da categoria (ex: Alimentação, Salário, Transporte)
        /// </summary>
        public string Description { get; set; } = string.Empty;

        /// <summary>
        /// Finalidade da categoria:
        /// - Expense: Apenas para despesas
        /// - Income: Apenas para receitas
        /// - Both: Pode ser usada para ambos
        /// </summary>
        public CategoryPurpose Purpose { get; set; }

        /// <summary>
        /// Coleção de transações que utilizam esta categoria
        /// </summary>
        public ICollection<Transaction> Transactions { get; set; } = new List<Transaction>();
    }

    /// <summary>
    /// Enum que define os tipos de finalidade de uma categoria
    /// </summary>
    public enum CategoryPurpose
    {
        Expense = 0,  // Apenas despesas
        Income = 1,   // Apenas receitas
        Both = 2      // Ambas (receitas e despesas)
    }
}

