# Design

## Context

A arquitetura atual utiliza Spring Boot 3.4 com PostgreSQL (armazenando `store_settings`) e Angular standalone no frontend. Na implementação anterior de branding, apenas `--primary` e `--accent` foram expostas como variáveis CSS, enquanto componentes-chave (`navbar`, `hero/banner`, `footer`, `body`, `cards` e `textos`) continuam utilizando cores fixas (hardcoded como `#0f172a`, `white`, `#f8fafc`, `#1e293b`). O lojista precisa de uma experiência visualmente rica: 2 a 3 presets profissionais prontos que transformam o visual da loja com um clique, combinados com a liberdade de customizar elemento a elemento.

## Goals / Non-Goals

**Goals:**
- Prover 3 presets de paleta curados com contraste acessível:
  - **Azul Oceano (Clássico Claro)**: Fundo claro `#f8fafc`, texto `#1e293b`, header branco `#ffffff` com links `#0284c7`, banner hero azul degradê, botões primários `#0284c7`, destaque `#059669`, footer `#ffffff`.
  - **Esmeralda Noturno (Dark Premium)**: Fundo escuro `#0f172a`, texto claro `#f1f5f9`, header `#1e293b`, banner hero gradiente noturno, botões primários `#10b981`, destaque `#34d399`, footer `#1e293b`.
  - **Âmbar & Café (Elegante Quente)**: Fundo marfim `#fafaf9`, texto `#292524`, header `#1c1917` com texto dourado, botões primários `#d97706`, destaque `#ea580c`, footer `#1c1917`.
- Permitir ao administrador alternar entre presets com 1 clique e/ou ajustar individualmente qualquer uma das 8 variáveis de cor via `color pickers` com input hexadecimal.
- Injetar no elemento `:root` do frontend todas as variáveis CSS semânticas:
  - `--header-bg`, `--header-text`
  - `--page-bg`, `--text-color`
  - `--primary`, `--accent`
  - `--footer-bg`, `--footer-text`
  - Derivações dinâmicas para bordas e fundos de cards baseadas no tema.
- Persistir as novas propriedades em PostgreSQL através de migração Flyway `V4`.

**Non-Goals:**
- Não inclui editor de código CSS customizado arbitrário pelo lojista (evitar riscos de quebra de layout e XSS).
- Não altera o catálogo de produtos ou carrinho.

## Decisions

1. **Colunas Explícitas vs JSONB no StoreSettings**:
   - *Decisão*: Adicionar colunas explícitas `VARCHAR(9)` para cada cor estrutural e `VARCHAR(30)` para `theme_preset`.
   - *Motivo*: Facilita validação via Bean Validation (`@Pattern(regexp = "^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$")`), garante integridade de schema e simplicidade para mapeamento direto nos DTOs Java sem necessidade de converter JSON.

2. **Dicionário Centralizado de Presets no Frontend**:
   - *Decisão*: Definir um mapa tipado constante `THEME_PRESETS` em TypeScript no frontend com os 3 presets pré-configurados.
   - *Motivo*: Permite aplicar instantaneamente em memória no formulário do Admin sem necessidade de chamadas adicionais de rede. Ao submeter o formulário, todas as cores reais são salvas no backend, garantindo que mesmo se novos presets forem adicionados no futuro, o banco sempre guardará os códigos de cores exatos.

3. **Injeção Centralizada de Variáveis CSS no App Shell**:
   - *Decisão*: O componente raiz `App` injetará as variáveis CSS diretamente no `document.documentElement.style` logo após receber as configurações da loja via `StoreService`.
   - *Motivo*: Uma vez que as variáveis estão no `:root`, todos os componentes (`navbar`, `home`, `product-detail`, `admin`, `footer`) herdam a paleta nativamente sem necessidade de acoplamento direto ou passagem de propriedades.

4. **Refatoração dos Componentes para Usar Variáveis Semânticas**:
   - *Decisão*: Substituir valores literais (`#f8fafc`, `white`, `#0f172a`) nos estilos dos componentes por variáveis CSS com fallbacks seguros (ex.: `background: var(--page-bg, #f8fafc)`).

## Risks / Trade-offs

- [Risco de Contraste Insuficiente em Modos Customizados] -> No painel Admin, os presets são fornecidos com contraste testado (WCAG). Caso o usuário personalize manualmente, colocamos visualização prévia em tempo real antes de salvar.
- [Transição Suave ao Carregar a Página] -> Valores CSS default são mantidos nos estilos para evitar flashes brancos ou vazios antes do carregamento da resposta da API.
