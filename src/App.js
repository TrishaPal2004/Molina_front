import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AppProvider } from './context/AppContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navigation from './components/Navigation';

// Auth Pages
import Login from './pages/Auth/Login';
import Unauthorized from './pages/Auth/Unauthorized';

// Dashboard & Search
import Dashboard from './pages/Dashboard/Dashboard';
import Search from './pages/Dashboard/Search';

// Employee Management
import EmployeeList from './pages/EmployeeManagement/EmployeeList';
import EmployeeForm from './pages/EmployeeManagement/EmployeeForm';

// Carrier Management
import CarrierList from './pages/CarrierManagement/CarrierList';
import CarrierForm from './pages/CarrierManagement/CarrierForm';

// Shipper Management
import ShipperList from './pages/ShipperManagement/ShipperList';
import ShipperForm from './pages/ShipperManagement/ShipperForm';

// Communication
import Communication from './pages/Communication/Communication';

// Reports
import Reports from './pages/Reports/Reports';

// Admin Panel
import AdminPanel from './pages/AdminPanel/AdminPanel';

import './App.css';

const Layout = ({ children }) => {
  return (
    <div className="app-layout">
      <Navigation />
      <main className="app-main">
        {children}
      </main>
    </div>
  );
};

const AppContent = () => {
  const { isAuthenticated, checkAuth } = useAuth();

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/unauthorized" element={<Unauthorized />} />

      {/* Protected Routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Layout>
              <Dashboard />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/search"
        element={
          <ProtectedRoute>
            <Layout>
              <Search />
            </Layout>
          </ProtectedRoute>
        }
      />

      {/* Employee Management - Admin Only */}
      <Route
        path="/employees"
        element={
          <ProtectedRoute allowedRoles={['Administrator']}>
            <Layout>
              <EmployeeList />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/employees/add"
        element={
          <ProtectedRoute allowedRoles={['Administrator']}>
            <Layout>
              <EmployeeForm />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/employees/:id"
        element={
          <ProtectedRoute allowedRoles={['Administrator']}>
            <Layout>
              <EmployeeForm />
            </Layout>
          </ProtectedRoute>
        }
      />

      {/* Carrier Management - Admin & Dispatcher */}
      <Route
        path="/carriers"
        element={
          <ProtectedRoute allowedRoles={['Administrator', 'Dispatcher']}>
            <Layout>
              <CarrierList />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/carriers/add"
        element={
          <ProtectedRoute allowedRoles={['Administrator', 'Dispatcher']}>
            <Layout>
              <CarrierForm />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/carriers/:id"
        element={
          <ProtectedRoute allowedRoles={['Administrator', 'Dispatcher']}>
            <Layout>
              <CarrierForm />
            </Layout>
          </ProtectedRoute>
        }
      />

      {/* Shipper Management - Admin & Dispatcher */}
      <Route
        path="/shippers"
        element={
          <ProtectedRoute allowedRoles={['Administrator', 'Dispatcher']}>
            <Layout>
              <ShipperList />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/shippers/add"
        element={
          <ProtectedRoute allowedRoles={['Administrator', 'Dispatcher']}>
            <Layout>
              <ShipperForm />
            </Layout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/shippers/:id"
        element={
          <ProtectedRoute allowedRoles={['Administrator', 'Dispatcher']}>
            <Layout>
              <ShipperForm />
            </Layout>
          </ProtectedRoute>
        }
      />

      {/* Communication - All authenticated users */}
      <Route
        path="/communication"
        element={
          <ProtectedRoute>
            <Layout>
              <Communication />
            </Layout>
          </ProtectedRoute>
        }
      />

      {/* Reports - Dispatcher & Admin */}
      <Route
        path="/reports"
        element={
          <ProtectedRoute allowedRoles={['Administrator', 'Dispatcher']}>
            <Layout>
              <Reports />
            </Layout>
          </ProtectedRoute>
        }
      />

      {/* Admin Panel - Admin Only */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={['Administrator']}>
            <Layout>
              <AdminPanel />
            </Layout>
          </ProtectedRoute>
        }
      />

      {/* Default Routes */}
      <Route path="/" element={<Navigate to={isAuthenticated ? '/dashboard' : '/login'} replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppProvider>
          <AppContent />
        </AppProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
