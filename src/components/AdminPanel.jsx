import React from 'react';
import { ProductRepository } from '../repositories/ProductRepository';
import { ShieldCheck, Plus, Minus, RotateCcw } from 'lucide-react';

const AdminPanel = ({ products, onProductStockUpdated }) => {
  
  const handleStockChange = (productId, newStock) => {
    const parsedStock = Math.max(0, parseInt(newStock, 10) || 0);
    const updatedProducts = ProductRepository.updateProductStock(productId, parsedStock);
    if (onProductStockUpdated) {
      onProductStockUpdated(updatedProducts);
    }
  };

  const handleIncrement = (product) => {
    handleStockChange(product.id, product.stock + 1);
  };

  const handleDecrement = (product) => {
    if (product.stock > 0) {
      handleStockChange(product.id, product.stock - 1);
    }
  };

  return (
    <div className="admin-section container">
      <div className="admin-header-card">
        <ShieldCheck size={32} className="admin-icon" />
        <div className="admin-header-text">
          <h2>Painel de Controle de Estoque</h2>
          <p>Ajuste os níveis de estoque de cada doce em tempo real. Quando um item zera, a mensagem de esgotado e bloqueio de compra é acionada automaticamente para os clientes.</p>
        </div>
      </div>

      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Doce</th>
              <th>Categoria</th>
              <th style={{ width: '150px', textAlign: 'right' }}>Preço</th>
              <th style={{ width: '220px', textAlign: 'center' }}>Estoque Atual</th>
              <th style={{ width: '120px', textAlign: 'center' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => {
              const isOutOfStock = product.stock === 0;

              return (
                <tr key={product.id} className="admin-tr">
                  <td>
                    <div className="admin-product-cell">
                      <img src={product.image} alt={product.name} className="admin-product-img" />
                      <div>
                        <strong>{product.name}</strong>
                        <span className="admin-product-id">ID: {product.id}</span>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className="category-pill">{product.category}</span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    R$ {product.price.toFixed(2)}
                  </td>
                  <td>
                    <div className="admin-stock-control-cell">
                      <button 
                        className="btn-stock-adjust" 
                        onClick={() => handleDecrement(product)}
                        disabled={product.stock === 0}
                      >
                        <Minus size={14} />
                      </button>
                      <input
                        type="number"
                        className="input-stock-num"
                        value={product.stock}
                        onChange={(e) => handleStockChange(product.id, e.target.value)}
                        min="0"
                      />
                      <button 
                        className="btn-stock-adjust" 
                        onClick={() => handleIncrement(product)}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    {isOutOfStock ? (
                      <span className="stock-status-badge out">Esgotado</span>
                    ) : (
                      <span className="stock-status-badge in">Em Estoque</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminPanel;
