import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { OrderRepository } from '../repositories/OrderRepository';
import { ProductRepository } from '../repositories/ProductRepository';
import { X, Trash2, CheckCircle2, AlertTriangle, CreditCard, Landmark, DollarSign, Wallet } from 'lucide-react';
import { handleImageError } from '../utils/imageFallback';

const Cart = ({ isOpen, onClose, onOrderPlaced, onRefreshProducts }) => {
  const { user } = useAuth();
  const { 
    cart, 
    removeFromCart, 
    updateQuantity, 
    clearCart, 
    totalPrice, 
    pixDiscountValue, 
    pixTotalPrice,
    getCartWarnings,
    adjustCartToStock
  } = useCart();

  const [paymentMethod, setPaymentMethod] = useState('PIX');
  const [warnings, setWarnings] = useState([]);
  const [successOrder, setSuccessOrder] = useState(null);

  // Executa checagem de estoque atualizado sempre que o carrinho é aberto
  useEffect(() => {
    if (isOpen && cart.length > 0) {
      const freshProducts = ProductRepository.getAllProducts();
      const currentWarnings = getCartWarnings(freshProducts);
      
      if (currentWarnings.length > 0) {
        setWarnings(currentWarnings);
        adjustCartToStock(freshProducts);
        onRefreshProducts(); // Atualiza a tela de listagem de produtos
      } else {
        setWarnings([]);
      }
    }
  }, [isOpen, cart, onRefreshProducts]);

  if (!isOpen) return null;

  const handleCheckout = () => {
    // 1. Checagem final de estoque antes do fechamento
    const freshProducts = ProductRepository.getAllProducts();
    const finalWarnings = getCartWarnings(freshProducts);
    
    if (finalWarnings.length > 0) {
      alert('Houve alteração no estoque de alguns doces enquanto você finalizava a compra. Seu carrinho foi ajustado.');
      setWarnings(finalWarnings);
      adjustCartToStock(freshProducts);
      onRefreshProducts();
      return;
    }

    const isPix = paymentMethod === 'PIX';
    const finalVal = isPix ? pixTotalPrice : totalPrice;

    // 2. Decrementar estoque
    const stockDeducted = ProductRepository.decrementStocks(cart);
    if (!stockDeducted) {
      alert('Infelizmente, algum produto esgotou no estoque antes da finalização. Ajustando carrinho...');
      adjustCartToStock(ProductRepository.getAllProducts());
      onRefreshProducts();
      return;
    }

    // 3. Criar pedido
    const newOrder = OrderRepository.createOrder(
      user.username,
      cart,
      paymentMethod,
      totalPrice,
      finalVal,
      isPix
    );

    if (newOrder) {
      setSuccessOrder(newOrder);
      clearCart();
      onRefreshProducts(); // Atualiza estoque na tela principal
      if (onOrderPlaced) onOrderPlaced();
    } else {
      alert('Erro ao processar o pedido. Tente novamente.');
    }
  };

  const closeSuccessScreen = () => {
    setSuccessOrder(null);
    onClose();
  };

  return (
    <div className="cart-overlay">
      <div className="cart-sidebar">
        <div className="cart-header">
          <h2>Meu Carrinho</h2>
          <button className="btn-close-cart" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        {successOrder ? (
          <div className="cart-success-view">
            <CheckCircle2 size={64} className="success-icon" />
            <h3>Pedido Finalizado!</h3>
            <p className="success-code">Código do Pedido: <strong>{successOrder.id}</strong></p>
            <p className="success-text">Muito obrigado pela preferência! Seu pedido já está sendo preparado com muito carinho.</p>
            <div className="success-summary">
              <p>Forma de Pagamento: <strong>{successOrder.paymentMethod}</strong></p>
              <p>Total Pago: <strong>R$ {successOrder.finalValue.toFixed(2)}</strong></p>
              {successOrder.pixDiscount && <p className="success-discount-tag">(5% Pix Desconto Aplicado!)</p>}
            </div>
            <button className="btn-accent" style={{ marginTop: '20px', width: '100%' }} onClick={closeSuccessScreen}>
              Continuar Comprando
            </button>
          </div>
        ) : cart.length === 0 ? (
          <div className="cart-empty-view">
            <p>Seu carrinho está vazio.</p>
            <p className="cart-empty-suggestion">Que tal adicionar alguns doces deliciosos para alegrar o seu dia?</p>
            <button className="btn-primary" style={{ marginTop: '20px' }} onClick={onClose}>
              Ver Produtos
            </button>
          </div>
        ) : (
          <>
            {/* Mensagens de aviso de estoque */}
            {warnings.length > 0 && (
              <div className="cart-warnings-box">
                <div className="warnings-header">
                  <AlertTriangle size={18} />
                  <span>Atenção sobre o estoque:</span>
                </div>
                <ul>
                  {warnings.map((w, idx) => <li key={idx}>{w}</li>)}
                </ul>
              </div>
            )}

            <div className="cart-items-list">
              {cart.map(item => (
                <div key={item.id} className="cart-item-row">
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="cart-item-img" 
                    onError={handleImageError}
                  />

                  <div className="cart-item-details">
                    <h4 className="cart-item-name">{item.name}</h4>
                    <span className="cart-item-unit-price">R$ {item.price.toFixed(2)}</span>
                    <div className="cart-item-qty-actions">
                      <div className="quantity-control sm">
                        <button 
                          className="btn-quantity" 
                          onClick={() => updateQuantity(item.id, item.quantity - 1, item.stock)}
                        >
                          -
                        </button>
                        <span className="quantity-value">{item.quantity}</span>
                        <button 
                          className="btn-quantity" 
                          onClick={() => updateQuantity(item.id, item.quantity + 1, item.stock)}
                        >
                          +
                        </button>
                      </div>
                      <button className="btn-remove-item" onClick={() => removeFromCart(item.id)} title="Excluir item">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  <div className="cart-item-total-col">
                    R$ {(item.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-payment-section">
              <h3>Forma de Pagamento</h3>
              <div className="payment-options-grid">
                <button 
                  className={`payment-option-btn ${paymentMethod === 'PIX' ? 'active' : ''}`}
                  onClick={() => setPaymentMethod('PIX')}
                >
                  <Landmark size={18} />
                  <span>PIX (5% desc)</span>
                </button>
                <button 
                  className={`payment-option-btn ${paymentMethod === 'Dinheiro' ? 'active' : ''}`}
                  onClick={() => setPaymentMethod('Dinheiro')}
                >
                  <DollarSign size={18} />
                  <span>Dinheiro</span>
                </button>
                <button 
                  className={`payment-option-btn ${paymentMethod === 'Cartão de crédito' ? 'active' : ''}`}
                  onClick={() => setPaymentMethod('Cartão de crédito')}
                >
                  <CreditCard size={18} />
                  <span>C. Crédito</span>
                </button>
                <button 
                  className={`payment-option-btn ${paymentMethod === 'Cartão de débito' ? 'active' : ''}`}
                  onClick={() => setPaymentMethod('Cartão de débito')}
                >
                  <Wallet size={18} />
                  <span>C. Débito</span>
                </button>
              </div>
            </div>

            <div className="cart-summary-section">
              <div className="summary-row">
                <span>Subtotal:</span>
                <span>R$ {totalPrice.toFixed(2)}</span>
              </div>
              
              {paymentMethod === 'PIX' && (
                <div className="summary-row discount-row">
                  <span>Desconto Pix (5%):</span>
                  <span>- R$ {pixDiscountValue.toFixed(2)}</span>
                </div>
              )}
              
              <div className="summary-row total-row">
                <span>Total a Pagar:</span>
                <span className="final-price-text">
                  R$ {(paymentMethod === 'PIX' ? pixTotalPrice : totalPrice).toFixed(2)}
                </span>
              </div>

              <button className="btn-checkout" onClick={handleCheckout}>
                Finalizar Pedido
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
