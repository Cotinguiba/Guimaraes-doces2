import React from 'react';
import { Award, Star } from 'lucide-react';
import { handleImageError } from '../utils/imageFallback';

const BestSellers = () => {

  // Dados simulados dos doces mais vendidos da semana baseados nas categorias do brief
  const weeklyBestSellers = [
    {
      rank: 1,
      name: 'Copo da Felicidade Ninho & Nutella',
      category: 'Copos da felicidade',
      price: 18.00,
      sales: 124,
      image: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=500&auto=format&fit=crop&q=80'
    },
    {
      rank: 2,
      name: 'Bolo de Cenoura Vulcão',
      category: 'bolos',
      price: 25.00,
      sales: 98,
      image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=80'
    },
    {
      rank: 3,
      name: 'Cookie Recheado com Nutella',
      category: 'Novidades',
      price: 9.00,
      sales: 85,
      image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=500&auto=format&fit=crop&q=80'
    },
    {
      rank: 4,
      name: 'Torta de Limão Gourmet',
      category: 'Tortas',
      price: 12.50,
      sales: 64,
      image: 'https://images.unsplash.com/photo-1519869325930-281384150729?w=500&auto=format&fit=crop&q=80'
    },
    {
      rank: 5,
      name: 'Brownie com Doce de Leite',
      category: 'Brownies',
      price: 8.50,
      sales: 59,
      image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=80'
    }
  ];

  return (
    <div className="bestsellers-section container">
      <div className="bestsellers-header">
        <Award className="award-icon" size={32} />
        <div>
          <h2>Queridinhos da Semana</h2>
          <p>Os doces mais pedidos e amados pelos nossos clientes nos últimos 7 dias.</p>
        </div>
      </div>

      <div className="bestsellers-table-wrapper">
        <table className="bestsellers-table">
          <thead>
            <tr>
              <th style={{ width: '80px', textAlign: 'center' }}>Posição</th>
              <th>Produto</th>
              <th>Categoria</th>
              <th style={{ textAlign: 'right' }}>Preço Unitário</th>
              <th style={{ width: '150px', textAlign: 'center' }}>Pedidos Realizados</th>
            </tr>
          </thead>
          <tbody>
            {weeklyBestSellers.map((item) => (
              <tr key={item.rank} className="bestseller-tr">
                <td className="rank-td">
                  {item.rank <= 3 ? (
                    <span className={`rank-badge medal-${item.rank}`}>
                      {item.rank}
                    </span>
                  ) : (
                    <span className="rank-badge-simple">{item.rank}</span>
                  )}
                </td>
                <td className="product-td">
                  <div className="product-cell-content">
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className="product-cell-img" 
                      onError={handleImageError}
                    />

                    <div>
                      <span className="product-cell-name">{item.name}</span>
                      {item.rank === 1 && (
                        <span className="gold-star-tag">
                          <Star size={10} fill="currentColor" /> Favorito do Público
                        </span>
                      )}
                    </div>
                  </div>
                </td>
                <td className="category-td">
                  <span className="category-pill">{item.category}</span>
                </td>
                <td className="price-td">
                  R$ {item.price.toFixed(2)}
                </td>
                <td className="sales-td">
                  <strong>{item.sales}</strong> unidades
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BestSellers;
