import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  FiMenu, FiX, FiLogOut, FiHome, FiUsers, FiTruck, FiShoppingCart,
  FiMessageSquare, FiBarChart2, FiSettings, FiSearch
} from 'react-icons/fi';
import '../styles/Navigation.css';

export const Navigation = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActive = (path) => location.pathname.startsWith(path);

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: FiHome, roles: ['Administrator', 'Dispatcher', 'Supervisor'] },
    { path: '/employees', label: 'Employees', icon: FiUsers, roles: ['Administrator'] },
    { path: '/carriers', label: 'Carriers', icon: FiTruck, roles: ['Administrator', 'Dispatcher'] },
    { path: '/shippers', label: 'Shippers', icon: FiShoppingCart, roles: ['Administrator', 'Dispatcher'] },
    { path: '/communication', label: 'Messages', icon: FiMessageSquare, roles: ['Administrator', 'Dispatcher', 'Supervisor'] },
    { path: '/reports', label: 'Reports', icon: FiBarChart2, roles: ['Administrator', 'Dispatcher'] },
    { path: '/admin', label: 'Admin Panel', icon: FiSettings, roles: ['Administrator'] },
  ];

  const filteredMenuItems = menuItems.filter(item => item.roles.includes(user?.role));

  return (
    <div className="navigation-container">
      {/* Header */}
      <header className="navbar">
        <div className="navbar-left">
          <button 
            className="sidebar-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
          <h1 className="logo">Molina TMS</h1>
        </div>
        <div className="navbar-right">
          <Link to="/search" className="search-link">
            <FiSearch size={20} />
          </Link>
          <div className="user-info">
            <span className="user-name">{user?.fullName}</span>
            <span className="user-role">{user?.role}</span>
          </div>
          <button className="logout-btn" onClick={handleLogout}>
            <FiLogOut size={20} />
          </button>
        </div>
      </header>

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
        <nav className="nav-menu">
          {filteredMenuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`nav-item ${isActive(item.path) ? 'active' : ''}`}
              title={item.label}
            >
              <item.icon size={20} />
              <span className="nav-label">{item.label}</span>
            </Link>
          ))}
        </nav>
      </aside>
    </div>
  );
};

export default Navigation;
