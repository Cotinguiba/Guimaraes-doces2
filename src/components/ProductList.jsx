import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingBag, EyeOff } from 'lucide-react';
import { handleImageError } from '../utils/imageFallback';

const ProductList = ({ products }) => {
  const { cart, addToCart, updateQuantity } = useCart();
  const [selectedCategory, setSelectedCategory] = useState('Copos da felicidade');

  // Categorias exigidas no brief
  const categories = ['Copos da felicidade', 'bolos', 'Brownies', 'Tortas', 'Novidades'];

  const filteredProducts = products.filter(p => p.category === selectedCategory);

  const getCartItem = (productId) => {
    return cart.find(item => item.id === productId);
  };

  return (
    <div className="shop-section">
      <div className="tabs-container">
        {categories.map(category => (
          <button
            key={category}
            className={`tab-button ${selectedCategory === category ? 'active' : ''}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="products-grid">
        {filteredProducts.map(product => {
          const cartItem = getCartItem(product.id);
          const isOutOfStock = product.stock === 0;

          return (
            <div key={product.id} className="product-card">
              {isOutOfStock && <span className="out-of-stock-badge">Esgotado</span>}
              <img 
                src={product.image} 
                alt={product.name} 
                className="product-card-image" 
                onError={handleImageError}
              />

              
              <div>
                <h3 className="product-card-title">{product.name}</h3>
                <p className="product-card-desc">{product.description}</p>
              </div>

              <div className="product-card-action-area">
                <div className="product-card-footer">
                  <span className="product-card-price">{product.price.toFixed(2)}</span>
                  
                  {!isOutOfStock && (
                    <>
                      {cartItem ? (
                        <div className="quantity-control">
                          <button
                            className="btn-quantity"
                            onClick={() => updateQuantity(product.id, cartItem.quantity - 1, product.stock)}
                          >
                            -
                          </button>
                          <span className="quantity-value">{cartItem.quantity}</span>
                          <button
                            className="btn-quantity"
                            onClick={() => updateQuantity(product.id, cartItem.quantity + 1, product.stock)}
                          >
                            +
                          </button>
                        </div>
                      ) : (
                        <button
                          className="btn-primary"
                          onClick={() => addToCart(product, 1)}
                        >
                          <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                            <ShoppingBag size={16} /> Adicionar
                          </span>
                        </button>
                      )}
                    </>
                  )}
                </div>

                {isOutOfStock && (
                  <div className="out-of-stock-container">
                    <EyeOff size={16} style={{ marginBottom: '4px' }} />
                    <p>Infelizmente todos já foram vendidos, mas tenho certeza que há outro produto que ira lhe agradar</p>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProductList;
