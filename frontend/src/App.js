import React, { useState } from 'react';
import './App.css';


// Importa los componentes de las secciones
import Productos from './vistas/Productos';
import Proveedores from './vistas/Proveedores';
import Recepciones from './vistas/Recepciones';

function App() {
  const [currentPage, setCurrentPage] = useState('proveedores');
  const [isSidebarCollapsed, setSidebarCollapsed] = useState(false);

  const renderContent = () => {
    switch (currentPage) {
      case 'proveedores':
        return <Proveedores />;
      case 'productos':
        return <Productos />;
      case 'recepciones':
        return <Recepciones />;
      default:
        return <Proveedores />;
    }
  };

  const toggleSidebar = () => {
    setSidebarCollapsed(!isSidebarCollapsed);
  };

  return (
    <div className="app-container">
      <aside className={`sidebar ${isSidebarCollapsed ? 'collapsed' : ''}`}>
        <div className="sidebar-header">
          {!isSidebarCollapsed && <h2>Menú</h2>}
          <button onClick={toggleSidebar} className="toggle-btn">☰</button>
        </div>
        <ul className="nav-menu">
          <li 
            className={`nav-item ${currentPage === 'proveedores' ? 'active' : ''}`} 
            onClick={() => setCurrentPage('proveedores')}
          >
            <span className="icon">👤</span>
            <span className="label">Proveedores</span>
          </li>
          <li 
            className={`nav-item ${currentPage === 'productos' ? 'active' : ''}`} 
            onClick={() => setCurrentPage('productos')}
          >
            <span className="icon">💊</span>
            <span className="label">Productos</span>
          </li>
          <li 
            className={`nav-item ${currentPage === 'recepciones' ? 'active' : ''}`} 
            onClick={() => setCurrentPage('recepciones')}
          >
            <span className="icon">📦</span>
            <span className="label">Recepción</span>
          </li>
        </ul>
      </aside>
      <main className="main-content">
        <div className = "seccion-horizontal"> 
          <h1 >Panel de {currentPage.charAt(0).toUpperCase() + currentPage.slice(1)}</h1>
        </div>
        {renderContent()}
      </main>
    </div>
  );
}

export default App;


