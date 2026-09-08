/**
 * ProductRepository - Gerencia a leitura e escrita dos doces e seus estoques.
 * Simula acesso a banco de dados usando LocalStorage.
 */

const DEFAULT_PRODUCTS = [
  // COPOS DA FELICIDADE
  {
    id: 'copo-ninho-nutella',
    name: 'Copo da Felicidade Ninho & Nutella',
    description: 'Camadas generosas de creme de leite Ninho artesanal, creme de chocolate Nutella genuíno e morangos frescos picados.',
    price: 18.00,
    category: 'Copos da felicidade',
    image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=500&auto=format&fit=crop&q=80',
    stock: 8
  },
  {
    id: 'copo-morango-brigadeiro',
    name: 'Copo de Morango com Brigadeiro',
    description: 'Brigadeiro gourmet de colher, creme de baunilha, pedaços de morango e raspas de chocolate belga.',
    price: 16.50,
    category: 'Copos da felicidade',
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=500&auto=format&fit=crop&q=80',
    stock: 5
  },
  {
    id: 'copo-supremo-kinder',
    name: 'Copo Supremo de Kinder Bueno',
    description: 'Creme trufado de avelã branca, pedaços de Kinder Bueno, brigadeiro ao leite e finalizado com um Kinder inteiro no topo.',
    price: 22.00,
    category: 'Copos da felicidade',
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=500&auto=format&fit=crop&q=80',
    stock: 2
  },

  // BOLOS
  {
    id: 'bolo-cenoura-vulkan',
    name: 'Bolo de Cenoura Vulcão',
    description: 'Bolo de cenoura super fofinho com uma cratera cheia de calda quente de chocolate gourmet que escorre ao cortar.',
    price: 25.00,
    category: 'bolos',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=80',
    stock: 4
  },
  {
    id: 'bolo-red-velvet',
    name: 'Bolo Premium Red Velvet',
    description: 'Massa vermelha aveludada, recheio e cobertura cremosa de cream cheese frosting com um toque de limão.',
    price: 45.00,
    category: 'bolos',
    image: 'https://images.unsplash.com/photo-1616260841582-4e70f69d3c47?w=500&auto=format&fit=crop&q=80',
    stock: 3
  },
  {
    id: 'bolo-pote-ninho-esgotado',
    name: 'Bolo de Pote Ninho com Chocolate',
    description: 'Massa de chocolate úmida e recheio cremoso de leite Ninho. O queridinho da confeitaria.',
    price: 12.00,
    category: 'bolos',
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=500&auto=format&fit=crop&q=80',
    stock: 0 // Estoque inicial 0 para testar mensagem de esgotado
  },

  // BROWNIES
  {
    id: 'brownie-doce-leite',
    name: 'Brownie com Doce de Leite',
    description: 'Brownie tradicional com casquinha crocante, massa molhadinha por dentro, coberto com doce de leite caseiro.',
    price: 8.50,
    category: 'Brownies',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=80',
    stock: 12
  },
  {
    id: 'marmita-brownie-nutella',
    name: 'Marmitinha de Brownie Nutella',
    description: 'Uma generosa porção de cubos de brownie afogados em creme de leite ninho e calda de pura Nutella.',
    price: 15.00,
    category: 'Brownies',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=80',
    stock: 6
  },
  {
    id: 'pizza-brownie',
    name: 'Fatia de Pizza Brownie',
    description: 'Fatia triangular de brownie com cobertura metade brigadeiro ao leite e metade chocolate branco com confeitos.',
    price: 18.00,
    category: 'Brownies',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=80',
    stock: 3
  },

  // TORTAS
  {
    id: 'torta-holandesa',
    name: 'Torta Holandesa Cremosa',
    description: 'Creme leve de baunilha, base de biscoito, cobertura fina de ganache de chocolate e contorno de biscoito Calipso.',
    price: 14.50,
    category: 'Tortas',
    image: 'https://images.unsplash.com/photo-1519869325930-281384150729?w=500&auto=format&fit=crop&q=80',
    stock: 5
  },
  {
    id: 'torta-limao-gourmet',
    name: 'Torta de Limão Gourmet',
    description: 'Massa podre crocante, recheio azedinho de limão siciliano e cobertura de merengue suíço maçaricado.',
    price: 12.50,
    category: 'Tortas',
    image: 'https://images.unsplash.com/photo-1519869325930-281384150729?w=500&auto=format&fit=crop&q=80',
    stock: 7
  },
  {
    id: 'torta-banoffee-esgotada',
    name: 'Banoffee de Banana & Caramelo',
    description: 'Base de biscoito, doce de leite suave, bananas frescas fatiadas e cobertura de chantilly com canela salpicada.',
    price: 15.00,
    category: 'Tortas',
    image: 'https://images.unsplash.com/photo-1519869325930-281384150729?w=500&auto=format&fit=crop&q=80',
    stock: 0 // Estoque inicial 0 para testar mensagem de esgotado
  },

  // NOVIDADES
  {
    id: 'cookie-nutella',
    name: 'Cookie Recheado com Nutella',
    description: 'Cookie americano crocante por fora e macio por dentro, transbordando recheio cremoso de Nutella ao morder.',
    price: 9.00,
    category: 'Novidades',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500&auto=format&fit=crop&q=80',
    stock: 10
  },
  {
    id: 'pipoca-gourmet-ninho',
    name: 'Pipoca Gourmet Ninho & White',
    description: 'Pipoca caramelizada super crocante, envolta em uma casca grossa de chocolate branco e polvilhada com Leite Ninho.',
    price: 10.00,
    category: 'Novidades',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&auto=format&fit=crop&q=80',
    stock: 15
  }
];

