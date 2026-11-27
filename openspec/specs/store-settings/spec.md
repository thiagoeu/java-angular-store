# store-settings Specification

## Purpose

Permite configurar a identidade básica da loja (nome, descrição e moeda) de forma centralizada para que a mesma base de código possa ser adaptada rapidamente a diferentes segmentos de negócio.

## Requirements

### Requirement: Consultar configurações atuais da loja
The system SHALL disponibilizar a configuração ativa da loja contendo nome, descrição, código da moeda (ex.: BRL, USD) e símbolo da moeda (ex.: R$, $), retornando valores padrão iniciais caso nenhuma personalização tenha sido feita.

#### Scenario: Consulta bem-sucedida das configurações iniciais
- **WHEN** um cliente solicita as configurações da loja
- **THEN** o sistema retorna os dados de configuração com nome, descrição, código da moeda e símbolo da moeda preenchidos

#### Scenario: Vitrine exibe a identidade configurada
- **WHEN** um visitante acessa a aplicação web da loja
- **THEN** o cabeçalho e o título da vitrine exibem o nome da loja configurado e os preços dos produtos utilizam o símbolo/formato da moeda configurada

### Requirement: Atualizar configurações da loja
The system SHALL permitir atualizar o nome, a descrição, o código da moeda e o símbolo da moeda da loja, persistindo as alterações para requisições futuras.

#### Scenario: Atualização válida das configurações
- **WHEN** um administrador envia novos valores válidos para nome, descrição, código da moeda e símbolo da moeda
- **THEN** o sistema persiste as alterações e retorna a configuração atualizada

#### Scenario: Rejeição de configuração com campos obrigatórios vazios
- **WHEN** um administrador tenta atualizar a configuração com nome da loja vazio ou código da moeda inválido (diferente de 3 letras)
- **THEN** o sistema MUST rejeitar a solicitação com erro de validação indicando os campos inválidos e manter a configuração anterior inalterada
