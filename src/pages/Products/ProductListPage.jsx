// src/pages/Products/ProductListPage.jsx
import React from 'react';
import { mockProducts } from '../../utils/productsMock';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import '../../styles/products.css'; // Ahora creamos este archivo

const ProductListPage = () => {
  
  // Funciones "placeholder" para cuando agregues la lógica real
  const handleEdit = (id) => console.log(`Editar producto con ID: ${id}`);
  const handleDelete = (id) => console.log(`Eliminar producto con ID: ${id}`);

  return (
    <div className="products-page">
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <h2>Administración de Productos</h2>
        <button className="btn-add">
          <Plus size={18} /> Agregar Producto
        </button>
      </div>

      <div className="table-container">
        <table className="products-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Producto</th>
              <th>Categoría</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {mockProducts.map((product) => (
              <tr key={product.id}>
                <td>#{product.id}</td>
                <td className="product-name">{product.name}</td>
                <td>{product.category}</td>
                {/* Formateamos a pesos argentinos o tu moneda local */}
                <td>${product.price.toLocaleString('es-AR', { minimumFractionDigits: 2 })}</td>
                <td>
                  <span className={`stock-badge ${product.stock === 0 ? 'no-stock' : product.stock <= 5 ? 'low-stock' : ''}`}>
                    {product.stock} u.
                  </span>
                </td>
                <td>
                  <span className={`status-badge ${product.status === 'Activo' ? 'active' : 'inactive'}`}>
                    {product.status}
                  </span>
                </td>
                <td>
                  <div className="actions-cell">
                    <button onClick={() => handleEdit(product.id)} className="btn-action edit" title="Editar">
                      <Edit2 size={16} />
                    </button>
                    <button onClick={() => handleDelete(product.id)} className="btn-action delete" title="Eliminar">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductListPage;