# Loja Web Generica (Java Spring Boot + Angular)

Projeto de estudo gradual de uma loja web generica e adaptavel a diferentes segmentos de negocio, utilizando **Java 21 + Spring Boot 3.4** no backend, **Angular** no frontend e **PostgreSQL 16** via Docker Compose.

## Estrutura do Monorepo

```text
.
├── backend/              # API REST em Spring Boot (Java 21, JPA, Flyway, PostgreSQL)
├── frontend/             # Aplicacao web em Angular (standalone components, proxy /api)
├── docs/                 # Documentacao tecnica e guia de fundamentos para estudo
├── docker-compose.yml    # Servico PostgreSQL 16 para desenvolvimento local
└── openspec/             # Especificacoes e planejamento incremental das mudancas
```

## Material de Estudo

Para entender a fundo como a stack funciona comparada ao ecossistema Node.js, TypeScript e React, consulte o guia detalhado em:
- [Guia de Fundamentos Java & Spring Boot](docs/fundamentos-java-spring-angular.md)

## Pre-requisitos

- **Java JDK 21 (LTS)** (`java -version`)
- **Docker** com Docker Compose (`docker compose version`)
- **Node.js 20+** e **npm** (`node -v`, `npm -v`)

> Nao e necessario instalar Maven ou Angular CLI globalmente: o backend utiliza Maven Wrapper (`mvnw` / `mvnw.cmd`) e o frontend utiliza scripts `npm` (`npx ng`).

## Como Executar Localmente

### 1. Subir o banco de dados (PostgreSQL)

```bash
docker compose up -d
```

Para verificar o status do container:

```bash
docker compose ps
```

### 2. Executar o Backend (Spring Boot)

Na pasta `backend/`:

```powershell
# Windows (PowerShell)
.\mvnw.cmd spring-boot:run
```

```bash
# Linux / macOS
./mvnw spring-boot:run
```

A API ficara disponivel em `http://localhost:8080/api/v1`.

Para rodar os testes do backend:

```powershell
.\mvnw.cmd test
```

### 3. Executar o Frontend (Angular)

Na pasta `frontend/`:

```bash
npm install
npm start
```

A aplicacao web ficara disponivel em `http://localhost:4200` com proxy automatico de `/api` para `http://localhost:8080`.

Para rodar os testes e o build do frontend:

```bash
npm test -- --watch=false
npm run build
```

## Rotas Principais da Aplicacao

- `/` - Vitrine de produtos ativos com filtro por categoria e busca
- `/products/:id` - Detalhes completos do produto e atributos customizados
- `/admin/products` - Gestao de produtos (ativos/inativos) e atributos flexiveis
- `/admin/categories` - Gestao de categorias
- `/admin/settings` - Configuracoes basicas da loja (nome, descricao e moeda)

> Nota: Nesta primeira fase de estudo, as rotas `/admin/*` sao abertas para desenvolvimento local. Autenticacao e controle de acesso serao adicionados em uma fase futura.
