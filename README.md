# Java & Angular Store — Documentação do Projeto

[![Java 21](https://img.shields.io/badge/Java_21_LTS-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)](https://openjdk.org/projects/jdk/21/)
[![Spring Boot](https://img.shields.io/badge/Spring_Boot_3.4-6DB33F?style=for-the-badge&logo=spring&logoColor=white)](https://spring.io/projects/spring-boot)
[![Angular](https://img.shields.io/badge/Angular_21-DD0031?style=for-the-badge&logo=angular&logoColor=white)](https://angular.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL_16-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![JaCoCo](https://img.shields.io/badge/Coverage-92%25-brightgreen?style=for-the-badge&logo=jacoco&logoColor=white)]()
[![Flyway](https://img.shields.io/badge/Flyway-CC0202?style=for-the-badge&logo=flyway&logoColor=white)](https://flywaydb.org/)
[![Vitest](https://img.shields.io/badge/Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white)](https://vitest.dev/)

> **Versão:** 1.0.0-MVP  
> **Status:** Concluído & 100% Funcional  
> **Arquitetura:** Monorepo Full Stack com Clean Architecture, SOLID e Motor Multi-Tema Dinâmico  
> **Cobertura de Testes:** 92% de instruções (JaCoCo) no Backend | 29 Testes Unitários no Frontend (Vitest)  
> **Repositório:** `java-angular-store/`

---

## Índice

1. [Visão Geral](#visão-geral)
2. [Arquitetura & Princípios de Design](#arquitetura--princípios-de-design)
3. [Diagrama de Solução](#diagrama-de-solução)
4. [Stack Tecnológica](#stack-tecnológica)
5. [Estrutura do Monorepo](#estrutura-do-monorepo)
6. [Motor Multi-Tema Dinâmico & Contraste Algorítmico](#motor-multi-tema-dinâmico--contraste-algorítmico)
7. [Estratégia e Isolamento de Testes](#estratégia-e-isolamento-de-testes)
8. [Endpoints da API REST (v1)](#endpoints-da-api-rest-v1)
9. [Modelo Relacional e Migrações (Flyway)](#modelo-relacional-e-migrações-flyway)
10. [Pré-requisitos](#pré-requisitos)
11. [Instalação e Execução Local](#instalação-e-execução-local)
12. [Comandos de Desenvolvimento e Qualidade](#comandos-de-desenvolvimento-e-qualidade)
13. [Licença e Contribuição](#licença-e-contribuição)

---

## Visão Geral

O **Java & Angular Store** é uma plataforma de e-commerce e catálogo online adaptável a múltiplos nichos de mercado (tecnologia, vestuário, móveis, cosméticos). Desenvolvida sob o padrão Monorepo, combina o poder e a tipagem estrita do **Java 21 com Spring Boot 3.4** no backend com a velocidade e reatividade do **Angular 21 Standalone Components** no frontend.

### Destaques da Solução

- **Catálogo Dinâmico com Atributos Flexíveis (JSONB):** Permite especificar especificações técnicas arbitrárias (ex: memória, voltagem, tamanho) sem necessidade de alterar o esquema da tabela.
- **Painel Administrativo Completo:** Gestão unificada de catálogo, categorias, precificação, inventário e branding da loja em tempo real.
- **Motor Multi-Tema com Detecção Algorítmica de Contraste:** Suporte a presets prontos (Ocean Blue, Dark Emerald, Warm Sunset) e customização livre com injeção de CSS custom properties em tempo de execução e ajuste dinâmico de contraste de cards/bordas via fórmula de luminância relativa.
- **Exceções Semânticas de Domínio e Tratamento RFC 7807:** Respostas de erro padronizadas em `ProblemDetail` (HTTP 400, 404, 409, 422).
- **Cobertura de Testes de 92% com Isolamento Hermético de Banco:** 39 testes no backend e 29 no frontend com zero risco de poluir dados do banco de desenvolvimento ou produção.

---

## Arquitetura & Princípios de Design

A plataforma foi construída seguindo as melhores práticas corporativas de engenharia de software:

- **Clean Architecture & Separação em Camadas:** Controladores REST desacoplados da lógica de negócio (`Controller` -> `Service` -> `Repository`).
- **Single Responsibility Principle (SRP):**
  - Manipulação de estilos dinâmicos e cálculos de cor encapsulados exclusivamente no `ThemeService`.
  - Templates e estilos Angular completamente desacoplados em arquivos dedicados (`.html`, `.scss`, `.ts`).
- **Single Source of Truth para UI Texts:** Dicionário tipado e imutável (`UI_TEXTS`) centralizando todas as mensagens, rótulos, botões e placeholders do frontend.
- **Zero Magic Numbers/Strings:** Constantes semânticas declaradas para valores padrão de tema, moedas e fallbacks de configuração.

---

## Diagrama de Solução

```mermaid
graph TD
    Client["Browser / SPA Client"] -->|HTTP / JSON (Proxy :4200)| App["Angular 21 Frontend"]
    
    subgraph Frontend ["Frontend Layer (Angular 21 Standalone)"]
        App --> StoreSvc["StoreService (HttpClient)"]
        App --> ThemeSvc["ThemeService (CSS Engine)"]
        App --> HomeComp["HomeComponent (Catálogo)"]
        App --> DetailComp["ProductDetailComponent"]
        App --> AdminComp["AdminComponent (Gestão)"]
    end

    StoreSvc -->|REST / JSON :8080/api/v1| API["Spring Boot 3.4 REST API"]

    subgraph Backend ["Backend Layer (Java 21 / Spring Boot)"]
        API --> Handlers["GlobalExceptionHandler (RFC 7807)"]
        API --> Controllers["REST Controllers (Category, Product, Settings)"]
        Controllers --> Services["Domain Services"]
        Services --> Repos["Spring Data JPA Repositories"]
    end

    Repos -->|JDBC / HikariPool| DB[(PostgreSQL 16 Engine)]
    Flyway["Flyway Migrations (v1..v4)"] -->|Schema Versioning| DB

    subgraph TestEnv ["Test Environment (Hermetic Isolation)"]
        MockTests["Unit Tests (Mockito Mocks)"] -.->|In-Memory| Services
        IntTests["Integration Tests (@ActiveProfiles)"] -.->|RAM Only| H2DB[(H2 In-Memory Database)]
    end
```

---

## Stack Tecnológica

### Backend

| Tecnologia | Versão | Finalidade |
| :--- | :--- | :--- |
| **Java JDK** | 21 (LTS) | Linguagem base com recursos modernos (Records, Pattern Matching) |
| **Spring Boot** | 3.4.5 | Framework corporativo para API RESTful |
| **Spring Data JPA** | 3.4.5 | Camada de persistência ORM baseada em Hibernate 6.6 |
| **Flyway** | 10.x | Versionamento automatizado e seguro de migrações SQL |
| **PostgreSQL** | 16 | Banco relacional robusto com suporte a colunas `JSONB` |
| **H2 Database** | 2.3 | Banco de dados efêmero em memória para isolamento total de testes |
| **JaCoCo** | 0.8.12 | Análise e relatório automatizado de cobertura de código |
| **JUnit 5 & Mockito**| 5.11 / 5.14 | Frameworks para testes unitários e de integração com MockMvc |

### Frontend

| Tecnologia | Versão | Finalidade |
| :--- | :--- | :--- |
| **Angular** | 21.2 | Framework SPA moderno com Standalone Components e Signals |
| **TypeScript** | 5.9 | Tipagem estática rigorosa para modelos e serviços |
| **SCSS** | 3.0 | Estilização modular com CSS Custom Properties dinâmicas |
| **Vitest** | 4.1 | Test runner de altíssima performance para suites unitárias |
| **RxJS** | 7.8 | Programação reativa assíncrona para comunicação HTTP |

---

## Estrutura do Monorepo

```text
java-angular-store/
├── backend/                             # API REST Spring Boot (Java 21)
│   ├── src/main/java/com/store/backend/
│   │   ├── category/                   # Domínio de Categorias (Entity, DTOs, Repo, Service, Controller)
│   │   ├── product/                    # Domínio de Produtos com JSONB (Entity, DTOs, Repo, Service, Controller)
│   │   ├── settings/                   # Domínio de Configurações da Loja e Temas
│   │   ├── exception/                  # Exceções semânticas e GlobalExceptionHandler RFC 7807
│   │   └── config/                     # Configurações Web e CORS
│   ├── src/main/resources/
│   │   ├── db/migration/               # Scripts Flyway versionados (V1 a V4)
│   │   └── application.yml             # Configurações do ambiente de desenvolvimento
│   └── src/test/                       # 39 Testes automatizados (Services, Controllers, Handlers)
│       └── resources/application-test.yml # Configuração H2 em memória exclusiva para testes
│
├── frontend/                            # Aplicação Web SPA (Angular 21)
│   ├── src/app/
│   │   ├── constants/ui-texts.ts       # Dicionário tipado único de textos e mensagens
│   │   ├── models/store.models.ts      # Interfaces TypeScript de Domínio e Presets
│   │   ├── services/
│   │   │   ├── store.service.ts        # Cliente HTTP para todas as entidades
│   │   │   ├── theme.service.ts        # Motor de CSS properties e contraste dinâmico
│   │   │   └── seo.service.ts          # Atualização de Meta Tags e Open Graph
│   │   └── pages/
│   │       ├── home/                   # Vitrine de produtos, filtros e busca (.html, .scss, .ts, .spec.ts)
│   │       ├── product-detail/         # Detalhes e especificações dinâmicas (.html, .scss, .ts, .spec.ts)
│   │       └── admin/                  # Painel gerencial e estúdio de temas (.html, .scss, .ts, .spec.ts)
│   └── angular.json                    # Configuração de build e Vitest unit-test runner
│
├── docker-compose.yml                   # Container PostgreSQL 16 para desenvolvimento local
├── openspec/                            # Histórico rastreável de mudanças com OpenSpec
└── README.md                            # Documentação técnica do projeto
```

---

## Motor Multi-Tema Dinâmico & Contraste Algorítmico

Um dos principais diferenciais da plataforma é o `ThemeService`, que permite aos lojistas escolher presets de cores prontos ou customizar livremente cada elemento visual do storefront (cabeçalho, fundo da página, textos, botões e rodapé).

### Algoritmo de Luminância Relativa

Para evitar problemas comuns onde o lojista seleciona um fundo escuro e os cards de produtos permanecem com contraste inadequado, o sistema calcula a luminância relativa de qualquer cor hexadecimal configurada:

$$\text{Luminância} = 0.299 \times R + 0.587 \times G + 0.114 \times B$$

Se o valor calculado for inferior a `128`, a plataforma chaveia automaticamente o design para o modo escuro:
- `--card-bg`: alternado para tom grafite `#1e293b`.
- `--card-border`: alternado para contraste suave `#334155`.
- `--muted-text`: alternado para `#94a3b8`.
- Sincronização direta com `document.body.style.backgroundColor`, eliminando bordas residuais da viewport.

---

## Estratégia e Isolamento de Testes

A arquitetura foi desenhada com **isolamento estrito de ambientes**:

```
[ Camada de Teste ]                 [ Ambiente de Execução ]        [ Dependência Externa ]
Testes Unitários de Serviços    ->  Mockito Mocks (JVM)         ->  Nenhuma (0ms de rede)
Testes de Controladores REST    ->  MockMvc Standalone Setup    ->  Nenhuma (sem servidor real)
Testes de Integração / Contexto ->  Spring Boot Test Profile   ->  H2 Database (RAM efêmera)
PostgreSQL Docker (Porta 5432)  ->  Ambiente de Desenvolvimento ->  Totalmente intocado nos testes
```

### Métricas de Cobertura Consolidadas

- **Backend:** **92%** de instruções cobertas no relatório JaCoCo (`target/site/jacoco/index.html`).
- **Frontend:** **29 testes** unitários cobrindo 100% dos serviços de tema, API e componentes de página.

---

## Endpoints da API REST (v1)

| Método | Rota | Descrição | Status Retornado |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/v1/store-settings` | Recupera as configurações e tema ativo da loja | `200 OK` |
| `PUT` | `/api/v1/store-settings` | Atualiza nome, moeda, logotipo e paleta de cores | `200 OK`, `400 Bad Request` |
| `GET` | `/api/v1/categories` | Lista todas as categorias ordenadas alfabeticamente | `200 OK` |
| `GET` | `/api/v1/categories/{id}` | Busca categoria por ID | `200 OK`, `404 Not Found` |
| `POST` | `/api/v1/categories` | Cadastra nova categoria com validação de slug único | `201 Created`, `409 Conflict` |
| `PUT` | `/api/v1/categories/{id}` | Atualiza nome e slug da categoria | `200 OK`, `404 Not Found`, `409 Conflict` |
| `DELETE` | `/api/v1/categories/{id}` | Remove categoria (bloqueado se houver produtos vinculados) | `204 No Content`, `409 Conflict` |
| `GET` | `/api/v1/products` | Lista produtos com filtros (`categoryId`, `active`, `search`) | `200 OK` |
| `GET` | `/api/v1/products/{id}` | Recupera detalhes e atributos JSONB do produto | `200 OK`, `404 Not Found` |
| `POST` | `/api/v1/products` | Cadastra produto validando unicidade de SKU e categoria | `201 Created`, `404 Not Found`, `409 Conflict` |
| `PUT` | `/api/v1/products/{id}` | Atualiza informações e atributos de produto existente | `200 OK`, `404 Not Found` |
| `DELETE` | `/api/v1/products/{id}` | Remove produto do catálogo | `204 No Content`, `404 Not Found` |

---

## Modelo Relacional e Migrações (Flyway)

O banco de dados é gerenciado por migrações incrementais do Flyway:

1. **`V1__create_catalog_tables.sql`**: Criação das tabelas relacionais `tb_categories` e `tb_products`, incluindo índice único para `slug` e coluna `attributes` em formato `JSONB`.
2. **`V2__seed_store_settings.sql`**: Criação da tabela `tb_store_settings` e inserção do registro padrão (ID fixo = 1).
3. **`V3__add_store_branding_columns.sql`**: Adição de colunas para logotipo e paletas customizadas.
4. **`V4__add_theme_customization_columns.sql`**: Suporte completo a cores independentes de cabeçalho, corpo, texto e rodapé.

---

## Pré-requisitos

- **Java JDK 21 (LTS)** instalado e configurado.
- **Node.js 20+** e **npm**.
- **Docker** e **Docker Compose**.

> O projeto inclui os binários do Maven Wrapper (`mvnw` / `mvnw.cmd`). Não é necessário instalar o Maven globalmente.

---

## Instalação e Execução Local

### 1. Iniciar o Banco de Dados (PostgreSQL)

```bash
docker compose up -d
```

### 2. Iniciar o Backend (Spring Boot)

```bash
# Navegar até a pasta do backend
cd backend

# No Windows (PowerShell)
.\mvnw.cmd spring-boot:run

# No Linux / macOS
./mvnw spring-boot:run
```

A API estará acessível em: `http://localhost:8080/api/v1`.

### 3. Iniciar o Frontend (Angular)

Em outro terminal:

```bash
# Navegar até a pasta do frontend
cd frontend

# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm start
```

A aplicação web estará acessível em: `http://localhost:4200` (com proxy automático roteando `/api/*` para a porta `8080`).

---

## Comandos de Desenvolvimento e Qualidade

### Executar Testes do Backend & Gerar Relatório de Cobertura

```powershell
cd backend
.\mvnw.cmd test jacoco:report
```
*O relatório detalhado em HTML estará disponível em `backend/target/site/jacoco/index.html`.*

### Executar Testes do Frontend (Vitest)

```bash
cd frontend
npx ng test --watch=false
```

### Compilar Frontend para Produção

```bash
cd frontend
npm run build
```

---

## Licença e Contribuição

Este projeto foi construído para demonstrar padrões arquiteturais modernos de alta complexidade em Java e Angular. Contribuições, sugestões e issues são sempre bem-vindas.

Distribuído sob a licença **MIT**.
