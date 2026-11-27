# Design

## Context

Este é um projeto greenfield construído para estudo gradual de Java com Spring Boot no backend e Angular no frontend (ver `proposal.md` para motivação e escopo). O repositório atual contém apenas a estrutura inicial do OpenSpec.

Restrições observadas no ambiente local:
- Node.js `v24.12.0`, npm `11.14.1` e Docker `29.7.2` já estão instalados e disponíveis no `PATH`.
- O Java atualmente no `PATH` é apenas JRE `1.8.0_491`, e não há instalação global de Maven (`mvn`) ou Angular CLI (`ng`). Para Spring Boot 3.x é necessário JDK 17 ou 21; o projeto adotará Maven Wrapper (`mvnw` / `mvnw.cmd`) no backend e `npx @angular/cli` / scripts npm no frontend para reduzir dependências globais.

## Goals / Non-Goals

**Goals:**
- Estabelecer uma arquitetura clara, idiomática e didática separando responsabilidades em camadas no backend e por domínio/funcionalidade no frontend.
- Garantir persistência real desde o primeiro passo usando PostgreSQL em contêiner Docker com migrações SQL versionadas via Flyway.
- Suportar produtos genéricos de qualquer segmento usando atributos flexíveis chave/valor sem complexidade excessiva de modelagem.
- Fornecer um contrato REST consistente com tratamento padronizado de erros para facilitar o entendimento da comunicação Angular <-> Spring Boot.

**Non-Goals:**
- Não implementar autenticação, controle de acesso (Spring Security / JWT) ou perfis de usuário nesta fase.
- Não implementar carrinho de compras, pedidos, pagamentos ou upload de arquivos de imagem (usaremos apenas `imageUrl` nesta etapa).
- Não configurar pipeline de CI/CD ou deploy em nuvem nesta fase.

## Decisions

### 1. Estrutura de Monorepo (`backend/`, `frontend/`, `docker-compose.yml`)
- **Decisão**: Manter backend e frontend no mesmo repositório em diretórios irmãos (`backend/` e `frontend/`), com `docker-compose.yml` na raiz para subir o PostgreSQL.
- **Motivo**: Facilita o estudo conjunto das duas stacks, o versionamento sincronizado de contratos de API e a evolução incremental via OpenSpec.
- **Alternativas consideradas**: Repositórios separados (aumenta atrito para estudo inicial) ou servir o bundle Angular de dentro dos resources do Spring Boot (mistura ciclos de build e dificulta o uso do hot-reload do Angular).

### 2. Stack Backend: Java 21 (LTS) + Spring Boot 3.4.x + Arquitetura em Camadas
- **Decisão**: Usar Java 21 (LTS) com Spring Boot 3.4.x, Maven Wrapper (`./mvnw`), Spring Web, Spring Data JPA, Spring Validation e Flyway. Organizar pacotes por feature/camada clara (`config`, `exception`, `settings`, `category`, `product`), separando entidades JPA de DTOs (usando Java `record`).
- **Motivo**: Java 21 é a versão LTS moderna amplamente adotada com Spring Boot 3.x. Separar Entidades de DTOs evita vazamento do modelo de banco na API e ensina boas práticas desde o início.
- **Alternativas consideradas**: Expor entidades JPA diretamente nos controllers (mais curto, porém antipadrão que gera acoplamento e problemas de serialização) ou usar Gradle (Maven tem curva inicial mais previsível com Spring Boot).

### 3. Persistência de Atributos Flexíveis com `JSONB` no PostgreSQL
- **Decisão**: Armazenar `attributes` da tabela `products` em uma coluna `JSONB` (default `'{}'::jsonb`), mapeada na entidade JPA como `Map<String, String>` usando `@JdbcTypeCode(SqlTypes.JSON)` nativo do Hibernate 6.
- **Motivo**: Permite que qualquer segmento de negócio salve pares chave/valor arbitrários (ex.: `cor`, `tamanho`, `voltagem`, `peso`) com leitura/escrita simples, sem tabelas extras de junção (EAV), preservando a possibilidade futura de consultas e índices GIN no PostgreSQL.
- **Alternativas consideradas**: Modelo EAV (`product_attributes` com tabela filha) — mais verboso para CRUD e consultas simples neste estágio; ou texto JSON sem tipo — perde validação e recursos do PostgreSQL.

