# Sistema de Controle de Gastos Residenciais

Sistema financeiro com backend .NET e frontend React para gerenciamento de receitas e despesas residenciais.

## Stack

-   **Backend**: .NET 8, Entity Framework Core, SQLite
-   **Frontend**: React 18, TypeScript, Tailwind CSS

## Funcionalidades

-   CRUD de pessoas, categorias e transações
-   Relatórios financeiros por pessoa e categoria
-   Validações de regras de negócio
-   Persistência com banco de dados

## Executar

**Backend:**

```bash
cd backend
dotnet restore
dotnet run
```

**Frontend:**

```bash
cd frontend
npm install
npm run dev
```

Acesse `http://localhost:5173`

## Estrutura

```
expense-tracker/
├── backend/          # API REST (.NET)
│   ├── Controllers/  # Endpoints
│   ├── Models/       # Entidades
│   └── Data/         # DbContext
└── frontend/         # SPA (React)
    └── src/
        └── App.tsx   # UI principal
```
