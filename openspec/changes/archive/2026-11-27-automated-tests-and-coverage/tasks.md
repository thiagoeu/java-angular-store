# Tasks

## 1. Backend - Ferramental de Cobertura e Isolamento de Banco

- [x] 1.1 Configurar o plugin `jacoco-maven-plugin` no `backend/pom.xml` e verificar a geração de relatórios de cobertura via `.\mvnw.cmd test`.
- [x] 1.2 Validar as propriedades de isolamento no `backend/src/test/resources/application-test.yml` garantindo ausência de qualquer referência ou conexão à porta 5432 do PostgreSQL.

## 2. Backend - Testes Unitários de Regras de Negócio (Services com Mockito)

- [x] 2.1 Criar `CategoryServiceTest` cobrindo listagem, busca por id, criação com slug único, rejeição de slug duplicado, atualização e bloqueio de exclusão quando há produtos associados.
- [x] 2.2 Criar `ProductServiceTest` cobrindo criação com validação de categoria existente, unicidade de SKU, normalização de dados e deleção.
- [x] 2.3 Criar `StoreSettingsServiceTest` cobrindo recuperação com fallback de valores default e atualização de branding/cores de tema.

## 3. Backend - Testes de Controladores REST (WebMvcTest)

- [ ] 3.1 Criar `CategoryControllerTest` validando endpoints GET, POST, PUT, DELETE, códigos HTTP e validação de corpo inválido (`@Valid`).
- [ ] 3.2 Criar `ProductControllerTest` validando endpoints de catálogo, filtro por categoria, paginação/listagem e códigos HTTP.
- [ ] 3.3 Criar `StoreSettingsControllerTest` validando endpoints de leitura e atualização de configurações da loja.

## 4. Frontend - Ferramental e Testes Unitários de Serviços

- [ ] 4.1 Instalar e configurar `@vitest/coverage-v8` no `frontend/package.json` e validar a execução do comando de cobertura.
- [ ] 4.2 Criar `theme.service.spec.ts` validando o cálculo de contraste e luminância (`isDarkColor`), aplicação de presets e sincronização de variáveis CSS no DOM.
- [ ] 4.3 Criar `store.service.spec.ts` utilizando `provideHttpClientTesting` para validar chamadas GET e PUT de configurações, produtos e categorias.

## 5. Frontend - Testes de Componentes e Interface

- [ ] 5.1 Criar `home.component.spec.ts` validando renderização de catálogo de produtos, filtro por categoria, busca e tratamento de estado vazio.
- [ ] 5.2 Criar `admin.component.spec.ts` validando navegação por abas, submissão de formulários e interação com os seletores de tema.

## 6. Verificação e Consolidação de Cobertura

- [ ] 6.1 Executar a suíte de testes do backend com relatório de cobertura JaCoCo (`.\mvnw.cmd test jacoco:report`).
- [ ] 6.2 Executar a suíte de testes do frontend com cobertura (`npm run test:coverage` ou `npx vitest run --coverage`).
- [ ] 6.3 Validar que todos os testes rodam de forma 100% isolada e sem dependência de banco de dados externo ou containers ativos.
