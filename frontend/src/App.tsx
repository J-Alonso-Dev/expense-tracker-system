import React, { useState, useEffect } from 'react';
import { Plus, Trash2, Users, Tag, DollarSign, TrendingUp, TrendingDown, BarChart3 } from 'lucide-react';

// ============================================================================
// TIPOS E INTERFACES
// ============================================================================

interface Person {
  id: number;
  name: string;
  age: number;
}

interface Category {
  id: number;
  description: string;
  purpose: 'expense' | 'income' | 'both';
}

interface Transaction {
  id: number;
  description: string;
  amount: number;
  type: 'expense' | 'income';
  categoryId: number;
  personId: number;
}

interface PersonSummary {
  person: Person;
  totalIncome: number;
  totalExpense: number;
  balance: number;
}

interface CategorySummary {
  category: Category;
  totalIncome: number;
  totalExpense: number;
  balance: number;
}

// ============================================================================
// SIMULAÇÃO DA API (Backend Mock)
// ============================================================================

class ExpenseTrackerAPI {
  private people: Person[] = [];
  private categories: Category[] = [];
  private transactions: Transaction[] = [];
  private nextPersonId = 1;
  private nextCategoryId = 1;
  private nextTransactionId = 1;

  constructor() {
    this.loadFromStorage();
  }

  // Persistência usando localStorage
  private saveToStorage() {
    localStorage.setItem('expenseTracker', JSON.stringify({
      people: this.people,
      categories: this.categories,
      transactions: this.transactions,
      nextPersonId: this.nextPersonId,
      nextCategoryId: this.nextCategoryId,
      nextTransactionId: this.nextTransactionId
    }));
  }

  private loadFromStorage() {
    const data = localStorage.getItem('expenseTracker');
    if (data) {
      const parsed = JSON.parse(data);
      this.people = parsed.people || [];
      this.categories = parsed.categories || [];
      this.transactions = parsed.transactions || [];
      this.nextPersonId = parsed.nextPersonId || 1;
      this.nextCategoryId = parsed.nextCategoryId || 1;
      this.nextTransactionId = parsed.nextTransactionId || 1;
    }
  }

  // === PESSOAS ===
  createPerson(name: string, age: number): Person {
    if (age <= 0) throw new Error('Idade deve ser positiva');
    
    const person: Person = {
      id: this.nextPersonId++,
      name,
      age
    };
    this.people.push(person);
    this.saveToStorage();
    return person;
  }

  listPeople(): Person[] {
    return [...this.people];
  }

  deletePerson(id: number): void {
    // Remove pessoa
    this.people = this.people.filter(p => p.id !== id);
    // Remove todas as transações da pessoa
    this.transactions = this.transactions.filter(t => t.personId !== id);
    this.saveToStorage();
  }

  // === CATEGORIAS ===
  createCategory(description: string, purpose: 'expense' | 'income' | 'both'): Category {
    const category: Category = {
      id: this.nextCategoryId++,
      description,
      purpose
    };
    this.categories.push(category);
    this.saveToStorage();
    return category;
  }

  listCategories(): Category[] {
    return [...this.categories];
  }

  // === TRANSAÇÕES ===
  createTransaction(
    description: string,
    amount: number,
    type: 'expense' | 'income',
    categoryId: number,
    personId: number
  ): Transaction {
    // Validações
    if (amount <= 0) throw new Error('Valor deve ser positivo');

    const person = this.people.find(p => p.id === personId);
    if (!person) throw new Error('Pessoa não encontrada');

    const category = this.categories.find(c => c.id === categoryId);
    if (!category) throw new Error('Categoria não encontrada');

    // Regra: Menor de 18 anos só pode ter despesas
    if (person.age < 18 && type === 'income') {
      throw new Error('Menores de 18 anos só podem registrar despesas');
    }

    // Regra: Validar finalidade da categoria
    if (category.purpose === 'expense' && type === 'income') {
      throw new Error('Esta categoria é apenas para despesas');
    }
    if (category.purpose === 'income' && type === 'expense') {
      throw new Error('Esta categoria é apenas para receitas');
    }

    const transaction: Transaction = {
      id: this.nextTransactionId++,
      description,
      amount,
      type,
      categoryId,
      personId
    };
    this.transactions.push(transaction);
    this.saveToStorage();
    return transaction;
  }

