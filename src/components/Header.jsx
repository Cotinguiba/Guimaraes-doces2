import React from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { ShoppingCart, LogOut, Phone, ShieldCheck, User } from 'lucide-react';
import { handleImageError } from '../utils/imageFallback';

const Header = ({ onOpenCart, activeTab, onSelectTab }) => {
  const { user, logout, isAdmin } = useAuth();
  const { totalItems } = useCart();

  const handleWhatsAppClick = () => {
    // Abre conversa no WhatsApp com número configurado
    const number = '5511983994895';
    const message = encodeURIComponent('Olá Guimarães Doces, gostaria de tirar uma dúvida sobre os produtos!');
    window.open(`https://wa.me/${number}?text=${message}`, '_blank');
  };

  return (
    <header className="main-header">
      <div className="header-top-bar">
        <div className="container header-top-content">
          <div className="header-user-info">
            <span className="user-badge">
              {isAdmin ? <ShieldCheck size={16} /> : <User size={16} />}
              Olá, <strong>{user?.username}</strong> ({isAdmin ? 'Administrador' : 'Cliente'})
            </span>
          </div>
          <div className="header-actions">
            <button className="whatsapp-button" onClick={handleWhatsAppClick} title="Entrar em contato via WhatsApp">
              <Phone size={16} />
              <span>(11) 98399-4895</span>
            </button>
            <button className="logout-button" onClick={logout} title="Sair do Sistema">
              <LogOut size={16} />
              <span>Sair</span>
            </button>
          </div>
        </div>
      </div>

      <div className="header-hero">
        <div className="logo-container-3d">
          <img 
            src="/logo_3d.png" 
            alt="Guimarães Doces Logo 3D" 
            className="header-logo-3d" 
            onError={(e) => handleImageError(e, '/logo_3d.svg')}
          />
        </div>
        <div className="title-container">
          <h1 className="static-title">Guimarães Doces</h1>
          <p className="header-subtitle">Adoçando seus melhores momentos com amor e arte</p>
        </div>
      </div>


      <nav className="header-navigation">
        <div className="container nav-content">
          <div className="nav-tabs">
            <button 
              className={`nav-tab ${activeTab === 'shop' ? 'active' : ''}`}
              onClick={() => onSelectTab('shop')}
            >
              Loja
            </button>
            <button 
              className={`nav-tab ${activeTab === 'history' ? 'active' : ''}`}
              onClick={() => onSelectTab('history')}
            >
              {isAdmin ? 'Todos os Pedidos' : 'Meus Pedidos'}
            </button>
            {isAdmin && (
              <button 
                className={`nav-tab ${activeTab === 'admin' ? 'active' : ''}`}
                onClick={() => onSelectTab('admin')}
              >
                Gerenciar Estoque
              </button>
            )}
          </div>

          <button className="cart-trigger" onClick={onOpenCart}>
            <div className="cart-icon-container">
              <ShoppingCart size={22} />
              {totalItems > 0 && <span className="cart-badge-count">{totalItems}</span>}
            </div>
            <span className="cart-trigger-label">Meu Carrinho</span>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
