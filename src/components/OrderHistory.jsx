import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { OrderRepository } from '../repositories/OrderRepository';
import { Calendar, Tag, CreditCard, Star, MessageSquarePlus, MessageSquare, ClipboardList } from 'lucide-react';

const OrderHistory = ({ orders, onReviewSaved }) => {
  const { user } = useAuth();
  
  // Estados para gerenciar a avaliação ativa de um pedido
  const [activeOrderId, setActiveOrderId] = useState(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  const formatDate = (isoString) => {
    const date = new Date(isoString);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handleOpenReview = (order) => {
    setActiveOrderId(order.id);
    setRating(order.rating || 5);
    setComment(order.comment || '');
  };

  const handleSaveReview = (e) => {
    e.preventDefault();
    if (!comment.trim()) {
      alert('Por favor, escreva um comentário para a sua avaliação.');
      return;
    }
    
    const saved = OrderRepository.addReviewToOrder(user.username, activeOrderId, rating, comment);
    if (saved) {
      alert('Avaliação salva com sucesso! Obrigado por compartilhar sua opinião.');
      setActiveOrderId(null);
      setComment('');
      setRating(5);
      if (onReviewSaved) onReviewSaved();
    } else {
      alert('Não foi possível salvar a avaliação.');
    }
  };

  return (
    <div className="orders-section container">
      <div className="orders-summary-card">
        <ClipboardList size={32} className="summary-icon" />
        <div className="orders-summary-text">
          <h3>Seu Histórico de Doces</h3>
          <p>
            Olá <strong>{user?.username}</strong>! Você já realizou <strong>{orders.length}</strong> {orders.length === 1 ? 'pedido' : 'pedidos'} nesta loja.
          </p>
        </div>
      </div>

      {orders.length === 0 ? (
        <div className="no-orders-box">
          <p>Você ainda não realizou nenhum pedido conosco.</p>
          <p className="no-orders-subtitle">Seus doces favoritos estão esperando por você na aba "Loja"!</p>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map(order => (
            <div key={order.id} className="order-history-card">
              <div className="order-history-header">
                <div>
                  <span className="order-id-badge">#{order.id}</span>
                  <span className="order-date">
                    <Calendar size={14} />
                    {formatDate(order.date)}
                  </span>
                </div>
                <div className="order-total-price">
                  R$ {order.finalValue.toFixed(2)}
                </div>
              </div>

              <div className="order-history-body">
                <div className="order-items-list-history">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="order-item-history-row">
                      <span>{item.name}</span>
                      <span className="order-item-history-qty">x{item.quantity}</span>
                    </div>
                  ))}
                </div>

                <div className="order-details-meta">
                  <span className="meta-payment">
                    <CreditCard size={14} />
                    {order.paymentMethod}
                  </span>
                  {order.pixDiscount && <span className="meta-discount">Desc. 5% Pix aplicado</span>}
                </div>

                {/* Área de Avaliações / Comentários */}
                <div className="order-review-area">
                  {order.rating ? (
                    <div className="saved-review-box">
                      <div className="saved-review-header">
                        <div className="stars-row">
                          {[...Array(5)].map((_, i) => (
                            <Star 
                              key={i} 
                              size={16} 
                              fill={i < order.rating ? 'var(--color-accent)' : 'none'} 
                              color="var(--color-accent)" 
                            />
                          ))}
                        </div>
                        <span className="review-label">Sua Avaliação</span>
                      </div>
                      <p className="saved-review-comment">
                        <MessageSquare size={14} />
                        "{order.comment}"
                      </p>
                    </div>
                  ) : activeOrderId === order.id ? (
                    <form onSubmit={handleSaveReview} className="review-form">
                      <h4 className="review-form-title">Avalie seu Pedido #{order.id}</h4>
                      
                      <div className="rating-select-group">
                        <span className="rating-label">Nota:</span>
                        <div className="stars-interactive">
                          {[1, 2, 3, 4, 5].map((starNum) => (
                            <button
                              key={starNum}
                              type="button"
                              onClick={() => setRating(starNum)}
                              className="btn-interactive-star"
                            >
                              <Star 
                                size={22} 
                                fill={starNum <= rating ? 'var(--color-accent)' : 'none'} 
                                color="var(--color-accent)" 
                              />
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="comment-input-group">
                        <textarea
                          className="comment-textarea"
                          placeholder="Deixe um comentário sobre o seu pedido (ex: entrega rápida, doces muito saborosos...)"
                          value={comment}
                          onChange={(e) => setComment(e.target.value)}
                          rows={3}
                        />
                      </div>

                      <div className="review-form-actions">
                        <button type="submit" className="btn-primary sm">Salvar Avaliação</button>
                        <button 
                          type="button" 
                          className="btn-cancel-review"
                          onClick={() => setActiveOrderId(null)}
                        >
                          Cancelar
                        </button>
                      </div>
                    </form>
                  ) : (
                    <button 
                      className="btn-add-review" 
                      onClick={() => handleOpenReview(order)}
                    >
                      <MessageSquarePlus size={16} />
                      <span>Adicionar Avaliação e Comentário</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default OrderHistory;
