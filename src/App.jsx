// src/App.jsx
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import DashboardPage from './pages/Dashboard/DashboardPage';
import ProductListPage from './pages/Products/ProductListPage';

function App() {
  return (
    <Router>
      <div className="app-container" style={{ display: 'flex', minHeight: '100vh' }}>
        {/* El Sidebar queda fijo en la izquierda */}
        <Sidebar />
        
        {/* El contenido de la derecha cambia según la URL */}
        <main className="main-content" style={{ flex: 1, padding: '20px', backgroundColor: '#f8f9fa' }}>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/productos" element={<ProductListPage />} />
            {/* Próximamente: /pedidos, /clientes */}
          </Routes>
        </main>
      </div>
    </Router>
  );
  console.log("¡App se está ejecutando!");
}

export default App;