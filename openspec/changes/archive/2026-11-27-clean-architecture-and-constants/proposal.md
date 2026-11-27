# Proposal

## Why

Conforme o projeto cresce e se consolida como um portfólio de engenharia de software Full Stack de alto nível, torna-se essencial eliminar acoplamentos desnecessários, strings mágicas dispersas nos templates e duplicidades de código. A aplicação rigorosa dos princípios de Arquitetura Limpa e SOLID (especialmente Responsabilidade Única - SRP e Não se Repita - DRY) eleva o padrão de manutenibilidade, legibilidade e testabilidade da solução em Java Spring Boot e Angular.

## What Changes

- **Centralização de Textos Estáticos e Mensagens (Frontend)**:
  - Criação de um dicionário tipado de constantes de interface (`ui-texts.ts`) centralizando rótulos de navegação, títulos de seções, textos de botões, cabeçalhos de tabela, alertas, confirmações e mensagens de erro/sucesso, eliminando strings literais espalhadas pelos templates HTML e componentes.
- **Extração do Serviço de Tema (`ThemeService`) (DRY & SRP)**:
  - Criação do serviço dedicado `ThemeService` responsável por orquestrar a aplicação de presets, derivação de superfícies e contraste (modo claro/escuro) e injeção de variáveis CSS no `:root` e no `body`, eliminando a duplicidade de lógica existente entre o componente raiz `App` e o painel `AdminComponent`.
- **Modularização do Painel Administrativo (Frontend SRP)**:
  - Decomposição do arquivo monolítico `admin.component.ts` (atualmente com mais de 500 linhas) em subcomponentes coesos ou separação limpa de responsabilidades para produtos, categorias e personalização de tema.
- **Exceções de Domínio Semânticas e Constantes no Backend (Java Spring Boot)**:
  - Substituição de exceções genéricas (como `NoSuchElementException`) por exceções de domínio expressivas (`ResourceNotFoundException`, `BusinessRuleException`) tratadas centralizadamente pelo `GlobalExceptionHandler` sob o padrão RFC 7807 (ProblemDetails).
  - Extração de valores padrão e mensagens de validação para constantes de domínio.

## Capabilities

Esta mudança consiste em refatoração interna, desacoplamento e aderência a padrões arquiteturais, mantendo integralmente todos os contratos de API e comportamentos observáveis dos usuários (`skip_specs: true`).

### New Capabilities
Nenhuma.

### Modified Capabilities
Nenhuma.

## Impact

- **Frontend**: Criação de `ThemeService`, `ui-texts.ts` e refatoração estrutural de componentes no Angular.
- **Backend**: Criação de exceções semânticas em `com.store.backend.exception` e constantes limpas nos serviços de negócio.
- **Testes**: Execução contínua das suítes de teste de backend (Maven) e frontend (Vitest) garantindo zero regressão.
