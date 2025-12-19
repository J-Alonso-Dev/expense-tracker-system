# Sistema de Controle de Gastos Residenciais

## 📋 Índice
1. [Visão Geral](#visão-geral)
2. [Arquitetura](#arquitetura)
3. [Tecnologias Utilizadas](#tecnologias-utilizadas)
4. [Estrutura do Projeto](#estrutura-do-projeto)
5. [Configuração e Instalação](#configuração-e-instalação)
6. [Funcionalidades](#funcionalidades)
7. [Regras de Negócio](#regras-de-negócio)
8. [API Endpoints](#api-endpoints)
9. [Modelo de Dados](#modelo-de-dados)
10. [Testes e Validações](#testes-e-validações)

---

## 🎯 Visão Geral

Sistema completo para controle de gastos residenciais desenvolvido com arquitetura moderna separando backend (API RESTful) e frontend (Single Page Application). O sistema permite gerenciar pessoas, categorias e transações financeiras com validações robustas e relatórios detalhados.

### Objetivo
Implementar um sistema de controle de gastos residenciais que permita:
- Cadastrar e gerenciar pessoas
- Organizar transações em categorias
- Registrar receitas e despesas
- Gerar relatórios financeiros consolidados
- Manter dados persistidos após reinicialização

---

## 🏗️ Arquitetura

### Padrão Arquitetural
O projeto segue uma **arquitetura em camadas** com separação clara entre:

```
┌─────────────────────────────────────┐
│         Frontend (React)            │
│   - Interface do Usuário            │
│   - Validações Client-Side          │
│   - Estado Local (React State)      │
└──────────────┬──────────────────────┘
               │ HTTP/JSON
               │
┌──────────────▼──────────────────────┐
│       Backend (Web API .NET)        │
│   - Controllers (Endpoints)         │
│   - Business Logic                  │
│   - Validações Server-Side          │
└──────────────┬──────────────────────┘
               │ Entity Framework
               │
┌──────────────▼──────────────────────┐
│    Persistência (SQLite/SQL)        │
│   - Modelo de Dados                 │
│   - Relacionamentos                 │
│   - Constraints                     │
└─────────────────────────────────────┘
```

### Princípios Aplicados

1. **Separation of Concerns**: Backend e Frontend completamente independentes
2. **RESTful API**: Endpoints seguem convenções REST
3. **Single Responsibility**: Cada classe/componente tem uma responsabilidade única
4. **DRY (Don't Repeat Yourself)**: Lógica reutilizável centralizada
5. **Clean Code**: Código autodocumentado com comentários explicativos

---

## 💻 Tecnologias Utilizadas

### Backend
- **Framework**: ASP.NET Core 8.0
- **Linguagem**: C# 12
- **ORM**: Entity Framework Core 8.0
- **Banco de Dados**: SQLite (desenvolvimento) / SQL Server (produção)
- **Documentação**: Swagger/OpenAPI

### Frontend
- **Framework**: React 18
- **Linguagem**: TypeScript 5
- **Estilização**: Tailwind CSS 3
- **Ícones**: Lucide React
- **Build Tool**: Vite

### DevOps
- **Controle de Versão**: Git
- **Repositório**: GitHub
- **Ambiente**: Cross-platform (Windows, Linux, macOS)

---

## 📁 Estrutura do Projeto

```
expense-tracker/
│
├── backend/                          # API .NET
│   ├── Controllers/                  # Endpoints da API
│   │   ├── PeopleController.cs      # CRUD de pessoas
│   │   ├── CategoriesController.cs  # CRUD de categorias
│   │   ├── TransactionsController.cs # CRUD de transações
│   │   └── ReportsController.cs     # Relatórios financeiros
│   │
│   ├── Models/                       # Modelos de domínio
│   │   ├── Person.cs                # Entidade Pessoa
│   │   ├── Category.cs              # Entidade Categoria
│   │   └── Transaction.cs           # Entidade Transação
│   │
│   ├── Data/                        # Camada de dados
│   │   └── ExpenseTrackerDbContext.cs # Contexto EF Core
│   │
│   ├── appsettings.json             # Configurações
│   ├── Program.cs                   # Ponto de entrada
│   └── expense-tracker.db           # Banco SQLite
│
├── frontend/                         # Aplicação React
│   ├── src/
│   │   ├── components/              # Componentes React
│   │   ├── services/                # Chamadas API
│   │   ├── types/                   # Tipos TypeScript
│   │   └── App.tsx                  # Componente principal
│   │
│   ├── package.json                 # Dependências
│   └── tsconfig.json                # Config TypeScript
│
└── README.md                         # Este arquivo
```

---

## ⚙️ Configuração e Instalação

### Pré-requisitos
- .NET 8.0 SDK ou superior
- Node.js 18+ e npm
- Git

### Backend - Instalação

```bash
# 1. Clone o repositório
git clone https://github.com/seu-usuario/expense-tracker.git
cd expense-tracker/backend

# 2. Restaurar dependências
dotnet restore

# 3. Criar banco de dados
dotnet ef database update

# 4. Executar aplicação
dotnet run
# API disponível em: https://localhost:5001
```

### Frontend - Instalação

```bash
# 1. Navegar para pasta frontend
cd frontend

# 2. Instalar dependências
npm install

# 3. Executar aplicação
npm run dev
# App disponível em: http://localhost:5173
```

### Configuração do Banco de Dados

**appsettings.json** (Backend)
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Data Source=expense-tracker.db"
  },
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning"
    }
  }
}
```

Para usar SQL Server em produção:
```json
{
  "ConnectionStrings": {
    "DefaultConnection": "Server=localhost;Database=ExpenseTracker;Trusted_Connection=True;TrustServerCertificate=True"
  }
}
```

---

## ✨ Funcionalidades

### 1. Gestão de Pessoas
- ✅ **Criar** pessoa com nome e idade
- ✅ **Listar** todas as pessoas cadastradas
- ✅ **Deletar** pessoa (remove automaticamente suas transações)
- ✅ Validação de idade positiva

### 2. Gestão de Categorias
- ✅ **Criar** categoria com descrição e finalidade
- ✅ **Listar** todas as categorias
- ✅ Finalidades: Despesa, Receita ou Ambas
- ✅ Validação de finalidade ao criar transação

### 3. Gestão de Transações
- ✅ **Criar** transação com valor, tipo, categoria e pessoa
- ✅ **Listar** todas as transações com dados relacionados
- ✅ Validação de valor positivo
- ✅ Validação de idade (menores de 18 só despesas)
- ✅ Validação de compatibilidade categoria/tipo

### 4. Relatórios Financeiros

#### Relatório por Pessoa
- Total de receitas por pessoa
- Total de despesas por pessoa
- Saldo individual (receitas - despesas)
- Saldo geral total consolidado

#### Relatório por Categoria
- Total de receitas por categoria
- Total de despesas por categoria
- Saldo por categoria
- Saldo geral total consolidado

---

## 📋 Regras de Negócio

### RN001: Deleção em Cascata de Pessoas
**Descrição**: Quando uma pessoa é deletada, todas as suas transações devem ser automaticamente removidas do sistema.

**Implementação**:
```csharp
// Configurado no DbContext
entity.HasMany(e => e.Transactions)
      .WithOne(e => e.Person)
      .HasForeignKey(e => e.PersonId)
      .OnDelete(DeleteBehavior.Cascade);
```

**Justificativa**: Manter integridade referencial e evitar transações órfãs.

---

### RN002: Restrição de Idade para Receitas
**Descrição**: Pessoas menores de 18 anos só podem registrar transações do tipo DESPESA. Transações de RECEITA são bloqueadas.

**Implementação**:
```csharp
if (person.Age < 18 && transaction.Type == TransactionType.Income)
{
    return BadRequest(new 
    { 
        message = "Menores de 18 anos só podem registrar despesas" 
    });
}
```

**Justificativa**: Regra de negócio específica do domínio financeiro residencial.

---

### RN003: Validação de Finalidade de Categoria
**Descrição**: O sistema deve restringir o uso de categorias conforme sua finalidade:
- Categoria de DESPESA não pode ser usada em transação de RECEITA
- Categoria de RECEITA não pode ser usada em transação de DESPESA
- Categoria AMBAS pode ser usada em qualquer tipo

**Implementação**:
```csharp
// Bloqueia receita em categoria de despesa
if (category.Purpose == CategoryPurpose.Expense && 
    transaction.Type == TransactionType.Income)
{
    return BadRequest("Esta categoria é apenas para despesas");
}

// Bloqueia despesa em categoria de receita
if (category.Purpose == CategoryPurpose.Income && 
    transaction.Type == TransactionType.Expense)
{
    return BadRequest("Esta categoria é apenas para receitas");
}
```

**Justificativa**: Garantir consistência semântica dos dados.

---

### RN004: Valores Positivos Obrigatórios
**Descrição**: Idade de pessoas e valores de transações devem ser sempre números positivos maiores que zero.

**Implementação**:
```csharp
// Validação de idade
if (person.Age <= 0)
{
    return BadRequest("Idade deve ser um número positivo");
}

// Validação de valor de transação
if (transaction.Amount <= 0)
{
    return BadRequest("O valor deve ser positivo");
}
```

**Justificativa**: Evitar dados inválidos no sistema.

---

## 🔌 API Endpoints

### Pessoas

#### `GET /api/people`
Lista todas as pessoas cadastradas.

**Response 200 OK**:
```json
[
  {
    "id": 1,
    "name": "João Silva",
    "age": 25
  },
  {
    "id": 2,
    "name": "Maria Santos",
    "age": 17
  }
]
```

---

#### `GET /api/people/{id}`
Obtém uma pessoa específica.

**Response 200 OK**:
```json
{
  "id": 1,
  "name": "João Silva",
  "age": 25
}
```

**Response 404 Not Found**:
```json
{
  "message": "Pessoa não encontrada"
}
```

---

#### `POST /api/people`
Cria uma nova pessoa.

**Request Body**:
```json
{
  "name": "João Silva",
  "age": 25
}
```

**Response 201 Created**:
```json
{
  "id": 1,
  "name": "João Silva",
  "age": 25
}
```

**Response 400 Bad Request**:
```json
{
  "message": "Nome é obrigatório"
}
```

---

#### `DELETE /api/people/{id}`
Deleta uma pessoa e todas suas transações.

**Response 200 OK**:
```json
{
  "message": "Pessoa e suas transações removidas com sucesso"
}
```

**Response 404 Not Found**:
```json
{
  "message": "Pessoa não encontrada"
}
```

---

### Categorias

#### `GET /api/categories`
Lista todas as categorias.

**Response 200 OK**:
```json
[
  {
    "id": 1,
    "description": "Alimentação",
    "purpose": 0  // 0=Expense, 1=Income, 2=Both
  }
]
```

---

#### `POST /api/categories`
Cria uma nova categoria.

**Request Body**:
```json
{
  "description": "Alimentação",
  "purpose": 0
}
```

**Response 201 Created**:
```json
{
  "id": 1,
  "description": "Alimentação",
  "purpose": 0
}
```

---

### Transações

#### `GET /api/transactions`
Lista todas as transações com dados relacionados.

**Response 200 OK**:
```json
[
  {
    "id": 1,
    "description": "Compra no supermercado",
    "amount": 150.50,
    "type": 0,  // 0=Expense, 1=Income
    "categoryId": 1,
    "personId": 1,
    "createdAt": "2024-12-18T10:30:00Z",
    "person": {
      "id": 1,
      "name": "João Silva",
      "age": 25
    },
    "category": {
      "id": 1,
      "description": "Alimentação",
      "purpose": 0
    }
  }
]
```

---

#### `POST /api/transactions`
Cria uma nova transação com validações completas.

**Request Body**:
```json
{
  "description": "Compra no supermercado",
  "amount": 150.50,
  "type": 0,
  "categoryId": 1,
  "personId": 1
}
```

**Response 201 Created**:
```json
{
  "id": 1,
  "description": "Compra no supermercado",
  "amount": 150.50,
  "type": 0,
  "categoryId": 1,
  "personId": 1,
  "createdAt": "2024-12-18T10:30:00Z"
}
```

**Response 400 Bad Request** (exemplos):
```json
{
  "message": "Menores de 18 anos só podem registrar despesas"
}
```
```json
{
  "message": "Esta categoria é apenas para despesas"
}
```
```json
{
  "message": "O valor deve ser positivo"
}
```

---

### Relatórios

#### `GET /api/reports/by-person`
Gera relatório consolidado por pessoa.

**Response 200 OK**:
```json
{
  "summaries": [
    {
      "person": {
        "id": 1,
        "name": "João Silva",
        "age": 25
      },
      "totalIncome": 5000.00,
      "totalExpense": 3200.00,
      "balance": 1800.00
    },
    {
      "person": {
        "id": 2,
        "name": "Maria Santos",
        "age": 17
      },
      "totalIncome": 0.00,
      "totalExpense": 150.00,
      "balance": -150.00
    }
  ],
  "totalBalance": 1650.00
}
```

---

#### `GET /api/reports/by-category`
Gera relatório consolidado por categoria.

**Response 200 OK**:
```json
{
  "summaries": [
    {
      "category": {
        "id": 1,
        "description": "Alimentação",
        "purpose": 0
      },
      "totalIncome": 0.00,
      "totalExpense": 2500.00,
      "balance": -2500.00
    },
    {
      "category": {
        "id": 2,
        "description": "Salário",
        "purpose": 1
      },
      "totalIncome": 5000.00,
      "totalExpense": 0.00,
      "balance": 5000.00
    }
  ],
  "totalBalance": 2500.00
}
```

---

## 🗄️ Modelo de Dados

### Diagrama ER

```
┌─────────────────┐
│     Person      │
├─────────────────┤
│ Id (PK)         │
│ Name            │
│ Age             │
└────────┬────────┘
         │ 1
         │
         │ N
┌────────▼────────┐
│  Transaction    │
├─────────────────┤
│ Id (PK)         │
│ Description     │
│ Amount          │
│ Type            │
│ PersonId (FK)   │◄────┐
│ CategoryId (FK) │     │
│ CreatedAt       │     │ N
└────────┬────────┘     │
         │              │
         │ N            │
         │              │
         │ 1            │
┌────────▼────────┐     │
│    Category     │─────┘
├─────────────────┤
│ Id (PK)         │
│ Description     │
│ Purpose         │
└─────────────────┘
```

### Person (Pessoa)
| Campo | Tipo | Restrições | Descrição |
|-------|------|------------|-----------|
| Id | int | PK, Identity | Identificador único |
| Name | string | Required, MaxLength(200) | Nome da pessoa |
| Age | int | Required, > 0 | Idade em anos |

**Relacionamentos**:
- 1:N com Transaction (uma pessoa tem várias transações)
- Cascade Delete (deletar pessoa remove suas transações)

---

### Category (Categoria)
| Campo | Tipo | Restrições | Descrição |
|-------|------|------------|-----------|
| Id | int | PK, Identity | Identificador único |
| Description | string | Required, MaxLength(200) | Descrição da categoria |
| Purpose | enum | Required | Finalidade (0=Expense, 1=Income, 2=Both) |

**Relacionamentos**:
- 1:N com Transaction (uma categoria tem várias transações)
- Restrict Delete (não permite deletar categoria com transações)

---

### Transaction (Transação)
| Campo | Tipo | Restrições | Descrição |
|-------|------|------------|-----------|
| Id | int | PK, Identity | Identificador único |
| Description | string | Required, MaxLength(500) | Descrição da transação |
| Amount | decimal(18,2) | Required, > 0 | Valor da transação |
| Type | enum | Required | Tipo (0=Expense, 1=Income) |
| PersonId | int | FK, Required | Referência à pessoa |
| CategoryId | int | FK, Required | Referência à categoria |
| CreatedAt | datetime | Required | Data/hora de criação |

**Relacionamentos**:
- N:1 com Person
- N:1 com Category

---

## 🧪 Testes e Validações

### Cenários de Teste Implementados

#### 1. Validação de Pessoa
```
✅ Criar pessoa com dados válidos
✅ Rejeitar pessoa com nome vazio
✅ Rejeitar pessoa com idade negativa ou zero
✅ Deletar pessoa e verificar remoção de transações
```

#### 2. Validação de Categoria
```
✅ Criar categoria com cada tipo de finalidade
✅ Rejeitar categoria com descrição vazia
✅ Listar categorias corretamente
```

#### 3. Validação de Transação
```
✅ Criar transação válida
✅ Rejeitar valor negativo ou zero
✅ Rejeitar receita para menor de 18 anos
✅ Rejeitar uso de categoria incompatível
✅ Rejeitar pessoa inexistente
✅ Rejeitar categoria inexistente
```

#### 4. Relatórios
```
✅ Calcular totais por pessoa corretamente
✅ Calcular saldo geral consolidado
✅ Calcular totais por categoria corretamente
✅ Verificar precisão decimal nos cálculos
```

### Executar Testes

```bash
# Backend - Testes unitários
cd backend
dotnet test

# Frontend - Testes de componentes
cd frontend
npm test
```

---

## 🎨 Qualidade e Boas Práticas

### Código Backend

✅ **Documentação XML**: Todos os métodos públicos documentados  
✅ **Validações**: Server-side em todos os endpoints  
✅ **Tratamento de Erros**: Respostas HTTP apropriadas  
✅ **Async/Await**: Operações assíncronas para melhor performance  
✅ **DTOs**: Separação entre modelos de domínio e resposta  
✅ **Dependency Injection**: Uso correto do DI do .NET  
✅ **Entity Framework**: Mapeamento ORM completo  

### Código Frontend

✅ **TypeScript**: Tipagem forte em todo o código  
✅ **Componentização**: Componentes reutilizáveis  
✅ **React Hooks**: useState, useEffect para gerenciamento de estado  
✅ **Validações Client-Side**: Feedback imediato ao usuário  
✅ **Responsividade**: Layout adaptável (Tailwind CSS)  
✅ **Acessibilidade**: Elementos semânticos e aria-labels  

### Princípios SOLID Aplicados

- **S**ingle Responsibility: Cada classe tem uma responsabilidade
- **O**pen/Closed: Extensível sem modificação (enums, interfaces)
- **L**iskov Substitution: Herança correta (não aplicável neste projeto)
- **I**nterface Segregation: Interfaces específicas
- **D**ependency Inversion: Dependência de abstrações (DbContext)

---

## 🚀 Deploy

### Backend - Azure App Service

```bash
# 1. Publicar aplicação
dotnet publish -c Release -o ./publish

# 2. Deploy para Azure
az webapp deployment source config-zip \
  --resource-group ExpenseTrackerRG \
  --name expense-tracker-api \
  --src ./publish.zip
```

### Frontend - Vercel/Netlify

```bash
# 1. Build de produção
npm run build

# 2. Deploy (Vercel CLI)
vercel --prod

# Ou (Netlify CLI)
netlify deploy --prod --dir=dist
```

---

## 📚 Referências

- [ASP.NET Core Documentation](https://docs.microsoft.com/aspnet/core)
- [Entity Framework Core](https://docs.microsoft.com/ef/core)
- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)

---

## 👥 Autor

Desenvolvido como projeto de avaliação técnica seguindo especificações fornecidas.

---

## 📄 Licença

Este projeto é de uso educacional e avaliativo.