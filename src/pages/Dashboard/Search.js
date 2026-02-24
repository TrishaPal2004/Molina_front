import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { FiUsers, FiTruck, FiShoppingCart, FiArrowRight } from 'react-icons/fi';
import '../../styles/Search.css';

export const Search = () => {
  const { search } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState({ employees: [], carriers: [], shippers: [] });

  useMemo(() => {
    if (searchTerm.trim().length > 0) {
      setResults(search(searchTerm));
    } else {
      setResults({ employees: [], carriers: [], shippers: [] });
    }
  }, [searchTerm, search]);

  const totalResults = results.employees.length + results.carriers.length + results.shippers.length;

  return (
    <div className="search-page">
      <div className="search-container">
        <div className="search-box-large">
          <input
            type="text"
            placeholder="Search employees, carriers, shippers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            autoFocus
          />
        </div>

        {searchTerm.trim().length > 0 && (
          <div className="search-results">
            <p className="results-count">{totalResults} results found</p>

            {/* Employees Results */}
            {results.employees.length > 0 && (
              <div className="results-section">
                <h2>
                  <FiUsers size={20} /> Employees ({results.employees.length})
                </h2>
                <div className="results-list">
                  {results.employees.map(emp => (
                    <Link key={emp.id} to={`/employees/${emp.id}`} className="result-item">
                      <div className="result-content">
                        <h3>{emp.fullName}</h3>
                        <p>{emp.role} • {emp.email}</p>
                        <small>{emp.phone}</small>
                      </div>
                      <FiArrowRight size={20} />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Carriers Results */}
            {results.carriers.length > 0 && (
              <div className="results-section">
                <h2>
                  <FiTruck size={20} /> Carriers ({results.carriers.length})
                </h2>
                <div className="results-list">
                  {results.carriers.map(carrier => (
                    <Link key={carrier.id} to={`/carriers/${carrier.id}`} className="result-item">
                      <div className="result-content">
                        <h3>{carrier.companyName}</h3>
                        <p>{carrier.mcNumber} • {carrier.email}</p>
                        <small>{carrier.phone}</small>
                      </div>
                      <FiArrowRight size={20} />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Shippers Results */}
            {results.shippers.length > 0 && (
              <div className="results-section">
                <h2>
                  <FiShoppingCart size={20} /> Shippers ({results.shippers.length})
                </h2>
                <div className="results-list">
                  {results.shippers.map(shipper => (
                    <Link key={shipper.id} to={`/shippers/${shipper.id}`} className="result-item">
                      <div className="result-content">
                        <h3>{shipper.shipperName}</h3>
                        <p>{shipper.primaryContact} • {shipper.email}</p>
                        <small>{shipper.phone}</small>
                      </div>
                      <FiArrowRight size={20} />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {totalResults === 0 && (
              <div className="no-results">
                <p>No results found for "{searchTerm}"</p>
              </div>
            )}
          </div>
        )}

        {searchTerm.trim().length === 0 && (
          <div className="search-empty">
            <h2>Global Search</h2>
            <p>Search employees, carriers, and shippers by name, email, or ID</p>
            <div className="search-tips">
              <h3>Search Tips:</h3>
              <ul>
                <li>Use keywords to find records quickly</li>
                <li>Search is case-insensitive</li>
                <li>Results include employees, carriers, and shippers</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Search;
