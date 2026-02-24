import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { FiPlus, FiEdit2, FiTrash2, FiSearch } from 'react-icons/fi';
import '../../styles/Management.css';

export const CarrierList = () => {
  const { carriers, deleteCarrier } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredCarriers = useMemo(() => {
    return carriers.filter(carrier => {
      const matchesSearch = carrier.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        carrier.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        carrier.mcNumber.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'All' || carrier.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [carriers, searchTerm, statusFilter]);

  return (
    <div className="management-page">
      <div className="page-header">
        <h1>Carrier Management</h1>
        <Link to="/carriers/add" className="btn btn-primary">
          <FiPlus size={20} /> Add Carrier
        </Link>
      </div>

      <div className="filter-section">
        <div className="search-box">
          <FiSearch size={20} />
          <input
            type="text"
            placeholder="Search by company name, email, or MC number..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="filter-select">
          <option value="All">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Company Name</th>
              <th>MC Number</th>
              <th>Email</th>
              <th>Equipment Type</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredCarriers.length > 0 ? (
              filteredCarriers.map(carrier => (
                <tr key={carrier.id}>
                  <td><strong>{carrier.companyName}</strong></td>
                  <td>{carrier.mcNumber}</td>
                  <td>{carrier.email}</td>
                  <td>{carrier.equipmentType?.join(', ')}</td>
                  <td>
                    <span className={`status-badge status-${carrier.status.toLowerCase()}`}>
                      {carrier.status}
                    </span>
                  </td>
                  <td className="actions">
                    <Link to={`/carriers/${carrier.id}`} className="btn-icon" title="Edit">
                      <FiEdit2 size={18} />
                    </Link>
                    <button
                      onClick={() => deleteCarrier(carrier.id)}
                      className="btn-icon btn-icon-danger"
                      title="Delete"
                    >
                      <FiTrash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" style={{ textAlign: 'center', color: '#7f8c8d', padding: '2rem' }}>
                  No carriers found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="results-info">
        Showing {filteredCarriers.length} of {carriers.length} carriers
      </div>
    </div>
  );
};

export default CarrierList;
