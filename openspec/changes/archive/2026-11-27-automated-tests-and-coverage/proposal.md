# Proposal

## Why

A base de código atual possui uma suíte de testes mínima (apenas 4 testes no backend e 2 testes no frontend), deixando regras de negócio críticas (validação de SKU único, slug duplicado, integridade de categorias, cálculo de tema) e endpoints desprotegidos contra regressões. Além disso, é essencial assegurar o isolamento estrito de ambiente para que nenhum teste automatizado execute contra o banco de dados PostgreSQL de produção ou desenvolvimento, garantindo testes rápidos, seguros e idempotentes.

## What Changes

- **Isolamento Total do Banco de Dados no Backend**:
  - Consolidação e validação do perfil `test` no Spring Boot utilizando banco de dados H2 100% em memória (`jdbc:h2:mem:...;MODE=PostgreSQL`).
  - Garantia de que os testes nunca alcancem a instância PostgreSQL em execução (Docker Compose / porta 5432).
  - Uso de mocks via Mockito (`@ExtendWith(MockitoExtension.class)`) para testes unitários de serviços sem necessidade de inicialização de banco.
- **Expansão da Cobertura de Testes no Backend**:
  - Testes unitários para `CategoryService` (regras de slug único, deleção impedida com produtos associados e tratamento de exceções semânticas).
  - Testes unitários para `ProductService` (regras de SKU único, vinculação de categoria obrigatória e atualização de catálogo).
  - Testes unitários para `StoreSettingsService` (aplicação de presets, fallbacks de configuração inicial e atualização de tema).
  - Testes de integração de endpoints (`@WebMvcTest`) para `CategoryController`, `ProductController` e `StoreSettingsController`.
  - Configuração do plugin `jacoco-maven-plugin` no `pom.xml` para medição automatizada da cobertura de código.
- **Expansão da Cobertura de Testes no Frontend**:
  - Testes unitários para `ThemeService` validando o cálculo de luminância (`isDarkColor`), aplicação de presets e injeção de CSS custom properties.
  - Testes unitários para `StoreService` utilizando `HttpTestingController` para simular requisições HTTP isoladas.
  - Testes de componentes para `HomeComponent` (busca, filtros por categoria e listagem de produtos).
  - Testes de componentes para `AdminComponent` (gestão de abas, formulários reativos e pré-visualização de tema).
  - Configuração de relatórios de cobertura no Vitest (`@vitest/coverage-v8`).

## Capabilities

### New Capabilities
- Nenhuma (alteração de infraestrutura de testes e qualidade interna sem novas capacidades externas de produto).

### Modified Capabilities
- Nenhuma (os requisitos funcionais de negócio existentes permanecem inalterados; `skip_specs: true` ativo).

## Impact

- **Backend**: Inclusão do plugin JaCoCo no `pom.xml` e criação de suites de teste no diretório `backend/src/test/java`.
- **Frontend**: Inclusão de `@vitest/coverage-v8` nas `devDependencies` do `package.json` e criação de arquivos `.spec.ts` no diretório `frontend/src/app`.
- **Banco de Dados**: Risco zero para dados reais ou de desenvolvimento; o ambiente de testes utiliza H2 efêmero em memória.
