# catalog-products Specification

## Purpose

Fornece o gerenciamento completo de produtos genéricos com atributos flexíveis em formato chave/valor, além de consulta filtrada na vitrine e visualização de detalhes do produto.

## Requirements

### Requirement: Cadastrar produto genérico com atributos flexíveis
The system SHALL permitir cadastrar um produto contendo nome, SKU único, descrição, preço maior ou igual a zero, quantidade em estoque maior ou igual a zero, URL de imagem opcional, indicador de ativo, referência a uma categoria existente e um mapa opcional de atributos flexíveis (pares chave/valor em texto).

#### Scenario: Cadastro bem-sucedido com atributos customizados
- **WHEN** um administrador cria um produto com dados válidos, categoria existente e atributos como `{"cor": "Preto", "tamanho": "M"}`
- **THEN** o sistema persiste o produto com todos os seus atributos e retorna o produto criado com seu identificador

#### Scenario: Rejeição de SKU duplicado
- **WHEN** um administrador tenta cadastrar um produto com um SKU que já pertence a outro produto
- **THEN** o sistema MUST rejeitar a solicitação com erro de conflito

#### Scenario: Rejeição de dados inválidos ou categoria inexistente
- **WHEN** um administrador tenta cadastrar um produto com preço negativo, estoque negativo, nome vazio ou identificador de categoria inexistente
- **THEN** o sistema MUST rejeitar a solicitação com erro apropriado (validação ou recurso não encontrado)

### Requirement: Listar e filtrar produtos no catálogo
The system SHALL permitir listar produtos com suporte a filtragem opcional por categoria, termo de busca (correspondência parcial insensível a maiúsculas/minúsculas no nome ou descrição) e status ativo/inativo.

#### Scenario: Vitrine lista apenas produtos ativos por padrão
- **WHEN** um visitante acessa a vitrine da loja sem filtros adicionais
- **THEN** o sistema exibe apenas produtos marcados como ativos com nome, preço formatado na moeda da loja, categoria e imagem (ou placeholder quando ausente)

#### Scenario: Filtragem por categoria e termo de busca
- **WHEN** um visitante seleciona uma categoria e digita um termo de busca na vitrine
- **THEN** o sistema retorna somente os produtos ativos que pertencem à categoria selecionada e cujo nome ou descrição contenha o termo informado

#### Scenario: Listagem administrativa inclui produtos inativos
- **WHEN** um administrador acessa a gestão de produtos
- **THEN** o sistema exibe produtos ativos e inativos para permitir manutenção completa

### Requirement: Visualizar detalhes do produto
The system SHALL permitir consultar os detalhes completos de um produto pelo seu identificador, incluindo todos os seus atributos flexíveis e disponibilidade em estoque.

#### Scenario: Exibição da página de detalhes na vitrine
- **WHEN** um visitante seleciona um produto na vitrine
- **THEN** a interface exibe nome, SKU, descrição completa, preço na moeda configurada, categoria, disponibilidade de estoque e a lista de atributos customizados (chave e valor)

#### Scenario: Consulta de produto inexistente
- **WHEN** um cliente solicita um produto com identificador que não existe
- **THEN** o sistema MUST retornar erro de recurso não encontrado e a interface web exibe mensagem amigável com opção de voltar à vitrine

### Requirement: Atualizar e remover produto
The system SHALL permitir atualizar quaisquer campos de um produto existente (incluindo adicionar, alterar ou remover atributos flexíveis) e remover um produto do catálogo.

#### Scenario: Atualização de produto e substituição de atributos
- **WHEN** um administrador altera o preço, o estoque ou o mapa de atributos de um produto existente
- **THEN** o sistema persiste as alterações e retorna o produto atualizado

#### Scenario: Remoção bem-sucedida de produto
- **WHEN** um administrador remove um produto existente
- **THEN** o sistema exclui o produto do catálogo e ele deixa de aparecer nas listagens e consultas subsequentes
