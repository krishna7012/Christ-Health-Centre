import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getHealthCentre, submitFeedback } from '../firebase/firestoreService';
import '../styles/FeedbackPage.css';

const FeedbackPage = () => {
  const { centreId } = useParams();
  const navigate = useNavigate();
  const [centreName, setCentreName] = useState('');
  const [formData, setFormData] = useState({
    studentName: '',
    studentId: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCentreName = async () => {
      try {
        const centre = await getHealthCentre(centreId);
        if (centre) {
          setCentreName(centre.name);
        }
      } catch (err) {
        console.error('Error fetching centre name:', err);
      }
    };

    fetchCentreName();
  }, [centreId]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (!formData.studentName.trim()) {
        throw new Error('Please enter your name');
      }
      if (!formData.studentId.trim()) {
        throw new Error('Please enter your student ID');
      }
      if (!formData.message.trim()) {
        throw new Error('Please enter your feedback');
      }

      await submitFeedback({
        centreId,
        centreName: centreName || `Block ${centreId}`,
        studentName: formData.studentName.trim(),
        studentId: formData.studentId.trim(),
        message: formData.message.trim(),
      });

      setSubmitted(true);
      setTimeout(() => {
        navigate(`/status/${centreId}`);
      }, 2000);
    } catch (err) {
      setError(err.message || 'Error submitting feedback');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="feedback-container">
      <div className="feedback-card">
        <button className="back-button" onClick={() => navigate(`/status/${centreId}`)}>
          ← Back
        </button>

        <h1>Submit Feedback</h1>
        <p className="subtitle">
          Help us improve the {centreName || `Block ${centreId}`} Health Centre
        </p>

        {submitted ? (
          <div className="success-message">
            <h2>✓ Thank you!</h2>
            <p>Your feedback has been submitted successfully.</p>
            <p>Redirecting...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="feedback-form">
            <div className="form-group">
              <label htmlFor="studentName">Your Name *</label>
              <input
                type="text"
                id="studentName"
                name="studentName"
                value={formData.studentName}
                onChange={handleInputChange}
                placeholder="Enter your full name"
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="studentId">Student ID *</label>
              <input
                type="text"
                id="studentId"
                name="studentId"
                value={formData.studentId}
                onChange={handleInputChange}
                placeholder="Enter your student ID"
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Feedback Message *</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder="Share your feedback or report an issue..."
                rows="6"
                disabled={loading}
              ></textarea>
            </div>

            {error && <div className="error-message">{error}</div>}

            <button
              type="submit"
              className="submit-button"
              disabled={loading}
            >
              {loading ? 'Submitting...' : 'Submit Feedback'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default FeedbackPage;
