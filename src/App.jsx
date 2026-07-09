import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider, useCart } from './context/CartContext';
import { ProductRepository } from './repositories/ProductRepository';
import { OrderRepository } from './repositories/OrderRepository';
import Login from './components/Login';
import Header from './components/Header';
import ProductList from './components/ProductList';
import BestSellers from './components/BestSellers';
import Cart from './components/Cart';
import OrderHistory from './components/OrderHistory';
import AdminPanel from './components/AdminPanel';

// Componente interno que consome os contextos
const MainApp = () => {
  const { isAuthenticated, user, isAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState('shop'); // 'shop' | 'history' | 'admin'
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // Estado local sincronizado para refletir mudanças do admin e compras instantaneamente
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);

  // Carrega produtos e pedidos ao inicializar ou mudar de usuário
  useEffect(() => {
    if (isAuthenticated && user) {
      setProducts(ProductRepository.getAllProducts());
      setOrders(OrderRepository.getOrdersByUser(user.username));
      
      // Se um cliente logar, garantir que ele não fique preso na aba do admin
      if (activeTab === 'admin' && !isAdmin) {
        setActiveTab('shop');
      }
    }
  }, [isAuthenticated, user, isAdmin]);

  // Atualiza produtos (usado pelo painel admin e pelo checkout)
  const handleRefreshProducts = () => {
    setProducts(ProductRepository.getAllProducts());
  };

  // Callback de estoque atualizado no AdminPanel
  const handleProductStockUpdated = (newProducts) => {
    setProducts(newProducts);
  };

  // Callback de pedido finalizado com sucesso no carrinho
  const handleOrderPlaced = () => {
    if (user) {
      setOrders(OrderRepository.getOrdersByUser(user.username));
      handleRefreshProducts();
    }
  };

  // Callback de avaliação salva com sucesso no histórico de pedidos
  const handleReviewSaved = () => {
    if (user) {
      setOrders(OrderRepository.getOrdersByUser(user.username));
    }
  };

  if (!isAuthenticated) {
    return <Login />;
  }

  return (
    <div className="app-layout">
      <Header 
        onOpenCart={() => setIsCartOpen(true)} 
        activeTab={activeTab} 
        onSelectTab={setActiveTab} 
      />

      <main style={{ paddingBottom: '80px' }}>
        {activeTab === 'shop' && (
          <>
            <ProductList products={products} />
            <BestSellers />
          </>
        )}

        {activeTab === 'history' && (
          <OrderHistory orders={orders} onReviewSaved={handleReviewSaved} />
        )}

        {activeTab === 'admin' && isAdmin && (
          <AdminPanel 
            products={products} 
            onProductStockUpdated={handleProductStockUpdated} 
          />
        )}
      </main>

      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        onOrderPlaced={handleOrderPlaced}
        onRefreshProducts={handleRefreshProducts}
      />
    </div>
  );
};

// Wrapper para disponibilizar os providers a toda aplicação
function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <MainApp />
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
