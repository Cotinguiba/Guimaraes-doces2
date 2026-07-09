import React, { createContext, useState, useContext, useEffect } from 'react';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // Adiciona item ao carrinho
  const addToCart = (product, quantity = 1) => {
    setCart(prevCart => {
      const existing = prevCart.find(item => item.id === product.id);
      
      if (existing) {
        // Garantir que a quantidade no carrinho não exceda o estoque disponível
        const newQty = existing.quantity + quantity;
        if (newQty > product.stock) {
          alert(`Desculpe, estoque máximo atingido para ${product.name}. Apenas ${product.stock} unidades disponíveis.`);
          return prevCart.map(item => 
            item.id === product.id ? { ...item, quantity: product.stock } : item
          );
        }
        return prevCart.map(item => 
          item.id === product.id ? { ...item, quantity: newQty } : item
        );
      } else {
        // Novo item
        if (quantity > product.stock) {
          alert(`Desculpe, estoque máximo atingido para ${product.name}. Apenas ${product.stock} unidades disponíveis.`);
          return [...prevCart, { ...product, quantity: product.stock }];
        }
        return [...prevCart, { ...product, quantity }];
      }
    });
  };

  // Remove item do carrinho
  const removeFromCart = (productId) => {
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
  };

  // Atualiza quantidade do item
  const updateQuantity = (productId, quantity, maxStock) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    
    if (quantity > maxStock) {
      alert(`Desculpe, não há estoque suficiente. Limite de ${maxStock} unidades.`);
      quantity = maxStock;
    }
    
    setCart(prevCart => 
      prevCart.map(item => 
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  // Limpa o carrinho
  const clearCart = () => {
    setCart([]);
  };

  // Total de itens
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  // Valor total original
  const totalPrice = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  // Desconto de 5% (PIX)
  const pixDiscountValue = totalPrice * 0.05;

  // Valor total com desconto de PIX
  const pixTotalPrice = totalPrice * 0.95;

  /**
   * Verifica se os itens do carrinho estão dentro do estoque atual.
   * Útil quando o administrador altera o estoque enquanto itens estão no carrinho.
   * @param {Array} currentProducts Lista atualizada de produtos do repositório
   * @returns {Array} Array de mensagens de aviso
   */
  const getCartWarnings = (currentProducts) => {
    const warnings = [];
    cart.forEach(item => {
      const dbProduct = currentProducts.find(p => p.id === item.id);
      if (!dbProduct || dbProduct.stock === 0) {
        warnings.push(`O produto "${item.name}" esgotou no estoque e será removido ou ajustado.`);
      } else if (item.quantity > dbProduct.stock) {
        warnings.push(`A quantidade de "${item.name}" no carrinho foi reduzida para ${dbProduct.stock} devido ao estoque disponível.`);
      }
    });
    return warnings;
  };

  /**
   * Corrige automaticamente as quantidades no carrinho com base no estoque atualizado.
   * @param {Array} currentProducts Lista atualizada de produtos
   */
  const adjustCartToStock = (currentProducts) => {
    setCart(prevCart => {
      return prevCart
        .map(item => {
          const dbProduct = currentProducts.find(p => p.id === item.id);
          if (!dbProduct || dbProduct.stock === 0) {
            return null; // Será filtrado
          }
          if (item.quantity > dbProduct.stock) {
            return { ...item, quantity: dbProduct.stock };
          }
          return item;
        })
        .filter(Boolean);
    });
  };

  const value = {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalItems,
    totalPrice,
    pixDiscountValue,
    pixTotalPrice,
    getCartWarnings,
    adjustCartToStock
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart deve ser usado dentro de um CartProvider');
  }
  return context;
};
