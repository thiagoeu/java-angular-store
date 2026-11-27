# Tasks

## 1. Backend - Exceções de Domínio e Limpeza de Constantes (Clean Architecture)

- [x] 1.1 Criar as exceções semânticas `ResourceNotFoundException` e `BusinessRuleException` no pacote `com.store.backend.exception` e registrar seus tratamentos no `GlobalExceptionHandler`.
- [x] 1.2 Refatorar `ProductService`, `CategoryService` e `StoreSettingsService` substituindo `NoSuchElementException` e literais pelas exceções de domínio e constantes explícitas.
- [x] 1.3 Executar a suíte de testes do Spring Boot (`.\mvnw.cmd test`) garantindo que todos os testes passem com a nova hierarquia de exceções.

## 2. Frontend - Centralização de Textos e Constantes de UI

- [x] 2.1 Criar o arquivo `frontend/src/app/constants/ui-texts.ts` centralizando todos os textos estáticos da aplicação (navegação, catálogo, detalhes, painel administrativo e mensagens).
- [x] 2.2 Refatorar `HomeComponent` e `ProductDetailComponent` substituindo strings mágicas pelas constantes de `UI_TEXTS`.

## 3. Frontend - Serviço de Tema e Refatoração do Admin (DRY & SRP)

- [x] 3.1 Criar o serviço `ThemeService` em `frontend/src/app/services/theme.service.ts` encapsulando toda a manipulação de CSS custom properties, presets e adaptação de modo claro/escuro.
- [x] 3.2 Refatorar `App` (`app.ts`) delegando a responsabilidade de estilização dinâmica diretamente ao `ThemeService`.
- [x] 3.3 Refatorar `AdminComponent` integrando `ThemeService` e `UI_TEXTS`, eliminando código duplicado de preview e separando responsabilidades com clareza.

## 4. Verificação e Build Integrado

- [x] 4.1 Executar a suíte de testes unitários do Angular (`npm test`) e compilação de produção (`npm run build`).
- [x] 4.2 Validar a estabilidade de todo o ecossistema (backend e frontend) garantindo zero regressão e arquitetura desacoplada.
