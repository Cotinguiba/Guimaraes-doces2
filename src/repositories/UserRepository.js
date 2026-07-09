/**
 * UserRepository - Interface de dados do Usuário.
 * Siga este padrão para substituir por chamadas de API futuramente.
 */
export const UserRepository = {
  /**
   * Obtém o usuário atualmente logado.
   * @returns {Object|null} { username, role } ou null
   */
  getCurrentUser: () => {
    try {
      const user = localStorage.getItem('gd_current_user');
      return user ? JSON.parse(user) : null;
    } catch (error) {
      console.error('Erro ao ler usuário do LocalStorage:', error);
      return null;
    }
  },

  /**
   * Salva a sessão do usuário.
   * @param {string} username Nome do usuário
   * @param {string} role 'client' | 'admin'
   * @returns {Object} O usuário criado
   */
  login: (username, role) => {
    const user = { username: username.trim(), role };
    localStorage.setItem('gd_current_user', JSON.stringify(user));
    
    // Inicializar histórico de pedidos vazios se não houver pedidos para este usuário
    const ordersKey = `gd_orders_${user.username}`;
    if (!localStorage.getItem(ordersKey)) {
      localStorage.setItem(ordersKey, JSON.stringify([]));
    }
    
    return user;
  },

  /**
   * Encerra a sessão do usuário.
   */
  logout: () => {
    localStorage.removeItem('gd_current_user');
  }
};