### 4. Versionamento de Schema com Flyway e `ddl-auto: validate`
- **Decisão**: Desabilitar geração automática de schema do Hibernate (`spring.jpa.hibernate.ddl-auto=validate`) e controlar o banco explicitamente com migrações Flyway (`V1__create_catalog_tables.sql` e `V2__seed_initial_data.sql` com configuração padrão da loja e exemplos opcionais ou apenas a linha inicial de `store_settings`).
- **Motivo**: Ensina o fluxo profissional de evolução de banco de dados e garante que o schema em PostgreSQL seja reproduzível a cada inicialização.
- **Alternativas consideradas**: `ddl-auto: update` (esconde mudanças de schema e pode deixar o banco inconsistente).

### 5. Contrato REST e Tratamento Padronizado de Erros
- **Decisão**: Expor API sob o prefixo `/api/v1`:
  - `GET /api/v1/store-settings` e `PUT /api/v1/store-settings`
  - `GET /api/v1/categories`, `GET /api/v1/categories/{id}`, `POST /api/v1/categories`, `PUT /api/v1/categories/{id}`, `DELETE /api/v1/categories/{id}`
  - `GET /api/v1/products` (query params opcionais: `categoryId`, `search`, `active`), `GET /api/v1/products/{id}`, `POST /api/v1/products`, `PUT /api/v1/products/{id}`, `DELETE /api/v1/products/{id}`
  - Usar `@RestControllerAdvice` retornando `ProblemDetail` (RFC 7807) para erros 400 (validação com mapa de campos), 404 (não encontrado) e 409 (conflito de SKU/slug duplicado ou categoria em uso).
- **Motivo**: Dá ao frontend Angular respostas previsíveis para exibir mensagens claras de validação e erro.

### 6. Stack Frontend: Angular Moderno (Standalone Components + Signals + Proxy)
- **Decisão**: Criar o projeto Angular usando componentes standalone, roteamento nativo (`/`, `/products/:id`, `/admin/products`, `/admin/categories`, `/admin/settings`), serviços tipados com `HttpClient`, formulários reativos (`ReactiveFormsModule` com `FormArray` para editar atributos chave/valor) e `proxy.conf.json` redirecionando `/api` para `http://localhost:8080`. Configurar também CORS no Spring Boot para `http://localhost:4200`.
- **Motivo**: Alinha o aprendizado com o padrão atual do Angular (sem `NgModules` legados) e torna o formulário de atributos dinâmicos um ótimo exercício prático de `FormArray`.

## Risks / Trade-offs

- **[Ambiente local sem JDK 17/21 instalado]** → Mitigação: Incluir como primeira tarefa de preparação a instalação/configuração do JDK 21 (ex.: Eclipse Temurin via `winget` ou instalador) e validação com `java -version` antes de compilar o backend.
- **[Dependência de Docker ativo para rodar o backend]** → Mitigação: Fornecer `docker-compose.yml` simples com volume nomeado e instruções claras de `docker compose up -d`; para testes automatizados no backend, usar perfil de teste isolado (H2 em modo PostgreSQL ou Testcontainers) para permitir execução rápida de testes.
- **[Área administrativa aberta sem login nesta fase]** → Mitigação: Documentar explicitamente que `/admin/*` é aberto apenas nesta fase de estudo local e será protegido quando a mudança de autenticação for criada.
- **[Imagens por URL externa podem quebrar]** → Mitigação: Tratar ausência ou falha de carregamento de `imageUrl` na interface Angular exibindo um placeholder visual limpo.
