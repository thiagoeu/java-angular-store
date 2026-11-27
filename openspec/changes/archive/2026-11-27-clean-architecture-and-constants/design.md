# Design

## Context

Ver `proposal.md` para motivação e escopo.
Atualmente, a aplicação possui backend e frontend totalmente funcionais, porém apresenta oportunidades evidentes de aprimoramento de engenharia de software:
1. Textos estáticos, mensagens de erro, alertas de confirmação e rótulos de botões estão codificados de forma literal (strings mágicas) espalhadas em templates e métodos.
2. A lógica de injeção de variáveis CSS, cálculo de superfícies para modo escuro/claro e controle de presets está duplicada entre `App` e `AdminComponent`.
3. O componente `AdminComponent` acumulou a responsabilidade por 3 domínios diferentes (produtos, categorias e configurações de tema), gerando um arquivo de mais de 500 linhas que viola o Princípio da Responsabilidade Única (SRP).
4. No backend, a manipulação de recursos não encontrados utiliza `NoSuchElementException` genérico, necessitando de exceções expressivas de domínio.

## Goals / Non-Goals

**Goals:**
- **Constantes de Interface no Frontend**: Centralizar todos os textos estáticos de telas, botões, tabelas, alertas e formulários em `src/app/constants/ui-texts.ts` com tipagem forte e `as const`.
- **Serviço Especializado de Tema (`ThemeService`)**: Centralizar toda a regra de injeção de CSS custom properties no `:root`, sincronização de `body.style.backgroundColor`, detecção de modo escuro e gestão de presets em um serviço singleton injetável.
- **Decomposição e Limpeza do Admin (SRP & Clean Code)**: Reduzir a complexidade de `admin.component.ts` consumindo o `ThemeService`, constantes e organizando lógica de domínio em métodos e estruturas coesas.
- **Exceções de Domínio e Constantes no Backend**:
  - Criar `ResourceNotFoundException` e `BusinessRuleException` em `com.store.backend.exception`.
  - Refatorar `CategoryService`, `ProductService` e `StoreSettingsService` para lançar essas exceções semânticas.
  - Atualizar `GlobalExceptionHandler` para mapear essas exceções em respostas RFC 7807 (ProblemDetails).

**Non-Goals:**
- Não adiciona bibliotecas externas pesadas de i18n (ex.: ngx-translate), priorizando TypeScript nativo sem overhead.
- Não altera regras de negócio, tabelas de banco de dados ou contratos de requisição/resposta da API.

## Decisions

1. **Dicionário Tipado (`ui-texts.ts`) em TypeScript**:
   - *Decisão*: Utilizar objetos congelados de constantes (`UI_TEXTS`) organizados por contexto (`nav`, `storefront`, `productDetail`, `admin`, `messages`).
   - *Motivo*: Facilita refatoração segura pelo compilador TypeScript, provê autocompletion no VS Code e viabiliza internacionalização futura sem quebrar código.

2. **Isolamento de Estilização Dinâmica em `ThemeService`**:
   - *Decisão*: Todo acesso a `document.documentElement.style` e `document.body.style` é concentrado exclusivamente dentro de `ThemeService`.
   - *Motivo*: Elimina duplicação (DRY), facilita testes unitários isolados com mocks e respeita o Princípio da Responsabilidade Única.

3. **Exceções Semânticas de Domínio no Spring Boot**:
   - *Decisão*: Substituir `NoSuchElementException` por `ResourceNotFoundException(String resourceName, Long id)`.
   - *Motivo*: Segue os padrões de Arquitetura Limpa e Domain-Driven Design (DDD), tornando os logs e as mensagens de erro HTTP 404 autoexplicativas e consistentes.

## Risks / Trade-offs

- [Risco de regressão visual ou em testes existentes] -> Mitigação: Executar `npm test` e `mvnw test` a cada modificação para validar que todos os fluxos e contratos se mantêm íntegros.