  listTransactions(): Transaction[] {
    return [...this.transactions];
  }

  // === RELATÓRIOS ===
  getPersonSummaries(): { summaries: PersonSummary[], totalBalance: number } {
    const summaries: PersonSummary[] = this.people.map(person => {
      const personTransactions = this.transactions.filter(t => t.personId === person.id);
      const totalIncome = personTransactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
      const totalExpense = personTransactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

      return {
        person,
        totalIncome,
        totalExpense,
        balance: totalIncome - totalExpense
      };
    });

    const totalBalance = summaries.reduce((sum, s) => sum + s.balance, 0);

    return { summaries, totalBalance };
  }

  getCategorySummaries(): { summaries: CategorySummary[], totalBalance: number } {
    const summaries: CategorySummary[] = this.categories.map(category => {
      const categoryTransactions = this.transactions.filter(t => t.categoryId === category.id);
      const totalIncome = categoryTransactions
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + t.amount, 0);
      const totalExpense = categoryTransactions
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + t.amount, 0);

      return {
        category,
        totalIncome,
        totalExpense,
        balance: totalIncome - totalExpense
      };
    });

    const totalBalance = summaries.reduce((sum, s) => sum + s.balance, 0);

    return { summaries, totalBalance };
  }
}

// ============================================================================
// COMPONENTE PRINCIPAL
// ============================================================================

