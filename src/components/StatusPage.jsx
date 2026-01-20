import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { subscribeToHealthCentre } from '../firebase/firestoreService';
import '../styles/StatusPage.css';

const StatusPage = () => {
  const { centreId } = useParams();
  const navigate = useNavigate();
  const [centreData, setCentreData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    // Subscribe to real-time updates
    const unsubscribe = subscribeToHealthCentre(centreId, (data) => {
      if (data) {
        setCentreData(data);
        setLoading(false);
      } else {
        setError('Health centre not found');
        setLoading(false);
      }
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, [centreId]);

  if (loading) {
    return <div className="status-container">Loading...</div>;
  }

  if (error) {
    return <div className="status-container error">{error}</div>;
  }

  const isOpen = centreData?.isOpen;

  return (
    <div className="status-container">
      <div className="status-card">
        <button className="back-button" onClick={() => navigate('/')}>
          ← Back
        </button>

        <h1>{centreData?.name || `Block ${centreId}`}</h1>

        <div className={`status-badge ${isOpen ? 'open' : 'closed'}`}>
          {isOpen ? '🟢 OPEN' : '🔴 CLOSED'}
        </div>

        <div className="centre-details">
          {centreData?.timings && (
            <div className="detail-section">
              <h3>📅 Operating Hours</h3>
              <p>{centreData.timings}</p>
            </div>
          )}

          {centreData?.reason && (
            <div className="detail-section">
              <h3>ℹ️ Notice</h3>
              <p>{centreData.reason}</p>
            </div>
          )}

          <div className="detail-section contact-section">
            <h3>📞 Contact Information</h3>
            <div className="contact-info">
              {centreData?.phone ? (
                <div className="contact-item">
                  <span className="contact-label">Phone:</span>
                  <a href={`tel:${centreData.phone}`} className="contact-link phone-link">
                    📱 {centreData.phone}
                  </a>
                </div>
              ) : (
                <div className="contact-item">
                  <span className="contact-label">Phone:</span>
                  <span className="contact-unavailable">Not available</span>
                </div>
              )}
              {centreData?.email ? (
                <div className="contact-item">
                  <span className="contact-label">Email:</span>
                  <a 
                    href={`mailto:${centreData.email}?subject=Feedback for ${centreData.name || `Block ${centreId}`}&body=Dear Health Centre Team,%0A%0AI would like to share feedback about the ${centreData.name || `Block ${centreId}`}:%0A%0A[Please share your feedback here]%0A%0AThank you.`}
                    className="contact-link email-link"
                  >
                    ✉️ {centreData.email}
                  </a>
                </div>
              ) : (
                <div className="contact-item">
                  <span className="contact-label">Email:</span>
                  <span className="contact-unavailable">Not available</span>
                </div>
              )}
            </div>
          </div>

          {centreData?.lastUpdated && (
            <div className="detail-section">
              <p className="last-updated">
                Last updated: {new Date(centreData.lastUpdated.toDate()).toLocaleString()}
              </p>
            </div>
          )}
        </div>

        <div className="action-buttons">
          <button
            className="feedback-button"
            onClick={() => navigate(`/feedback/${centreId}`)}
          >
            📝 Submit Feedback
          </button>
        </div>
      </div>
    </div>
  );
};

export default StatusPage;
