# Proposal

## Why

Precisamos construir uma loja web genérica e adaptável a diferentes segmentos de negócio utilizando Java com Spring Boot no backend e Angular no frontend, de forma incremental e orientada ao aprendizado. Começar por uma fundação sólida com persistência em PostgreSQL e um módulo completo de catálogo permite dominar todo o fluxo de desenvolvimento ponta a ponta (banco de dados, API REST, frontend e integração) antes de adicionar recursos mais complexos como carrinho, pedidos e autenticação.

## What Changes

- Criação da estrutura inicial do monorepo com backend em Spring Boot (Java) e frontend em Angular, além de ambiente local de banco de dados PostgreSQL via Docker Compose.
- Implementação da configuração básica da loja (nome, descrição e moeda padrão) para que a identidade da vitrine seja facilmente adaptada a qualquer negócio.
- Implementação do CRUD completo de categorias de produtos na API REST e gerenciamento no frontend.
- Implementação do CRUD completo de produtos genéricos com campos essenciais e atributos flexíveis (pares chave/valor), permitindo descrever itens de diferentes nichos (ex.: tamanho/cor para roupas, voltagem/marca para eletrônicos).
- Implementação da vitrine web em Angular com listagem de produtos, filtragem por categoria e termo de busca, página de detalhes do produto e telas administrativas simples para cadastro e edição de categorias, produtos e configurações da loja.
- Definição de pré-requisitos e verificação de ambiente local (JDK 17+ ou 21, Docker para PostgreSQL e Node.js para Angular).

## Capabilities

### New Capabilities

- `store-settings`: Configuração básica da loja (nome, descrição e moeda) exposta via API e aplicada na interface da vitrine.
- `catalog-categories`: Cadastro, consulta, atualização e remoção de categorias de produtos para organização do catálogo.
- `catalog-products`: Cadastro, consulta, filtragem, atualização e remoção de produtos genéricos com atributos flexíveis (chave/valor) e exibição na vitrine e na página de detalhes.

### Modified Capabilities

<!-- Nenhuma capacidade existente modificada nesta primeira entrega. -->

## Impact

- **Backend**: Novo projeto Spring Boot em `backend/` (Spring Web, Spring Data JPA, Spring Validation, driver PostgreSQL, Flyway para migrações de banco de dados).
- **Frontend**: Novo projeto Angular em `frontend/` (componentes standalone, roteamento, cliente HTTP tipado, proxy de desenvolvimento para a API).
- **Infraestrutura local**: Novo arquivo `docker-compose.yml` na raiz para subir o banco de dados PostgreSQL.
- **Ambiente de desenvolvimento**: A máquina atual possui apenas JRE 8 (`1.8.0_491`) no `PATH` e não possui Maven ou Angular CLI instalados globalmente; a implementação exigirá JDK 17 ou 21 (com Maven Wrapper `./mvnw`) e uso de `npx @angular/cli` (Node 24 já disponível).
- **Fora de escopo nesta fase**: Carrinho de compras, checkout, pedidos, meios de pagamento, upload binário de imagens e autenticação/autorização de usuários (planejados para mudanças futuras).
