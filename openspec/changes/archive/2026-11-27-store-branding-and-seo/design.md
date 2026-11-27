# Design

## Context

A loja já possui fundação funcional com Spring Boot, PostgreSQL, Flyway e Angular standalone. As configurações básicas atuais salvam apenas nome, descrição e moeda.
Observou-se necessidade de melhoria em:
1. Usabilidade no painel administrativo: os botões "Editar" e "Excluir" nas tabelas de categorias e produtos estavam com fundo branco sobreposto, e o de excluir ficava invisível devido à herança de classes genéricas sem estilo de destaque.
2. Identidade visual única para cada loja: cada lojista precisa poder configurar a cor principal da marca, cor de destaque e logotipo da loja.
3. Presença web e SEO: a aba do navegador exibia o título fixo "Frontend" e não havia meta tags dinâmicas de busca e redes sociais (Open Graph).

## Goals / Non-Goals

**Goals:**
- Ajustar os estilos CSS dos botões administrativos com cores explícitas e alto contraste (`.btn-edit` azul/neutro e `.btn-delete` vermelho visível com texto branco).
- Persistir `primary_color`, `accent_color` e `logo_url` na tabela `store_settings` via migração Flyway V3.
- Injetar `--primary-color` e `--accent-color` nas variáveis CSS globais do Angular (`document.documentElement.style.setProperty`), adaptando toda a interface à marca da loja.
- Criar serviço centralizado de SEO (`SeoService`) atualizando `Title` e `Meta` (description, `og:title`, `og:description`, `og:image`) na Vitrine e na página de Produto.

**Non-Goals:**
- Não implementar upload binário em bucket de armazenamento nesta fase (a imagem do logo continuará sendo via URL direta acessível, mantendo o backend enxuto).
- Não implementar SSR (Server-Side Rendering) completo com Angular Universal nesta fase (o SEO dinâmico em Single Page App atende indexadores modernos como Googlebot e compartilhamento dinâmico via DOM).

## Decisions

### 1. Migração Flyway `V3__add_store_branding_columns.sql`
- **Decisão**: Adicionar colunas `primary_color VARCHAR(9) NOT NULL DEFAULT '#0284c7'`, `accent_color VARCHAR(9) NOT NULL DEFAULT '#059669'` e `logo_url VARCHAR(500)` à tabela `store_settings`.
- **Motivo**: Preserva compatibilidade com dados existentes e define cores padrão limpas e acessíveis.

### 2. Validação de Formato de Cor Hexadecimal
- **Decisão**: Usar regex `@Pattern(regexp = "^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$")` no `StoreSettingsRequest`.
- **Motivo**: Garante que apenas códigos hexadecimais seguros e válidos cheguem ao banco e às variáveis CSS.

### 3. Injeção de CSS Custom Properties (Theming Dinâmico)
- **Decisão**: Criar um método `applyTheme(settings)` em `App` ou em um serviço dedicado que define `--primary-color: ${primaryColor}` e `--accent-color: ${accentColor}` no elemento `:root`.
- **Motivo**: Permite que botões (`.btn-primary`, `.view-btn`), badges e detalhes adotem as cores da marca imediatamente sem recarregar a página e sem arquivos CSS compilados em tempo de execução.

### 4. SEO Service com `Title` e `Meta` do Angular
- **Decisão**: Criar `SeoService` injetável em `frontend/src/app/services/seo.service.ts` com métodos `updateTitle(title)` e `updateMetaTags(meta)`.
- **Motivo**: Centraliza a manipulação do `document.title` e das tags `<meta name="description">` e `<meta property="og:*">`, evitando repetição de lógica nos componentes.

### 5. Correção dos Botões Administrativos
- **Decisão**: Padronizar as classes CSS nas tabelas do painel admin com estilos dedicados:
  - `.btn-edit`: `background: #0284c7; color: white; border: none; font-weight: 500;`
  - `.btn-delete`: `background: #ef4444; color: white; border: none; font-weight: 500;`
- **Motivo**: Resolve definitivamente o problema de contraste e visibilidade relatado pelo usuário.

## Risks / Trade-offs

- **[Contraste de cor escolhida pelo lojista]** → Mitigação: Textos dentro de botões com cor primária usarão branco (`#ffffff`), que oferece contraste adequado para a maioria das cores de marca saturadas.
- **[Logo quebrado ou inexistente]** → Mitigação: Quando `logoUrl` estiver vazio ou falhar, o cabeçalho continuará exibindo o ícone e nome da loja como fallback elegante.