export const ProductRepository = {
  /**
   * Obtém todos os produtos cadastrados.
   * Inicializa o LocalStorage com valores padrão se estiver vazio.
   * @returns {Array} Lista de produtos
   */
  getAllProducts: () => {
    try {
      const stored = localStorage.getItem('gd_products');
      if (stored) {
        return JSON.parse(stored);
      }
      
      // Inicializa com os dados padrão se não houver registros
      localStorage.setItem('gd_products', JSON.stringify(DEFAULT_PRODUCTS));
      return DEFAULT_PRODUCTS;
    } catch (error) {
      console.error('Erro ao ler produtos do LocalStorage:', error);
      return DEFAULT_PRODUCTS;
    }
  },

  /**
   * Atualiza o estoque de um produto específico.
   * @param {string} productId ID do produto a atualizar
   * @param {number} newStock Quantidade de estoque nova
   * @returns {Array} Lista de produtos atualizada
   */
  updateProductStock: (productId, newStock) => {
    try {
      const products = ProductRepository.getAllProducts();
      const updated = products.map(p => {
        if (p.id === productId) {
          return { ...p, stock: Math.max(0, parseInt(newStock, 10)) };
        }
        return p;
      });
      localStorage.setItem('gd_products', JSON.stringify(updated));
      return updated;
    } catch (error) {
      console.error('Erro ao atualizar estoque no LocalStorage:', error);
      return [];
    }
  },

  /**
   * Atualiza a foto (URL ou Base64) de um produto específico.
   * @param {string} productId ID do produto
   * @param {string} imageData Base64 ou URL da nova imagem
   * @returns {Array} Lista atualizada de produtos
   */
  updateProductImage: (productId, imageData) => {
    try {
      const products = ProductRepository.getAllProducts();
      const updated = products.map(p => {
        if (p.id === productId) {
          return { ...p, image: imageData };
        }
        return p;
      });
      localStorage.setItem('gd_products', JSON.stringify(updated));
      return updated;
    } catch (error) {
      console.error('Erro ao atualizar foto do produto no LocalStorage:', error);
      return [];
    }
  },

  /**
   * Adiciona um novo produto com suporte a upload de imagem Base64.
   * @param {Object} newProduct { name, description, price, category, image, stock }
   * @returns {Array} Lista atualizada de produtos
   */
  addProduct: (newProduct) => {
    try {
      const products = ProductRepository.getAllProducts();
      const id = newProduct.id || `doce-${Date.now()}`;
      const productToAdd = {
        id,
        name: newProduct.name || 'Novo Doce',
        description: newProduct.description || '',
        price: parseFloat(newProduct.price) || 0,
        category: newProduct.category || 'Novidades',
        image: newProduct.image || '',
        stock: parseInt(newProduct.stock, 10) || 0
      };
      const updated = [productToAdd, ...products];
      localStorage.setItem('gd_products', JSON.stringify(updated));
      return updated;
    } catch (error) {
      console.error('Erro ao adicionar produto no LocalStorage:', error);
      return [];
    }
  },

  /**
   * Exclui um produto do catálogo.
   * @param {string} productId ID do produto a remover
   * @returns {Array} Lista atualizada
   */
  deleteProduct: (productId) => {
    try {
      const products = ProductRepository.getAllProducts();
      const updated = products.filter(p => p.id !== productId);
      localStorage.setItem('gd_products', JSON.stringify(updated));
      return updated;
    } catch (error) {
      console.error('Erro ao deletar produto do LocalStorage:', error);
      return [];
    }
  },

  /**
   * Reduz o estoque de múltiplos itens comprados de uma só vez (fechamento de pedido).
   * @param {Array} items Lista de itens do carrinho [{ id, quantity }]
   * @returns {boolean} Se a operação foi bem-sucedida ou se faltou estoque
   */
  decrementStocks: (items) => {
    try {
      const products = ProductRepository.getAllProducts();
      
      // Primeiro verifica se há estoque suficiente para TODOS os itens
      for (const item of items) {
        const prod = products.find(p => p.id === item.id);
        if (!prod || prod.stock < item.quantity) {
          return false; // Estoque insuficiente
        }
      }
      
      // Realiza a dedução do estoque
      const updated = products.map(p => {
        const cartItem = items.find(item => item.id === p.id);
        if (cartItem) {
          return { ...p, stock: p.stock - cartItem.quantity };
        }
        return p;
      });
      
      localStorage.setItem('gd_products', JSON.stringify(updated));
      return true;
    } catch (error) {
      console.error('Erro ao deduzir estoques no LocalStorage:', error);
      return false;
    }
  }
};

