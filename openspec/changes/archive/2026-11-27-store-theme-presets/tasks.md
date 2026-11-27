# Tasks

## 1. Banco de Dados e Backend (Spring Boot)

- [x] 1.1 Criar a migração Flyway `V4__add_theme_customization_columns.sql` adicionando as colunas `theme_preset`, `header_bg_color`, `header_text_color`, `page_bg_color`, `text_color`, `footer_bg_color` e `footer_text_color` com valores padrão na tabela `store_settings`.
- [x] 1.2 Atualizar a entidade `StoreSettings`, os records `StoreSettingsRequest` e `StoreSettingsResponse`, e a lógica de persistência e defaults em `StoreSettingsService` com validação de formato hexadecimal.
- [x] 1.3 Executar a compilação e suíte de testes do Spring Boot (`.\mvnw.cmd test`) garantindo sucesso na migração e validação das novas propriedades de tema.

## 2. Frontend - Modelos, Dicionário de Presets e Variáveis CSS

- [x] 2.1 Atualizar as interfaces `StoreSettings` e `StoreSettingsRequest` em `store.models.ts` para incluir os campos da paleta estrutural e `themePreset`.
- [x] 2.2 Definir a constante tipada `THEME_PRESETS` com os 3 presets curados ("ocean-blue", "dark-emerald", "warm-sunset") contendo as combinações harmônicas de cores.
- [x] 2.3 Atualizar a lógica de injeção de variáveis CSS no componente raiz `App` (`app.ts`) para aplicar no `:root` todas as variáveis semânticas (`--header-bg`, `--header-text`, `--page-bg`, `--text-color`, `--primary`, `--accent`, `--footer-bg`, `--footer-text`).

## 3. Frontend - Interface e Painel Administrativo

- [x] 3.1 Adaptar os estilos da casca da aplicação em `app.ts` (navbar, background geral, textos e rodapé) para consumir dinamicamente as variáveis CSS injetadas.
- [x] 3.2 Adaptar os estilos da vitrine em `home.component.ts` (banner hero dinâmico, cartões de produto, tags de categoria) e da página de produto em `product-detail.component.ts`.
- [x] 3.3 Adicionar no painel administrativo `admin.component.ts` os botões de seleção rápida dos 3 temas pré-definidos e a seção expansível de customização granular com inputs de cor (`type="color"`) e código hexadecimal.

## 4. Verificação e Integração

- [x] 4.1 Executar a suíte de testes unitários do Angular (`npm test -- --watch=false`) e validar a compilação do bundle de produção (`npm run build`).
- [x] 4.2 Validar em ambiente integrado a alternância entre os 3 temas pré-definidos, o ajuste manual de cor customizada e o reflexo visual imediato no cabeçalho, rodapé e corpo do site.
