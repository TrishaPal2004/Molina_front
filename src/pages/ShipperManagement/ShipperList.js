import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { FiPlus, FiEdit2, FiTrash2, FiSearch } from 'react-icons/fi';
import '../../styles/Management.css';

export const ShipperList = () => {
  const { shippers, deleteShipper } = useApp();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredShippers = useMemo(() => {
    return shippers.filter(shipper =>
      shipper.shipperName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shipper.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      shipper.primaryContact.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [shippers, searchTerm]);

  return (
    <div className="management-page">
      <div className="page-header">
        <h1>Shipper Management</h1>
        <Link to="/shippers/add" className="btn btn-primary">
          <FiPlus size={20} /> Add Shipper
        </Link>
      </div>

      <div className="filter-section">
        <div className="search-box">
          <FiSearch size={20} />
          <input
            type="text"
            placeholder="Search by shipper name, email, or contact..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Shipper Name</th>
              <th>Primary Contact</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Address</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredShippers.length > 0 ? (
              filteredShippers.map(shipper => (
                <tr key={shipper.id}>
                  <td><strong>{shipper.shipperName}</strong></td>
                  <td>{shipper.primaryContact}</td>
                  <td>{shipper.email}</td>
                  <td>{shipper.phone}</td>
                  <td>{shipper.address}</td>
                  <td className="actions">
                    <Link to={`/shippers/${shipper.id}`} className="btn-icon" title="Edit">
                      <FiEdit2 size={18} />
                    </Link>
                    <button
                      onClick={() => deleteShipper(shipper.id)}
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
                  No shippers found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="results-info">
        Showing {filteredShippers.length} of {shippers.length} shippers
      </div>
    </div>
  );
};

export default ShipperList;
