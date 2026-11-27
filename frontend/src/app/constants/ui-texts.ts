export const UI_TEXTS = {
  nav: {
    defaultStoreName: 'Loja Web',
    showcase: 'Vitrine',
    admin: 'Painel Admin'
  },
  footer: {
    copyrightSuffix: 'Desenvolvido com Java Spring Boot & Angular'
  },
  storefront: {
    defaultTitle: 'Loja Virtual',
    defaultDescription: 'Encontre os melhores produtos para você',
    searchPlaceholder: 'Buscar produto por nome...',
    allCategories: 'Todos',
    viewDetails: 'Ver Detalhes',
    inStockSuffix: 'em estoque',
    outOfStock: 'Esgotado',
    emptySearch: 'Nenhum produto encontrado nesta busca.'
  },
  productDetail: {
    backToCatalog: '← Voltar para o catálogo',
    productCodePrefix: 'Código: ',
    inStockNotice: '✓ Disponível para compra imediata',
    outOfStockNotice: '✗ Produto esgotado',
    descriptionTitle: 'Descrição',
    specsTitle: 'Especificações Técnicas',
    notFoundTitle: 'Produto não encontrado',
    notFoundDesc: 'O produto solicitado não existe ou foi removido do catálogo.',
    backToHome: 'Voltar para a página inicial'
  },
  admin: {
    pageTitle: 'Painel Administrativo da Loja',
    tabs: {
      products: 'Produtos',
      categories: 'Categorias',
      settings: 'Configurações & Tema'
    },
    products: {
      newTitle: 'Novo Produto',
      editTitle: 'Editar Produto',
      registeredTitle: 'Produtos Cadastrados',
      nameLabel: 'Nome:',
      skuLabel: 'SKU (Código único):',
      priceLabel: 'Preço:',
      stockLabel: 'Estoque:',
      categoryLabel: 'Categoria:',
      selectCategoryOption: 'Selecione uma categoria',
      imageUrlLabel: 'URL da Imagem:',
      activeLabel: 'Produto Ativo na Vitrine',
      descLabel: 'Descrição:',
      customAttrsTitle: 'Atributos Personalizados (Chave / Valor)',
      customAttrsHint: 'Adicione especificações flexíveis ao negócio (ex: "Cor": "Azul", "Tamanho": "G", "Voltagem": "220V")',
      attrKeyPlaceholder: 'Nome do atributo (chave)',
      attrValPlaceholder: 'Valor do atributo',
      removeAttrBtn: 'Remover',
      addAttrBtn: '+ Adicionar Atributo',
      saveBtn: 'Salvar Produto',
      cancelBtn: 'Cancelar',
      table: {
        name: 'Nome',
        sku: 'SKU',
        category: 'Categoria',
        price: 'Preço',
        stock: 'Estoque',
        status: 'Status',
        actions: 'Ações',
        activeBadge: 'Ativo',
        inactiveBadge: 'Inativo',
        editBtn: 'Editar',
        deleteBtn: 'Excluir',
        emptyMessage: 'Nenhum produto cadastrado no catálogo.'
      }
    },
    categories: {
      newTitle: 'Nova Categoria',
      editTitle: 'Editar Categoria',
      registeredTitle: 'Categorias Cadastradas',
      nameLabel: 'Nome da Categoria:',
      slugLabel: 'Slug (Identificador na URL):',
      descLabel: 'Descrição:',
      saveBtn: 'Salvar Categoria',
      cancelBtn: 'Cancelar',
      table: {
        name: 'Nome',
        slug: 'Slug',
        desc: 'Descrição',
        actions: 'Ações',
        editBtn: 'Editar',
        deleteBtn: 'Excluir',
        emptyMessage: 'Nenhuma categoria cadastrada.'
      }
    },
    settings: {
      sectionTitle: 'Configurações Gerais e Identidade da Loja',
      storeNameLabel: 'Nome da Loja:',
      currencyCodeLabel: 'Código da Moeda (ex: BRL, USD):',
      currencySymbolLabel: 'Símbolo da Moeda (ex: R$, $):',
      logoUrlLabel: 'URL do Logotipo/Ícone da Loja:',
      logoPreviewLabel: 'Pré-visualização do Logotipo:',
      descLabel: 'Descrição da Loja (usada para SEO e Vitrine):',
      presetsTitle: 'Esquemas de Cores Pré-definidos',
      presetsHint: 'Clique em um dos padrões prontos para aplicar uma combinação harmoniosa em todo o site:',
      customTitle: 'Personalização Detalhada da Paleta',
      customHint: 'Você pode refinar cada cor estrutural. O preview é aplicado em tempo real no site:',
      presetBadge: 'Baseado em Preset',
      customBadge: 'Modo Personalizado Ativo',
      headerBgLabel: 'Cor de Fundo do Cabeçalho (Navbar):',
      headerTextLabel: 'Cor do Texto e Links do Cabeçalho:',
      pageBgLabel: 'Cor de Fundo da Página:',
      textColorLabel: 'Cor Principal dos Textos:',
      primaryColorLabel: 'Cor Primária (Botões e Links Ativos):',
      accentColorLabel: 'Cor de Destaque (Preços e Badges):',
      footerBgLabel: 'Cor de Fundo do Rodapé:',
      footerTextLabel: 'Cor do Texto do Rodapé:',
      saveBtn: 'Salvar Todas as Configurações'
    },
    alerts: {
      confirmDeleteProduct: 'Deseja realmente remover este produto?',
      confirmDeleteCategory: 'Deseja realmente excluir esta categoria?',
      settingsSavedSuccess: 'Configurações e tema salvos com sucesso!',
      settingsSaveError: 'Erro ao salvar configurações.',
      categoryDeleteError: 'Erro ao excluir categoria.'
    }
  }
} as const;
