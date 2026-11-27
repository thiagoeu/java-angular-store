# Design

## Context

O backend Spring Boot 3.4 e o frontend Angular standalone foram recentemente refatorados com Clean Architecture, separação de responsabilidades (SRP) e desacoplamento de templates. Atualmente, a suíte de testes conta apenas com verificação de carregamento de contexto e handlers genéricos de erro. O objetivo deste design é estabelecer uma pirâmide de testes sólida, configurando métricas de cobertura de código e isolamento hermético de banco de dados.

## Goals / Non-Goals

**Goals:**
- Garantir que a execução de testes automatizados (`mvnw test` e `npm test`) seja hermética e nunca se conecte ao banco de dados PostgreSQL de produção ou desenvolvimento.
- Implementar testes unitários para a camada de serviços (`CategoryService`, `ProductService`, `StoreSettingsService`) com 100% dos caminhos críticos cobertos (cenários felizes e lançamentos de exceções `ResourceNotFoundException`, `ConflictException`, `BusinessRuleException`).
- Implementar testes de controladores HTTP com `@WebMvcTest` validando payloads, serialização e status codes.
- Implementar testes unitários e de componentes no Angular cobrindo `ThemeService`, `StoreService`, `HomeComponent` e `AdminComponent`.
- Habilitar ferramentas de medição de cobertura de código (JaCoCo no Maven e Coverage v8 no Vitest).

**Non-Goals:**
- Não criar testes end-to-end (E2E) com Cypress ou Playwright neste momento (foco em pirâmide unitária e integração de componentes).
- Não alterar as regras de negócio ou contratos de API já implementados.

## Decisions

### 1. Isolamento de Banco de Dados: H2 em Memória + Mockito Mocks
- **Decisão**: 
  - Para testes de unidade de serviço: utilizar `Mockito` (`@Mock` e `@InjectMocks`), onde os repositórios são simulados em memória sem carregar qualquer contexto de banco de dados ou Spring.
  - Para testes de integração que necessitem de JPA ou validação de schema: utilizar o perfil `@ActiveProfiles("test")`, configurado em `src/test/resources/application-test.yml` apontando exclusivamente para `jdbc:h2:mem:store_test_db;MODE=PostgreSQL;DATABASE_TO_LOWER=TRUE;DB_CLOSE_DELAY=-1`.
- **Alternativas consideradas**:
  - *Conectar a um banco PostgreSQL de homologação/teste*: descartado para evitar dependência de infraestrutura externa e risco de poluir dados locais ou de produção.
  - *Testcontainers*: excelente alternativa, porém exige Docker daemon ativo e aumenta o tempo de execução local. H2 em memória com modo de compatibilidade PostgreSQL atende perfeitamente com execução instantânea (milissegundos).

### 2. Relatórios de Cobertura com JaCoCo (Backend)
- **Decisão**: Adicionar o `jacoco-maven-plugin` na fase `test` do Maven, gerando relatórios em `target/site/jacoco/index.html`.
- **Alternativas consideradas**: Executar sem métricas (descartado pois impossibilita auditar a evolução contínua da cobertura).

### 3. Cobertura e Isolamento de API no Frontend (Vitest + HttpTestingController)
- **Decisão**: 
  - Testes de serviços utilizam `provideHttpClient()` com `provideHttpClientTesting()` para interceptar chamadas HTTP em memória sem efetuar requisições de rede.
  - Testes de componentes utilizam mocks leves de serviços para renderização controlada e testes de interação com DOM.
  - Adicionar `@vitest/coverage-v8` com script `npm run test:coverage`.

## Risks / Trade-offs

- **[Risco] Divergência de dialeto SQL entre H2 e PostgreSQL (ex: JSONB)**:
  - *Mitigação*: Os testes unitários das regras de negócio operam com Mockito (sem tocar em SQL). Onde H2 é utilizado com Flyway, as migrations já estão testadas e compatibilizadas para rodar com `MODE=PostgreSQL`.
- **[Risco] Lentidão nos testes com carregamento repetido do Spring Context**:
  - *Mitigação*: Priorizar testes unitários puros com Mockito para serviços (`@ExtendWith(MockitoExtension.class)`) que executam em menos de 50ms, reservando o contexto Spring apenas para testes de slice `@WebMvcTest`.
