
// ============================================================================
// Models/Transaction.cs - Modelo de Transação
// ============================================================================
namespace ExpenseTracker.Models
{
    /// <summary>
    /// Representa uma transação financeira no sistema.
    /// Pode ser uma receita ou despesa, associada a uma pessoa e categoria.
    /// </summary>
    public class Transaction
    {
        /// <summary>
        /// Identificador único da transação (gerado automaticamente)
        /// </summary>
        public int Id { get; set; }

        /// <summary>
        /// Descrição detalhada da transação
        /// </summary>
        public string Description { get; set; } = string.Empty;

        /// <summary>
        /// Valor da transação (deve ser positivo)
        /// </summary>
        public decimal Amount { get; set; }

        /// <summary>
        /// Tipo da transação:
        /// - Expense: Despesa (saída de dinheiro)
        /// - Income: Receita (entrada de dinheiro)
        /// </summary>
        public TransactionType Type { get; set; }

        /// <summary>
        /// ID da categoria associada à transação
        /// </summary>
        public int CategoryId { get; set; }

        /// <summary>
        /// Referência à categoria da transação
        /// </summary>
        public Category Category { get; set; } = null!;

        /// <summary>
        /// ID da pessoa associada à transação
        /// </summary>
        public int PersonId { get; set; }

        /// <summary>
        /// Referência à pessoa dona da transação
        /// </summary>
        public Person Person { get; set; } = null!;

        /// <summary>
        /// Data e hora de criação da transação
        /// </summary>
        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }

    /// <summary>
    /// Enum que define os tipos de transação
    /// </summary>
    public enum TransactionType
    {
        Expense = 0,  // Despesa
        Income = 1    // Receita
    }
}

