# Tasks

## 1. Ambiente e Infraestrutura Local

- [x] 1.1 Verificar/instalar JDK 21 (LTS) no ambiente de desenvolvimento e confirmar via `java -version` que a versão ativa é Java 21
- [x] 1.2 Criar `docker-compose.yml` na raiz com serviço PostgreSQL 16 e volume persistente, e verificar que `docker compose up -d` sobe o banco pronto para conexões
- [x] 1.3 Criar `README.md` na raiz documentando pré-requisitos, estrutura do monorepo e comandos para iniciar banco, backend e frontend, verificando que todas as instruções correspondem aos arquivos do projeto

## 2. Fundação do Backend (Spring Boot e Flyway)

- [x] 2.1 Inicializar projeto Spring Boot 3.4.x em `backend/` com Maven Wrapper (`mvnw` / `mvnw.cmd`), Spring Web, Spring Data JPA, Spring Validation, PostgreSQL Driver, Flyway e Spring Boot Test, verificando que `./mvnw test` executa com sucesso
- [x] 2.2 Configurar `application.yml`, perfil isolado de testes (`application-test.yml`), CORS para `http://localhost:4200` e tratamento global de exceções (`@RestControllerAdvice` retornando `ProblemDetail` para 400, 404 e 409), verificando com testes unitários do manipulador global de erros
- [x] 2.3 Criar migrações Flyway (`V1__create_catalog_tables.sql` com `store_settings`, `categories` e `products` contendo `attributes JSONB`; `V2__seed_store_settings.sql` com configuração inicial padrão) e validar a inicialização do Spring Boot contra o PostgreSQL com `ddl-auto: validate`

## 3. API de Configurações da Loja (`store-settings`)

- [x] 3.1 Implementar entidade `StoreSettings`, repositório, DTOs (`record`), serviço e controller (`GET` e `PUT /api/v1/store-settings`) com validação de nome obrigatório e código de moeda de 3 letras, verificando com testes automatizados de consulta inicial, atualização válida e rejeição 400

## 4. API de Categorias (`catalog-categories`)

- [x] 4.1 Implementar entidade `Category`, repositório, DTOs, serviço e controller (`/api/v1/categories`) com listagem ordenada alfabeticamente, validação de slug único (409) e bloqueio de remoção quando houver produtos vinculados (409), verificando com testes automatizados cobrindo CRUD completo e cenários de erro

## 5. API de Produtos Genéricos (`catalog-products`)

- [x] 5.1 Implementar entidade `Product` (mapeando `attributes` como `Map<String, String>` em `JSONB`), repositório com filtros opcionais (`categoryId`, `search` case-insensitive e `active`), DTOs, serviço e controller (`/api/v1/products`) com validação de SKU único, preço/estoque >= 0 e existência da categoria, verificando com testes automatizados cobrindo CRUD, atributos flexíveis, filtragem e erros 400/404/409

## 6. Fundação do Frontend (Angular)

- [x] 6.1 Inicializar projeto Angular com componentes standalone e roteamento em `frontend/` via `npx @angular/cli`, configurar `proxy.conf.json` encaminhando `/api` para `http://localhost:8080` e verificar que `npm run build` conclui sem erros
- [x] 6.2 Criar interfaces TypeScript (`StoreSettings`, `Category`, `Product`), serviços HTTP (`StoreSettingsService`, `CategoryService`, `ProductService`) e layout principal com cabeçalho dinâmico exibindo o nome da loja e navegação entre Vitrine (`/`) e Administração (`/admin/*`), verificando com testes unitários dos serviços e build limpo

## 7. Vitrine e Detalhes do Produto no Frontend

- [x] 7.1 Implementar página da Vitrine (`/`) exibindo apenas produtos ativos com preço formatado na moeda configurada, placeholder para imagem ausente/inválida, filtro por categoria e busca por texto, verificando com testes unitários do componente
- [x] 7.2 Implementar página de Detalhes do Produto (`/products/:id`) exibindo descrição, SKU, categoria, disponibilidade de estoque, tabela/lista de atributos customizados (chave/valor) e tratamento amigável para produto inexistente (404), verificando com testes unitários do componente

## 8. Telas Administrativas no Frontend

- [x] 8.1 Implementar tela de Configurações da Loja (`/admin/settings`) com formulário reativo para atualizar nome, descrição, código e símbolo da moeda e atualizar o estado global da vitrine, verificando com testes unitários do formulário
- [x] 8.2 Implementar tela de Gestão de Categorias (`/admin/categories`) com listagem, criação, edição e remoção exibindo mensagens de erro da API, verificando com testes unitários do componente
- [x] 8.3 Implementar tela de Gestão de Produtos (`/admin/products`) listando produtos ativos e inativos e formulário reativo com `FormArray` para gerenciar pares chave/valor de atributos flexíveis, verificando com testes unitários do formulário dinâmico e `npm run build`

## 9. Verificação de Integração Ponta a Ponta

- [ ] 9.1 Executar PostgreSQL via Docker Compose, backend Spring Boot e frontend Angular em conjunto, validar o fluxo completo (editar nome/moeda da loja, cadastrar categoria, cadastrar produto com atributos customizados, filtrar na vitrine, abrir detalhes e editar/remover registros) e confirmar que todas as suítes de testes (`./mvnw test` e `npm test`) passam
