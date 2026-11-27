# Tasks

## 1. Evolução do Banco de Dados e Backend

- [x] 1.1 Criar migração Flyway `V3__add_store_branding_columns.sql` adicionando `primary_color`, `accent_color` e `logo_url` à tabela `store_settings`, verificando a migração com `./mvnw.cmd test`
- [x] 1.2 Atualizar entidade `StoreSettings`, `StoreSettingsRequest` (com validação de cor hexadecimal) e `StoreSettingsResponse` para suportar `primaryColor`, `accentColor` e `logoUrl`, verificando com testes unitários
- [x] 1.3 Atualizar `StoreSettingsService` com valores padrão de cores e testes automatizados de atualização e validação

## 2. Theming Dinâmico e Correção Visual no Frontend

- [x] 2.1 Atualizar interfaces TypeScript em `store.models.ts` com os novos campos de identidade visual (`primaryColor`, `accentColor`, `logoUrl`) e verificar compilação
- [x] 2.2 Implementar aplicação de variáveis CSS dinâmicas (`--primary-color`, `--accent-color`) no componente raiz `App` ao carregar as configurações da loja
- [x] 2.3 Corrigir os estilos dos botões de ação nas tabelas do painel administrativo (`.btn-edit` e `.btn-delete`), garantindo fundo visível, alto contraste e boa usabilidade
- [x] 2.4 Atualizar formulário de Configurações no `AdminComponent` com inputs visuais de cor (`type="color"`) e campo para URL de logotipo com pré-visualização em tempo real

## 3. SEO e Metadados Dinâmicos

- [x] 3.1 Criar `SeoService` no frontend utilizando `Title` e `Meta` do Angular para atualizar título da aba e tags de descrição e Open Graph
- [x] 3.2 Integrar `SeoService` na Vitrine (`HomeComponent`) e na página de detalhes (`ProductDetailComponent`) para atualizar dinamicamente o título e as meta tags conforme o produto e a loja
- [x] 3.3 Exibir o logotipo configurado no cabeçalho do layout principal (`App`) com fallback para o ícone padrão

## 4. Verificação e Testes

- [x] 4.1 Executar os testes automatizados do backend (`./mvnw.cmd test`) e frontend (`npm test`), confirmando que 100% dos testes passam sem erros
- [x] 4.2 Validar no navegador a renderização dos botões corrigidos, alteração de cores da marca, exibição de logotipo e título dinâmico na aba
