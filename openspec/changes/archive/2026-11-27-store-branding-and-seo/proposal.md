# Proposal

## Why

Para que a plataforma de loja seja verdadeiramente adaptável a qualquer segmento de negócio e tenha padrão profissional, cada administrador precisa conseguir definir a identidade visual de sua marca (paleta de cores primária e destaque, logotipo e ícone). Além disso, é necessário corrigir falhas de usabilidade e contraste nos botões de ação do painel administrativo e implementar otimização para motores de busca (SEO), substituindo o título padrão genérico "Frontend" por títulos contextuais e metadados de compartilhamento.

## What Changes

- **Correção de Usabilidade e Contraste**: Estilização explícita e com contraste adequado dos botões de ação ("Editar" e "Excluir") nas tabelas administrativas de produtos e categorias, garantindo legibilidade e visibilidade imediata.
- **Personalização de Cores da Marca (Theming)**: Suporte a cores configuráveis da loja (`primaryColor` e `accentColor`), persistidas no backend e injetadas dinamicamente como variáveis CSS no frontend (`--primary-color`, `--accent-color`), customizando botões, links, badges e cabeçalhos.
- **Logotipo e Ícone da Loja**: Campo para URL de logotipo/ícone na configuração da loja (`logoUrl`), com pré-visualização no formulário administrativo e renderização no cabeçalho da vitrine e do painel.
- **SEO e Metadados Dinâmicos**: Serviço de SEO no Angular que sincroniza em tempo real o título da aba do navegador (`document.title`) e as meta tags de descrição e Open Graph (`og:title`, `og:description`, `og:image`) de acordo com a loja ativa e a página visualizada (vitrine, detalhe do produto e administração).
- **Evolução do Banco de Dados**: Nova migração Flyway `V3__add_store_branding_columns.sql` adicionando colunas `primary_color`, `accent_color` e `logo_url` à tabela `store_settings`.

## Capabilities

### New Capabilities

<!-- Nenhuma nova capacidade introduzida; a evolução expande o domínio de configurações e identidade visual já existente. -->

### Modified Capabilities

- `store-settings`: Expansão das configurações da loja para incluir definição de cores da marca (primária e destaque), URL de logotipo/ícone e sincronização de metadados dinâmicos de SEO (título da aba e meta tags de busca e compartilhamento).

## Impact

- **Backend**:
  - Nova migração `V3__add_store_branding_columns.sql` em `backend/src/main/resources/db/migration/`.
  - Atualização dos atributos da entidade `StoreSettings`, do DTO `StoreSettingsRequest` (com validação de formato hexadecimal de cor e tamanho de URL) e do DTO `StoreSettingsResponse`.
  - Atualização dos testes unitários de `StoreSettingsService`.
- **Frontend**:
  - Atualização do modelo `StoreSettings` e de `StoreService`.
  - Atualização do formulário em `AdminComponent` com inputs de cor (`type="color"`) e URL do logotipo com preview.
  - Correção das classes CSS dos botões de ação nas tabelas (`.btn-edit`, `.btn-delete`).
  - Criação de `SeoService` utilizando `Title` e `Meta` do `@angular/platform-browser`.
  - Injeção das variáveis CSS de cores no elemento raiz (`:root` / `document.documentElement`) em `App`.
