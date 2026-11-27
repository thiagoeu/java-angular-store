# Spec Delta

## MODIFIED Requirements

### Requirement: Consultar configurações atuais da loja
The system SHALL disponibilizar a configuração ativa da loja contendo nome, descrição, código da moeda (ex.: BRL, USD), símbolo da moeda (ex.: R$, $), cor primária da marca (código hexadecimal, padrão `#0284c7`), cor de destaque/secundária (código hexadecimal, padrão `#059669`) e URL do logotipo/ícone (opcional), retornando valores padrão caso nenhuma personalização tenha sido definida.

#### Scenario: Consulta bem-sucedida das configurações iniciais
- **WHEN** um cliente solicita as configurações da loja
- **THEN** o sistema retorna os dados de configuração com nome, descrição, código da moeda, símbolo da moeda, cores da marca e logotipo preenchidos

#### Scenario: Vitrine exibe a identidade configurada
- **WHEN** um visitante acessa a aplicação web da loja
- **THEN** o cabeçalho exibe o logotipo ou nome da loja configurado, os elementos visuais aplicam a paleta de cores configurada e os preços utilizam a moeda configurada

### Requirement: Atualizar configurações da loja
The system SHALL permitir atualizar o nome, a descrição, o código da moeda, o símbolo da moeda, a cor primária, a cor de destaque e a URL do logotipo da loja, persistindo as alterações para requisições futuras.

#### Scenario: Atualização válida das configurações
- **WHEN** um administrador envia novos valores válidos para nome, descrição, código da moeda, símbolo da moeda, cores em formato hexadecimal válido e URL de logotipo
- **THEN** o sistema persiste as alterações e retorna a configuração atualizada

#### Scenario: Rejeição de configuração com campos obrigatórios vazios
- **WHEN** um administrador tenta atualizar a configuração com nome da loja vazio, código de moeda diferente de 3 letras ou cor em formato hexadecimal inválido
- **THEN** o sistema MUST rejeitar a solicitação com erro de validação indicando os campos inválidos e manter a configuração anterior inalterada

## ADDED Requirements

### Requirement: Metadados e SEO Dinâmicos da Loja
The system SHALL sincronizar dinamicamente o título da página do navegador (`document.title`) e as meta tags de busca e compartilhamento social (descrição e Open Graph) de acordo com o nome da loja e o recurso acessado no momento.

#### Scenario: Título e meta tags na vitrine inicial
- **WHEN** um visitante acessa a vitrine principal
- **THEN** o título da aba do navegador exibe o nome configurado da loja e as meta tags de descrição e `og:title` refletem a identidade da loja ativa

#### Scenario: Título e meta tags na página de detalhes do produto
- **WHEN** um visitante acessa a página de detalhes de um produto específico
- **THEN** o título da aba do navegador é atualizado para conter o nome do produto seguido do nome da loja, e as tags `og:title`, `og:description` e `og:image` refletem os dados do produto visualizado
