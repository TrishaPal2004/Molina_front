import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { FiUsers, FiTruck, FiShoppingCart } from 'react-icons/fi';
import '../../styles/AdminPanel.css';

export const AdminPanel = () => {
  const { employees, carriers, shippers } = useApp();
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('users');

  const activeEmployees = employees.filter(e => e.status === 'Active');

  if (user?.role !== 'Administrator') {
    return (
      <div className="admin-restricted">
        <p>Access Denied. Only administrators can access this panel.</p>
      </div>
    );
  }

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <h1>Administrative Panel</h1>
        <p>System Management & Control</p>
      </div>

      <div className="admin-tabs">
        <button
          className={`tab-button ${activeTab === 'users' ? 'active' : ''}`}
          onClick={() => setActiveTab('users')}
        >
          <FiUsers size={20} /> Users & Permissions
        </button>
        <button
          className={`tab-button ${activeTab === 'database' ? 'active' : ''}`}
          onClick={() => setActiveTab('database')}
        >
          Database Management
        </button>
        <button
          className={`tab-button ${activeTab === 'activity' ? 'active' : ''}`}
          onClick={() => setActiveTab('activity')}
        >
          System Activity
        </button>
        <button
          className={`tab-button ${activeTab === 'settings' ? 'active' : ''}`}
          onClick={() => setActiveTab('settings')}
        >
          Settings
        </button>
      </div>

      <div className="admin-content">
        {/* Users & Permissions Tab */}
        {activeTab === 'users' && (
          <div className="tab-content">
            <h2>Users & Permissions Management</h2>
            <div className="users-grid">
              <div className="users-stat">
                <h3>{activeEmployees.length}</h3>
                <p>Active Users</p>
              </div>
              <div className="users-stat">
                <h3>{employees.filter(e => e.status === 'Inactive').length}</h3>
                <p>Inactive Users</p>
              </div>
              <div className="users-stat">
                <h3>{employees.filter(e => e.role === 'Administrator').length}</h3>
                <p>Administrators</p>
              </div>
              <div className="users-stat">
                <h3>{employees.filter(e => e.role === 'Dispatcher').length}</h3>
                <p>Dispatchers</p>
              </div>
            </div>

            <div className="users-table">
              <h3>All Users</h3>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Role</th>
                    <th>Email</th>
                    <th>Status</th>
                    <th>Permissions</th>
                  </tr>
                </thead>
                <tbody>
                  {employees.map(emp => (
                    <tr key={emp.id}>
                      <td>{emp.fullName}</td>
                      <td>{emp.role}</td>
                      <td>{emp.email}</td>
                      <td><span className={`status-badge status-${emp.status.toLowerCase()}`}>{emp.status}</span></td>
                      <td>
                        <div className="permissions">
                          {emp.role === 'Administrator' && <span className="permission-badge">Full Access</span>}
                          {emp.role === 'Dispatcher' && <span className="permission-badge">Dispatch Operations</span>}
                          {emp.role === 'Supervisor' && <span className="permission-badge">Supervision</span>}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Database Management Tab */}
        {activeTab === 'database' && (
          <div className="tab-content">
            <h2>Database Management</h2>
            <div className="db-stats">
              <div className="db-stat-card">
                <FiUsers size={32} />
                <h3>Employees</h3>
                <p className="count">{employees.length} records</p>
                <button className="btn btn-small">Manage</button>
              </div>
              <div className="db-stat-card">
                <FiTruck size={32} />
                <h3>Carriers</h3>
                <p className="count">{carriers.length} records</p>
                <button className="btn btn-small">Manage</button>
              </div>
              <div className="db-stat-card">
                <FiShoppingCart size={32} />
                <h3>Shippers</h3>
                <p className="count">{shippers.length} records</p>
                <button className="btn btn-small">Manage</button>
              </div>
            </div>

            <div className="db-actions">
              <h3>Database Actions</h3>
              <div className="action-buttons">
                <button className="btn btn-primary">Backup Database</button>
                <button className="btn btn-primary">Export Data</button>
                <button className="btn btn-secondary">Database Status</button>
              </div>
            </div>
          </div>
        )}

        {/* Activity Log Tab */}
        {activeTab === 'activity' && (
          <div className="tab-content">
            <h2>System Activity Log</h2>
            <div className="activity-log">
              <div className="activity-item">
                <div className="activity-time">Today, 10:30 AM</div>
                <div className="activity-desc">User <strong>John Doe</strong> logged in</div>
              </div>
              <div className="activity-item">
                <div className="activity-time">Today, 09:15 AM</div>
                <div className="activity-desc">New carrier <strong>Swift Transport</strong> added</div>
              </div>
              <div className="activity-item">
                <div className="activity-time">Yesterday, 05:45 PM</div>
                <div className="activity-desc">Database backup completed successfully</div>
              </div>
              <div className="activity-item">
                <div className="activity-time">Yesterday, 03:20 PM</div>
                <div className="activity-desc">User <strong>Jane Smith</strong> updated employee records</div>
              </div>
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="tab-content">
            <h2>System Settings</h2>
            <div className="settings-form">
              <div className="setting-group">
                <label>System Name</label>
                <input type="text" value="Molina Transportation Management System" readOnly />
              </div>
              <div className="setting-group">
                <label>Email Notifications</label>
                <select defaultValue="enabled">
                  <option value="enabled">Enabled</option>
                  <option value="disabled">Disabled</option>
                </select>
              </div>
              <div className="setting-group">
                <label>Auto-Backup Frequency</label>
                <select defaultValue="daily">
                  <option value="hourly">Hourly</option>
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                </select>
              </div>
              <div className="setting-group">
                <label>Session Timeout (minutes)</label>
                <input type="number" defaultValue="30" />
              </div>
              <button className="btn btn-primary">Save Settings</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
