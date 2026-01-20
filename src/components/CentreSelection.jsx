import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/CentreSelection.css';

const CentreSelection = () => {
  const navigate = useNavigate();
  const centres = [
    { id: 'A', name: 'Block A Health Centre' },
    { id: 'B', name: 'Block B Health Centre' },
    { id: 'C', name: 'Block C Health Centre' },
    { id: 'D', name: 'Block D Health Centre' },
  ];

  const handleCentreClick = (centreId) => {
    navigate(`/status/${centreId}`);
  };

  return (
    <div className="centre-selection-container">
      <div className="centre-selection-card">
        <h1>Health Centre Status</h1>
        <p className="subtitle">Select your nearest health centre to check status</p>
        
        <div className="centres-grid">
          {centres.map((centre) => (
            <button
              key={centre.id}
              className="centre-button"
              onClick={() => handleCentreClick(centre.id)}
            >
              <div className="centre-icon">Block {centre.id}</div>
              <div className="centre-name">{centre.name}</div>
            </button>
          ))}
        </div>

        <div className="admin-link">
          <button 
            className="admin-button"
            onClick={() => navigate('/admin/login')}
          >
            Admin Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default CentreSelection;
