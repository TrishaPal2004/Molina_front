import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/Auth.css';

export const Unauthorized = () => {
  return (
    <div className="unauthorized-container">
      <div className="unauthorized-box">
        <h1>403 - Access Denied</h1>
        <p>You do not have permission to access this page. Please contact your administrator if you believe this is an error.</p>
        <Link to="/dashboard" className="unauthorized-button">
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default Unauthorized;
