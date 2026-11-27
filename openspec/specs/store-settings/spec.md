# store-settings Specification

## Purpose

Permite configurar a identidade básica da loja (nome, descrição e moeda) de forma centralizada para que a mesma base de código possa ser adaptada rapidamente a diferentes segmentos de negócio.

## Requirements

### Requirement: Consultar configurações atuais da loja
The system SHALL disponibilizar a configuração ativa da loja contendo nome, descrição, código da moeda, símbolo da moeda, URL do logotipo e paleta de estilização completa (identificador do tema pré-definido `themePreset`, cor de fundo do cabeçalho `headerBgColor`, cor do texto/links do cabeçalho `headerTextColor`, cor de fundo geral da página `pageBgColor`, cor principal dos textos `textColor`, cor primária da marca `primaryColor`, cor de destaque `accentColor`, cor de fundo do rodapé `footerBgColor` e cor de texto do rodapé `footerTextColor`), retornando valores padrão harmônicos caso nenhuma personalização tenha sido definida.

#### Scenario: Consulta bem-sucedida das configurações iniciais
- **WHEN** um cliente solicita as configurações da loja
- **THEN** o sistema retorna os dados de configuração com todos os campos de identidade e as propriedades da paleta de cores estruturais preenchidas

#### Scenario: Vitrine exibe a identidade configurada
- **WHEN** um visitante acessa a aplicação web da loja
- **THEN** o cabeçalho, fundo da tela, rodapé, textos, cartões e botões refletem as variáveis CSS configuradas na paleta da loja ativa

### Requirement: Atualizar configurações da loja
The system SHALL permitir atualizar o nome, descrição, moeda, logotipo, identificador do tema pré-definido (`themePreset`) e todas as cores estruturais da loja (`headerBgColor`, `headerTextColor`, `pageBgColor`, `textColor`, `primaryColor`, `accentColor`, `footerBgColor`, `footerTextColor`), persistindo as alterações para requisições futuras e validando o formato hexadecimal de cada cor.

#### Scenario: Atualização válida das configurações
- **WHEN** um administrador envia novos valores válidos para identidade e cores estruturais em formato hexadecimal (ex.: `#ffffff`, `#0f172a`, `#0284c7`)
- **THEN** o sistema persiste as alterações e retorna a configuração atualizada com as novas cores

#### Scenario: Rejeição de configuração com campos obrigatórios vazios
- **WHEN** um administrador tenta atualizar a configuração com nome da loja vazio, código de moeda diferente de 3 letras ou cor em formato hexadecimal inválido
- **THEN** o sistema MUST rejeitar a solicitação com erro de validação (HTTP 400) indicando os campos inválidos e manter a configuração anterior inalterada

### Requirement: Metadados e SEO Dinâmicos da Loja
The system SHALL sincronizar dinamicamente o título da página do navegador (`document.title`) e as meta tags de busca e compartilhamento social (descrição e Open Graph) de acordo com o nome da loja e o recurso acessado no momento.

#### Scenario: Título e meta tags na vitrine inicial
- **WHEN** um visitante acessa a vitrine principal
- **THEN** o título da aba do navegador exibe o nome configurado da loja e as meta tags de descrição e `og:title` refletem a identidade da loja ativa

#### Scenario: Título e meta tags na página de detalhes do produto
- **WHEN** um visitante acessa a página de detalhes de um produto específico
- **THEN** o título da aba do navegador é atualizado para conter o nome do produto seguido do nome da loja, e as tags `og:title`, `og:description` e `og:image` refletem os dados do produto visualizado

### Requirement: Aplicação e Seleção de Temas Pré-definidos
The system SHALL disponibilizar no painel administrativo no mínimo duas opções de temas pré-definidos (presets visuais com harmonia de contraste entre cabeçalho, fundo, tipografia e botões), além do modo de personalização livre onde o lojista altera individualmente cada elemento da paleta.

#### Scenario: Seleção rápida de tema pré-definido
- **WHEN** o administrador clica em um botão de tema pré-definido (ex.: "Azul Oceano", "Esmeralda Noturno" ou "Âmbar Sofisticado")
- **THEN** os campos de cores do formulário são instantaneamente preenchidos com os valores daquele preset e o identificador `themePreset` é atualizado

#### Scenario: Customização livre sobre o tema
- **WHEN** o administrador seleciona um tema pré-definido e em seguida altera manualmente um seletor de cor específico (como a cor do cabeçalho ou de fundo)
- **THEN** o sistema mantém as demais cores do tema, atualiza o seletor modificado e marca o preset como customizado (`custom`)
