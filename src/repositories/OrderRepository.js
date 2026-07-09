/**
 * OrderRepository - Gerencia a criação, histórico de pedidos e as avaliações.
 * Simula acesso a banco de dados usando LocalStorage.
 */

export const OrderRepository = {
  /**
   * Obtém todos os pedidos de um usuário específico.
   * @param {string} username Nome do usuário logado
   * @returns {Array} Lista de pedidos realizados pelo usuário
   */
  getOrdersByUser: (username) => {
    if (!username) return [];
    try {
      const key = `gd_orders_${username}`;
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error(`Erro ao obter pedidos de ${username}:`, error);
      return [];
    }
  },

  /**
   * Registra um novo pedido no histórico do usuário.
   * @param {string} username Nome do usuário logado
   * @param {Array} items Lista de itens comprados [{ id, name, price, quantity, category }]
   * @param {string} paymentMethod 'PIX' | 'Dinheiro' | 'Cartão de crédito' | 'Cartão de débito'
   * @param {number} totalOriginal Valor total sem desconto
   * @param {number} finalValue Valor total com desconto aplicado se aplicável
   * @param {boolean} pixDiscount Se o desconto de 5% PIX foi aplicado
   * @returns {Object|null} O pedido criado ou null em caso de erro
   */
  createOrder: (username, items, paymentMethod, totalOriginal, finalValue, pixDiscount) => {
    if (!username || !items || items.length === 0) return null;
    
    try {
      const orders = OrderRepository.getOrdersByUser(username);
      
      const newOrder = {
        id: `GD-${Math.floor(100000 + Math.random() * 900000)}`, // ID aleatório único
        date: new Date().toISOString(),
        items: items.map(item => ({
          id: item.id,
          name: item.name,
          price: item.price,
          quantity: item.quantity
        })),
        paymentMethod,
        totalOriginal: parseFloat(totalOriginal),
        finalValue: parseFloat(finalValue),
        pixDiscount,
        rating: null,   // Inicialmente sem avaliação
        comment: null   // Inicialmente sem comentário
      };
      
      const updatedOrders = [newOrder, ...orders]; // Pedidos mais novos primeiro
      localStorage.setItem(`gd_orders_${username}`, JSON.stringify(updatedOrders));
      
      return newOrder;
    } catch (error) {
      console.error(`Erro ao criar pedido para ${username}:`, error);
      return null;
    }
  },

  /**
   * Adiciona comentário e nota a um pedido já realizado.
   * @param {string} username Nome do usuário logado
   * @param {string} orderId ID do pedido (ex: GD-123456)
   * @param {number} rating Nota de 1 a 5 estrelas
   * @param {string} comment Comentário do cliente
   * @returns {boolean} Se a avaliação foi salva com sucesso
   */
  addReviewToOrder: (username, orderId, rating, comment) => {
    if (!username || !orderId) return false;
    
    try {
      const orders = OrderRepository.getOrdersByUser(username);
      const updatedOrders = orders.map(order => {
        if (order.id === orderId) {
          return {
            ...order,
            rating: parseInt(rating, 10),
            comment: comment.trim()
          };
        }
        return order;
      });
      
      localStorage.setItem(`gd_orders_${username}`, JSON.stringify(updatedOrders));
      return true;
    } catch (error) {
      console.error(`Erro ao adicionar avaliação ao pedido ${orderId}:`, error);
      return false;
    }
  }
};
