import React, { useState } from 'react';
import { ProductRepository } from '../repositories/ProductRepository';
import { ShieldCheck, Plus, Minus, Upload, Image as ImageIcon, Trash2, CheckCircle, PlusCircle } from 'lucide-react';
import { handleImageError } from '../utils/imageFallback';

const AdminPanel = ({ products, onProductStockUpdated }) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    description: '',
    price: '',
    category: 'Copos da felicidade',
    stock: 10,
    image: ''
  });
  const [uploadStatus, setUploadStatus] = useState('');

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

  // Processa o upload da imagem e converte para Base64 (garante funcionamento em qualquer rede externa)
  const handleImageFileUpload = (e, productId = null) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      alert('Por favor, selecione um arquivo de imagem válido (JPG, PNG, WEBP).');
      return;
    }

    // Limite de 3MB para manter performance no localStorage
    if (file.size > 3 * 1024 * 1024) {
      alert('A imagem é muito grande. Escolha uma imagem com menos de 3MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64Data = event.target.result;
      if (productId) {
        // Atualiza a foto do produto existente
        const updated = ProductRepository.updateProductImage(productId, base64Data);
        if (onProductStockUpdated) {
          onProductStockUpdated(updated);
        }
        setUploadStatus(`Foto do produto atualizada com sucesso!`);
        setTimeout(() => setUploadStatus(''), 3000);
      } else {
        // Define a imagem para o novo produto no formulário
        setNewProduct(prev => ({ ...prev, image: base64Data }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddProductSubmit = (e) => {
    e.preventDefault();
    if (!newProduct.name.trim() || !newProduct.price) {
      alert('Preencha o nome e preço do doce.');
      return;
    }

    const updated = ProductRepository.addProduct(newProduct);
    if (onProductStockUpdated) {
      onProductStockUpdated(updated);
    }

    setNewProduct({
      name: '',
      description: '',
      price: '',
      category: 'Copos da felicidade',
      stock: 10,
      image: ''
    });
    setShowAddModal(false);
    setUploadStatus('Novo doce adicionado com sucesso!');
    setTimeout(() => setUploadStatus(''), 3000);
  };

  const handleDeleteProduct = (productId, name) => {
    if (window.confirm(`Tem certeza que deseja remover "${name}"?`)) {
      const updated = ProductRepository.deleteProduct(productId);
      if (onProductStockUpdated) {
        onProductStockUpdated(updated);
      }
    }
  };

  return (
    <div className="admin-section container">
      <div className="admin-header-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <ShieldCheck size={36} className="admin-icon" />
          <div className="admin-header-text">
            <h2>Painel de Gestão de Estoque e Fotos</h2>
            <p>Gerencie o estoque em tempo real e faça upload de fotos dos produtos. As fotos enviadas são salvas em formato Base64 para garantir carregamento instantâneo em qualquer rede externa ou dispositivo móvel.</p>
          </div>
        </div>
        <button 
          className="btn-add-product"
          onClick={() => setShowAddModal(true)}
        >
          <PlusCircle size={18} />
          <span>Cadastrar Novo Doce</span>
        </button>
      </div>

      {uploadStatus && (
        <div className="upload-status-alert">
          <CheckCircle size={18} />
          <span>{uploadStatus}</span>
        </div>
      )}

      {/* Modal / Formulário de Cadastro de Doce */}
      {showAddModal && (
        <div className="admin-modal-backdrop">
          <div className="admin-modal-content">
            <h3>Cadastrar Novo Doce no Catálogo</h3>
            <form onSubmit={handleAddProductSubmit} className="add-product-form">
              <div className="form-group">
                <label className="form-label">Nome do Doce</label>
                <input 
                  type="text" 
                  className="form-input"
                  placeholder="Ex: Copo da Felicidade Ninho com Nutella"
                  value={newProduct.name}
                  onChange={e => setNewProduct({...newProduct, name: e.target.value})}
                  required
                />
              </div>

              <div className="form-row" style={{ display: 'flex', gap: '15px' }}>
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Preço (R$)</label>
                  <input 
                    type="number" 
                    step="0.50"
                    className="form-input"
                    placeholder="18.50"
                    value={newProduct.price}
                    onChange={e => setNewProduct({...newProduct, price: e.target.value})}
                    required
                  />
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Estoque Inicial</label>
                  <input 
                    type="number" 
                    className="form-input"
                    value={newProduct.stock}
                    onChange={e => setNewProduct({...newProduct, stock: e.target.value})}
                    min="0"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Categoria</label>
                <select 
                  className="form-input"
                  value={newProduct.category}
                  onChange={e => setNewProduct({...newProduct, category: e.target.value})}
                >
                  <option value="Copos da felicidade">Copos da felicidade</option>
                  <option value="bolos">Bolos</option>
                  <option value="Brownies">Brownies</option>
                  <option value="Tortas">Tortas</option>
                  <option value="Novidades">Novidades</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Descrição</label>
                <textarea 
                  className="form-input"
                  rows="2"
                  placeholder="Ingredientes e detalhes artesanais do doce..."
                  value={newProduct.description}
                  onChange={e => setNewProduct({...newProduct, description: e.target.value})}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Upload da Foto do Doce</label>
                <div className="upload-box">
                  {newProduct.image ? (
                    <div className="preview-img-container">
                      <img src={newProduct.image} alt="Prévia" className="upload-preview-img" onError={handleImageError} />
                      <span className="upload-success-label">Foto carregada com sucesso!</span>
                    </div>
                  ) : (
                    <label className="upload-dropzone">
                      <Upload size={24} />
                      <span>Clique para escolher uma imagem do seu dispositivo</span>
                      <input 
                        type="file" 
                        accept="image/*"
                        onChange={(e) => handleImageFileUpload(e)}
                        style={{ display: 'none' }}
                      />
                    </label>
                  )}
                </div>
              </div>

              <div className="modal-actions" style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '20px' }}>
                <button 
                  type="button" 
                  className="btn-cancel"
                  onClick={() => setShowAddModal(false)}
                >
                  Cancelar
                </button>
                <button type="submit" className="login-submit-btn" style={{ width: 'auto', padding: '10px 24px' }}>
                  Salvar Doce
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Doce / Foto</th>
              <th>Categoria</th>
              <th style={{ width: '120px', textAlign: 'right' }}>Preço</th>
              <th style={{ width: '180px', textAlign: 'center' }}>Estoque Atual</th>
              <th style={{ width: '100px', textAlign: 'center' }}>Status</th>
              <th style={{ width: '120px', textAlign: 'center' }}>Ações</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => {
              const isOutOfStock = product.stock === 0;

              return (
                <tr key={product.id} className="admin-tr">
                  <td>
                    <div className="admin-product-cell">
                      <div className="admin-img-upload-wrapper" title="Clique para trocar a foto deste produto">
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="admin-product-img" 
                          onError={handleImageError}
                        />
                        <label className="change-img-overlay">
                          <Upload size={14} />
                          <input 
                            type="file" 
                            accept="image/*"
                            onChange={(e) => handleImageFileUpload(e, product.id)}
                            style={{ display: 'none' }}
                          />
                        </label>
                      </div>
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
                  <td style={{ textAlign: 'center' }}>
                    <button 
                      className="btn-delete-prod"
                      onClick={() => handleDeleteProduct(product.id, product.name)}
                      title="Remover produto"
                    >
                      <Trash2 size={16} />
                    </button>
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