export default function App() {
  const [api] = useState(() => new ExpenseTrackerAPI());
  const [activeTab, setActiveTab] = useState<'people' | 'categories' | 'transactions' | 'reports'>('people');
  
  // Estados para Pessoas
  const [people, setPeople] = useState<Person[]>([]);
  const [newPersonName, setNewPersonName] = useState('');
  const [newPersonAge, setNewPersonAge] = useState('');

  // Estados para Categorias
  const [categories, setCategories] = useState<Category[]>([]);
  const [newCategoryDesc, setNewCategoryDesc] = useState('');
  const [newCategoryPurpose, setNewCategoryPurpose] = useState<'expense' | 'income' | 'both'>('both');

  // Estados para Transações
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [newTransDesc, setNewTransDesc] = useState('');
  const [newTransAmount, setNewTransAmount] = useState('');
  const [newTransType, setNewTransType] = useState<'expense' | 'income'>('expense');
  const [newTransCategoryId, setNewTransCategoryId] = useState('');
  const [newTransPersonId, setNewTransPersonId] = useState('');

  // Estados para mensagens
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  // Carregar dados iniciais
  useEffect(() => {
    loadAllData();
  }, []);

  const loadAllData = () => {
    setPeople(api.listPeople());
    setCategories(api.listCategories());
    setTransactions(api.listTransactions());
  };

  const showMessage = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 3000);
  };

  // === HANDLERS PARA PESSOAS ===
  const handleCreatePerson = () => {
    try {
      const age = parseInt(newPersonAge);
      if (!newPersonName.trim()) throw new Error('Nome é obrigatório');
      if (isNaN(age) || age <= 0) throw new Error('Idade inválida');

      api.createPerson(newPersonName.trim(), age);
      setNewPersonName('');
      setNewPersonAge('');
      loadAllData();
      showMessage('success', 'Pessoa cadastrada com sucesso!');
    } catch (error) {
      showMessage('error', (error as Error).message);
    }
  };

  const handleDeletePerson = (id: number) => {
    if (confirm('Tem certeza? Todas as transações desta pessoa serão excluídas.')) {
      api.deletePerson(id);
      loadAllData();
      showMessage('success', 'Pessoa removida com sucesso!');
    }
  };

  // === HANDLERS PARA CATEGORIAS ===
  const handleCreateCategory = () => {
    try {
      if (!newCategoryDesc.trim()) throw new Error('Descrição é obrigatória');

      api.createCategory(newCategoryDesc.trim(), newCategoryPurpose);
      setNewCategoryDesc('');
      loadAllData();
      showMessage('success', 'Categoria cadastrada com sucesso!');
    } catch (error) {
      showMessage('error', (error as Error).message);
    }
  };

  // === HANDLERS PARA TRANSAÇÕES ===
  const handleCreateTransaction = () => {
    try {
      const amount = parseFloat(newTransAmount);
      const categoryId = parseInt(newTransCategoryId);
      const personId = parseInt(newTransPersonId);

      if (!newTransDesc.trim()) throw new Error('Descrição é obrigatória');
      if (isNaN(amount) || amount <= 0) throw new Error('Valor inválido');
      if (isNaN(categoryId)) throw new Error('Selecione uma categoria');
      if (isNaN(personId)) throw new Error('Selecione uma pessoa');

      api.createTransaction(newTransDesc.trim(), amount, newTransType, categoryId, personId);
      setNewTransDesc('');
      setNewTransAmount('');
      setNewTransCategoryId('');
      setNewTransPersonId('');
      loadAllData();
      showMessage('success', 'Transação cadastrada com sucesso!');
    } catch (error) {
      showMessage('error', (error as Error).message);
    }
  };

  // Filtrar categorias disponíveis baseado no tipo de transação
  const getAvailableCategories = () => {
    return categories.filter(cat => 
      cat.purpose === 'both' || cat.purpose === newTransType
    );
  };
  // === RENDERIZAÇÃO ===
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
            <DollarSign className="text-indigo-600" />
            Sistema de Controle de Gastos Residenciais
          </h1>
          <p className="text-gray-600 mt-2">Gerencie suas finanças de forma simples e eficiente</p>
        </div>

        {/* Mensagem de Feedback */}
        {message && (
          <div className={`p-4 rounded-lg mb-6 ${
            message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
            {message.text}
          </div>
        )}

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-lg mb-6">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('people')}
              className={`flex-1 p-4 font-semibold flex items-center justify-center gap-2 ${
                activeTab === 'people' ? 'bg-indigo-600 text-white' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Users size={20} />
              Pessoas
            </button>
            <button
              onClick={() => setActiveTab('categories')}
              className={`flex-1 p-4 font-semibold flex items-center justify-center gap-2 ${
                activeTab === 'categories' ? 'bg-indigo-600 text-white' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Tag size={20} />
              Categorias
            </button>
            <button
              onClick={() => setActiveTab('transactions')}
              className={`flex-1 p-4 font-semibold flex items-center justify-center gap-2 ${
                activeTab === 'transactions' ? 'bg-indigo-600 text-white' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <DollarSign size={20} />
              Transações
            </button>
            <button
              onClick={() => setActiveTab('reports')}
              className={`flex-1 p-4 font-semibold flex items-center justify-center gap-2 ${
                activeTab === 'reports' ? 'bg-indigo-600 text-white' : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <BarChart3 size={20} />
              Relatórios
            </button>
          </div>

          <div className="p-6">
            {/* TAB: PESSOAS */}
            {activeTab === 'people' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Cadastro de Pessoas</h2>
                
                <div className="bg-gray-50 p-4 rounded-lg mb-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <input
                      type="text"
                      placeholder="Nome"
                      value={newPersonName}
                      onChange={(e) => setNewPersonName(e.target.value)}
                      className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                    <input
                      type="number"
                      placeholder="Idade"
                      value={newPersonAge}
                      onChange={(e) => setNewPersonAge(e.target.value)}
                      className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                    <button
                      onClick={handleCreatePerson}
                      className="bg-indigo-600 text-white p-3 rounded-lg hover:bg-indigo-700 flex items-center justify-center gap-2 font-semibold"
                    >
                      <Plus size={20} />
                      Adicionar
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  {people.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">Nenhuma pessoa cadastrada</p>
                  ) : (
                    people.map(person => (
                      <div key={person.id} className="bg-white border border-gray-200 p-4 rounded-lg flex justify-between items-center hover:shadow-md transition-shadow">
                        <div>
                          <h3 className="font-semibold text-gray-800">{person.name}</h3>
                          <p className="text-gray-600 text-sm">{person.age} anos</p>
                        </div>
                        <button
                          onClick={() => handleDeletePerson(person.id)}
                          className="text-red-600 hover:bg-red-50 p-2 rounded-lg transition-colors"
                        >
                          <Trash2 size={20} />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* TAB: CATEGORIAS */}
            {activeTab === 'categories' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Cadastro de Categorias</h2>
                
                <div className="bg-gray-50 p-4 rounded-lg mb-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <input
                      type="text"
                      placeholder="Descrição"
                      value={newCategoryDesc}
                      onChange={(e) => setNewCategoryDesc(e.target.value)}
                      className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                    <select
                      value={newCategoryPurpose}
                      onChange={(e) => setNewCategoryPurpose(e.target.value as any)}
                      className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    >
                      <option value="both">Ambas</option>
                      <option value="expense">Apenas Despesas</option>
                      <option value="income">Apenas Receitas</option>
                    </select>
                    <button
                      onClick={handleCreateCategory}
                      className="bg-indigo-600 text-white p-3 rounded-lg hover:bg-indigo-700 flex items-center justify-center gap-2 font-semibold"
                    >
                      <Plus size={20} />
                      Adicionar
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  {categories.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">Nenhuma categoria cadastrada</p>
                  ) : (
                    categories.map(category => (
                      <div key={category.id} className="bg-white border border-gray-200 p-4 rounded-lg hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-semibold text-gray-800">{category.description}</h3>
                            <span className={`inline-block mt-2 px-3 py-1 rounded-full text-sm font-medium ${
                              category.purpose === 'expense' ? 'bg-red-100 text-red-800' :
                              category.purpose === 'income' ? 'bg-green-100 text-green-800' :
                              'bg-blue-100 text-blue-800'
                            }`}>
                              {category.purpose === 'expense' ? 'Despesa' :
                               category.purpose === 'income' ? 'Receita' : 'Ambas'}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* TAB: TRANSAÇÕES */}
            {activeTab === 'transactions' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Cadastro de Transações</h2>
                
                <div className="bg-gray-50 p-4 rounded-lg mb-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <input
                      type="text"
                      placeholder="Descrição"
                      value={newTransDesc}
                      onChange={(e) => setNewTransDesc(e.target.value)}
                      className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                    <input
                      type="number"
                      step="0.01"
                      placeholder="Valor"
                      value={newTransAmount}
                      onChange={(e) => setNewTransAmount(e.target.value)}
                      className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <select
                      value={newTransType}
                      onChange={(e) => setNewTransType(e.target.value as any)}
                      className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    >
                      <option value="expense">Despesa</option>
                      <option value="income">Receita</option>
                    </select>
                    <select
                      value={newTransCategoryId}
                      onChange={(e) => setNewTransCategoryId(e.target.value)}
                      className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    >
                      <option value="">Selecione a Categoria</option>
                      {getAvailableCategories().map(cat => (
                        <option key={cat.id} value={cat.id}>{cat.description}</option>
                      ))}
                    </select>
                    <select
                      value={newTransPersonId}
                      onChange={(e) => setNewTransPersonId(e.target.value)}
                      className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    >
                      <option value="">Selecione a Pessoa</option>
                      {people.map(person => (
                        <option key={person.id} value={person.id}>{person.name}</option>
                      ))}
                    </select>
                  </div>
                  <button
                    onClick={handleCreateTransaction}
                    className="w-full mt-4 bg-indigo-600 text-white p-3 rounded-lg hover:bg-indigo-700 flex items-center justify-center gap-2 font-semibold"
                  >
                    <Plus size={20} />
                    Adicionar Transação
                  </button>
                </div>

                <div className="space-y-3">
                  {transactions.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">Nenhuma transação cadastrada</p>
                  ) : (
                    transactions.map(trans => {
                      const person = people.find(p => p.id === trans.personId);
                      const category = categories.find(c => c.id === trans.categoryId);
                      return (
                        <div key={trans.id} className="bg-white border border-gray-200 p-4 rounded-lg hover:shadow-md transition-shadow">
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <h3 className="font-semibold text-gray-800">{trans.description}</h3>
                              <div className="mt-2 space-y-1">
                                <p className="text-sm text-gray-600">Pessoa: {person?.name}</p>
                                <p className="text-sm text-gray-600">Categoria: {category?.description}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className={`text-2xl font-bold ${
                                trans.type === 'income' ? 'text-green-600' : 'text-red-600'
                              }`}>
                                {trans.type === 'income' ? '+' : '-'} R$ {trans.amount.toFixed(2)}
                              </p>
                              <span className={`inline-block mt-2 px-3 py-1 rounded-full text-sm font-medium ${
                                trans.type === 'income' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                              }`}>
                                {trans.type === 'income' ? 'Receita' : 'Despesa'}
                              </span>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            )}

            {/* TAB: RELATÓRIOS */}
            {activeTab === 'reports' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Relatórios Financeiros</h2>
                
                {/* Relatório por Pessoa */}
                <div className="mb-8">
                  <h3 className="text-xl font-semibold text-gray-700 mb-4 flex items-center gap-2">
                    <Users size={24} />
                    Totais por Pessoa
                  </h3>
                  <div className="space-y-3">
                    {(() => {
                      const { summaries, totalBalance } = api.getPersonSummaries();
                      return (
                        <>
                          {summaries.map(summary => (
                            <div key={summary.person.id} className="bg-white border border-gray-200 p-4 rounded-lg">
                              <h4 className="font-semibold text-gray-800 mb-3">{summary.person.name}</h4>
                              <div className="grid grid-cols-3 gap-4">
                                <div className="text-center">
                                  <p className="text-sm text-gray-600 mb-1">Receitas</p>
                                  <p className="text-green-600 font-bold flex items-center justify-center gap-1">
                                    <TrendingUp size={16} />
                                    R$ {summary.totalIncome.toFixed(2)}
                                  </p>
                                </div>
                                <div className="text-center">
                                  <p className="text-sm text-gray-600 mb-1">Despesas</p>
                                  <p className="text-red-600 font-bold flex items-center justify-center gap-1">
                                    <TrendingDown size={16} />
                                    R$ {summary.totalExpense.toFixed(2)}
                                  </p>
                                </div>
                                <div className="text-center">
                                  <p className="text-sm text-gray-600 mb-1">Saldo</p>
                                  <p className={`font-bold ${summary.balance >= 0 ? 'text-blue-600' : 'text-orange-600'}`}>
                                    R$ {summary.balance.toFixed(2)}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ))}
                          <div className="bg-indigo-600 text-white p-4 rounded-lg">
                            <div className="flex justify-between items-center">
                              <h4 className="font-bold text-lg">SALDO GERAL TOTAL</h4>
                              <p className="text-2xl font-bold">R$ {totalBalance.toFixed(2)}</p>
                            </div>
                          </div>
                        </>
                      );
                    })()}
                  </div>
                </div>

                {/* Relatório por Categoria */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-700 mb-4 flex items-center gap-2">
                    <Tag size={24} />
                    Totais por Categoria
                  </h3>
                  <div className="space-y-3">
                    {(() => {
                      const { summaries, totalBalance } = api.getCategorySummaries();
                      return (
                        <>
                          {summaries.map(summary => (
                            <div key={summary.category.id} className="bg-white border border-gray-200 p-4 rounded-lg">
                              <h4 className="font-semibold text-gray-800 mb-3">{summary.category.description}</h4>
                              <div className="grid grid-cols-3 gap-4">
                                <div className="text-center">
                                  <p className="text-sm text-gray-600 mb-1">Receitas</p>
                                  <p className="text-green-600 font-bold">R$ {summary.totalIncome.toFixed(2)}</p>
                                </div>
                                <div className="text-center">
                                  <p className="text-sm text-gray-600 mb-1">Despesas</p>
                                  <p className="text-red-600 font-bold">R$ {summary.totalExpense.toFixed(2)}</p>
                                </div>
                                <div className="text-center">
                                  <p className="text-sm text-gray-600 mb-1">Saldo</p>
                                  <p className={`font-bold ${summary.balance >= 0 ? 'text-blue-600' : 'text-orange-600'}`}>
                                    R$ {summary.balance.toFixed(2)}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ))}
                          <div className="bg-purple-600 text-white p-4 rounded-lg">
                            <div className="flex justify-between items-center">
                              <h4 className="font-bold text-lg">SALDO GERAL TOTAL POR CATEGORIA</h4>
                              <p className="text-2xl font-bold">R$ {totalBalance.toFixed(2)}</p>
                            </div>
                          </div>
                        </>
                      );
                    })()}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}