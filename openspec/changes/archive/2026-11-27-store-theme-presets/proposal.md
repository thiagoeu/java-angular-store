# Proposal

## Why

Atualmente, as cores primária e de destaque configuradas no painel administrativo possuem reflexo limitado na interface da loja, pois elementos centrais como cabeçalho (navbar), rodapé, banner hero, cor de fundo da página e contraste de textos utilizam valores fixos. Os lojistas necessitam de opções rápidas de personalização visual (temas pré-definidos) para aplicar paletas profissionais completas com um único clique, além da flexibilidade de customizar pontualmente a coloração de cada elemento estrutural (header, footer, fundo de tela, textos e botões) de acordo com a sua identidade visual.

## What Changes

- **Temas Pré-definidos na Administração**: Disponibilização de opções pré-definidas (presets) no painel de configurações (ex.: "Azul Oceano", "Esmeralda Noturno / Dark" e "Âmbar Sofisticado") que preenchem instantaneamente a paleta completa com harmonia de contraste.
- **Personalização Granular de Cores**: Capacidade de customizar individualmente as cores estruturais da loja:
  - Cor de fundo do cabeçalho / barra de navegação (`headerBgColor`)
  - Cor do texto e links do cabeçalho (`headerTextColor`)
  - Cor de fundo geral da página (`pageBgColor`)
  - Cor principal dos textos (`textColor`)
  - Cor primária da marca e botões de ação (`primaryColor`)
  - Cor de destaque para preços e badges (`accentColor`)
  - Cor de fundo do rodapé (`footerBgColor`)
  - Cor do texto do rodapé (`footerTextColor`)
  - Identificador do preset ativo (`themePreset`)
- **Reflexo Global de Variáveis CSS no Frontend**: Mapeamento e injeção dinâmica de variáveis CSS globais no `:root` / HTML shell (`--header-bg`, `--header-text`, `--page-bg`, `--text-color`, `--primary`, `--accent`, `--footer-bg`, `--footer-text`), atualizando a navbar, banner hero, fundos, cartões de produto, tipografia e botões em tempo real.
- **Persistência no Backend (Spring Boot + PostgreSQL)**: Migração Flyway com as novas colunas estruturais em `store_settings`, atualização dos DTOs de requisição/resposta e validação dos códigos hexadecimais no serviço.

## Capabilities

### Modified Capabilities
- `store-settings`: Expansão dos requisitos de configuração da loja para suportar temas pré-definidos e estilização granular completa da interface (header, footer, fundo de tela, textos e ações).

## Impact

- **Banco de Dados**: Nova migração Flyway `V4__add_theme_customization_columns.sql` adicionando colunas de tema e cores estruturais na tabela `store_settings`.
- **Backend API**: Atualização de `StoreSettings`, `StoreSettingsRequest`, `StoreSettingsResponse` e `StoreSettingsService` para trafegar e validar os novos campos com retrocompatibilidade e valores padrão.
- **Frontend Angular**:
  - `StoreSettings` model com as propriedades adicionais de tema.
  - `App` component injetando todas as variáveis CSS no elemento raiz do documento.
  - Componentes de página (`HomeComponent`, `ProductDetailComponent`, `AdminComponent`) utilizando variáveis semânticas CSS em vez de valores hexadecimais literais.
  - Seletor de temas pré-definidos e seletores visuais de cores no formulário de configurações do painel administrativo.
