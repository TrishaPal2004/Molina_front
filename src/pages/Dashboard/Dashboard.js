import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import {
  FiUsers, FiTruck, FiShoppingCart, FiMessageSquare,
  FiBarChart2, FiArrowRight
} from 'react-icons/fi';
import '../../styles/Dashboard.css';

export const Dashboard = () => {
  const { user } = useAuth();
  const { employees, carriers, shippers, loads, messages } = useApp();

  const unreadMessages = messages.filter(m => !m.read).length;
  const activeLoads = loads.filter(l => l.status === 'In Transit').length;
  const totalRevenue = loads.reduce((sum, load) => sum + (load.revenue || 0), 0);
  const totalCommission = loads.reduce((sum, load) => sum + (load.commission || 0), 0);

  const quickStats = [
    {
      icon: FiUsers,
      title: 'Total Employees',
      value: employees.length,
      action: '/employees',
      actionLabel: 'View',
      color: '#e74c3c',
      visible: user?.role === 'Administrator'
    },
    {
      icon: FiTruck,
      title: 'Active Carriers',
      value: carriers.filter(c => c.status === 'Active').length,
      action: '/carriers',
      actionLabel: 'View',
      color: '#3498db',
      visible: ['Administrator', 'Dispatcher'].includes(user?.role)
    },
    {
      icon: FiShoppingCart,
      title: 'Total Shippers',
      value: shippers.length,
      action: '/shippers',
      actionLabel: 'View',
      color: '#2ecc71',
      visible: ['Administrator', 'Dispatcher'].includes(user?.role)
    },
    {
      icon: FiMessageSquare,
      title: 'Messages',
      value: unreadMessages,
      action: '/communication',
      actionLabel: 'Check',
      color: '#f39c12',
      visible: true
    },
    {
      icon: FiBarChart2,
      title: 'Active Loads',
      value: activeLoads,
      action: '/reports',
      actionLabel: 'View',
      color: '#9b59b6',
      visible: ['Administrator', 'Dispatcher'].includes(user?.role)
    }
  ];

  const performanceMetrics = [
    {
      label: 'Total Revenue',
      value: `$${totalRevenue.toLocaleString()}`,
      visible: ['Administrator', 'Dispatcher'].includes(user?.role)
    },
    {
      label: 'Total Commission',
      value: `$${totalCommission.toLocaleString()}`,
      visible: ['Administrator', 'Dispatcher'].includes(user?.role)
    },
    {
      label: 'Delivery Rate',
      value: '98.5%',
      visible: ['Administrator', 'Dispatcher'].includes(user?.role)
    }
  ];

  const recentLoads = loads.slice(0, 5);

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h1>Welcome back, {user?.fullName}!</h1>
        <p className="dashboard-subtitle">Here's your overview of operations</p>
      </div>

      {/* Quick Stats */}
      <section className="quick-stats">
        <div className="stats-grid">
          {quickStats.filter(stat => stat.visible).map((stat) => (
            <div key={stat.title} className="stat-card" style={{ borderTopColor: stat.color }}>
              <div className="stat-icon" style={{ color: stat.color }}>
                <stat.icon size={32} />
              </div>
              <div className="stat-content">
                <h3>{stat.title}</h3>
                <p className="stat-value">{stat.value}</p>
                <Link to={stat.action} className="stat-action">
                  {stat.actionLabel} <FiArrowRight size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Performance Metrics */}
      {performanceMetrics.some(m => m.visible) && (
        <section className="performance-section">
          <h2>Performance Metrics</h2>
          <div className="metrics-grid">
            {performanceMetrics.filter(m => m.visible).map((metric) => (
              <div key={metric.label} className="metric-card">
                <p className="metric-label">{metric.label}</p>
                <p className="metric-value">{metric.value}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Recent Loads */}
      {['Administrator', 'Dispatcher'].includes(user?.role) && (
        <section className="recent-loads">
          <div className="section-header">
            <h2>Recent Loads</h2>
            <Link to="/reports" className="view-all">View All</Link>
          </div>
          <div className="loads-table">
            <table>
              <thead>
                <tr>
                  <th>Shipper</th>
                  <th>Pickup Location</th>
                  <th>Delivery Location</th>
                  <th>Status</th>
                  <th>Revenue</th>
                </tr>
              </thead>
              <tbody>
                {recentLoads.length > 0 ? (
                  recentLoads.map(load => (
                    <tr key={load.id}>
                      <td>{load.shipperName}</td>
                      <td>{load.pickupLocation}</td>
                      <td>{load.deliveryLocation}</td>
                      <td>
                        <span className={`status-badge status-${load.status.toLowerCase().replace(' ', '-')}`}>
                          {load.status}
                        </span>
                      </td>
                      <td>${load.revenue?.toLocaleString()}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" style={{ textAlign: 'center', color: '#7f8c8d' }}>
                      No loads yet
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Quick Links */}
      <section className="quick-links">
        <h2>Quick Actions</h2>
        <div className="links-grid">
          {user?.role === 'Administrator' && (
            <>
              <Link to="/employees/add" className="quick-link-card">
                <FiUsers size={24} />
                <span>Add New Employee</span>
              </Link>
            </>
          )}
          {['Administrator', 'Dispatcher'].includes(user?.role) && (
            <>
              <Link to="/carriers/add" className="quick-link-card">
                <FiTruck size={24} />
                <span>Add New Carrier</span>
              </Link>
              <Link to="/shippers/add" className="quick-link-card">
                <FiShoppingCart size={24} />
                <span>Add New Shipper</span>
              </Link>
            </>
          )}
          <Link to="/communication" className="quick-link-card">
            <FiMessageSquare size={24} />
            <span>Send Message</span>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
