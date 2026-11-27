# catalog-categories Specification

## Purpose

Fornece o gerenciamento completo de categorias de produtos para organizar o catálogo da loja de acordo com a taxonomia de qualquer negócio.

## Requirements

### Requirement: Criar categoria de produto
The system SHALL permitir o cadastro de uma nova categoria informando nome obrigatório, slug único e descrição opcional.

#### Scenario: Cadastro bem-sucedido de categoria
- **WHEN** um administrador envia nome válido e slug ainda não utilizado
- **THEN** o sistema cria a categoria persistida e retorna os dados criados com seu identificador único

#### Scenario: Rejeição de slug duplicado
- **WHEN** um administrador tenta criar uma categoria com um slug que já existe no sistema
- **THEN** o sistema MUST rejeitar a criação com erro de conflito e informar que o slug já está em uso

#### Scenario: Rejeição de categoria sem nome
- **WHEN** um administrador tenta criar uma categoria com nome em branco ou ausente
- **THEN** o sistema MUST rejeitar a solicitação com erro de validação

### Requirement: Listar e consultar categorias
The system SHALL permitir listar todas as categorias cadastradas em ordem alfabética pelo nome e consultar uma categoria específica pelo seu identificador.

#### Scenario: Listagem de categorias cadastradas
- **WHEN** um cliente solicita a lista de categorias
- **THEN** o sistema retorna todas as categorias ordenadas por nome

#### Scenario: Consulta de categoria inexistente
- **WHEN** um cliente solicita uma categoria por um identificador que não existe
- **THEN** o sistema MUST retornar erro de recurso não encontrado

### Requirement: Atualizar e remover categoria
The system SHALL permitir atualizar os dados de uma categoria existente e remover uma categoria que não possua produtos vinculados.

#### Scenario: Atualização válida de categoria
- **WHEN** um administrador atualiza nome, slug único ou descrição de uma categoria existente
- **THEN** o sistema persiste as mudanças e retorna a categoria atualizada

#### Scenario: Remoção bem-sucedida de categoria sem produtos
- **WHEN** um administrador solicita a remoção de uma categoria que não está associada a nenhum produto
- **THEN** o sistema remove a categoria permanentemente

#### Scenario: Impedimento de remoção de categoria com produtos vinculados
- **WHEN** um administrador tenta remover uma categoria que possui um ou mais produtos associados
- **THEN** o sistema MUST rejeitar a remoção com erro de conflito informando que existem produtos vinculados à categoria
