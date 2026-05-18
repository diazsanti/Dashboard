// src/components/Sidebar.jsx
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ShoppingBag, ShoppingCart, Users } from 'lucide-react';
import '../styles/sidebar.css'; // O el sistema de estilos que uses

const Sidebar = () => {
  return (
    <aside className="sidebar" style={{ width: '250px', backgroundColor: '#1e293b', color: '#fff', padding: '20px' }}>
      <div className="brand" style={{ marginBottom: '30px', fontSize: '1.5rem', fontWeight: 'bold' }}>
        E-Commerce 
      </div>
      
      <nav style={{ display: 'flex', flexDirection: 'col', gap: '10px' }}>
        <NavLink to="/dashboard" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          <LayoutDashboard size={20} /> <span>Dashboard</span>
        </NavLink>
        
        <NavLink to="/productos" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>
          <ShoppingBag size={20} /> <span>Productos</span>
        </NavLink>

        <NavLink to="/pedidos" className="nav-link">
          <ShoppingCart size={20} /> <span>Pedidos</span>
        </NavLink>

        <NavLink to="/clientes" className="nav-link">
          <Users size={20} /> <span>Clientes</span>
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;