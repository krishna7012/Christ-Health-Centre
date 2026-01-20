import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase/config';
import { getHealthCentre, updateHealthCentre, getFeedbackByCentre } from '../firebase/firestoreService';
import '../styles/AdminDashboard.css';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [selectedCentre, setSelectedCentre] = useState('A');
  const [centreData, setCentreData] = useState(null);
  const [feedback, setFeedback] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    isOpen: true,
    reason: '',
    timings: '',
    phone: '',
    email: '',
  });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [error, setError] = useState('');

  const centres = ['A', 'B', 'C', 'D'];

  // Fetch centre data and feedback
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const centre = await getHealthCentre(selectedCentre);
        setCentreData(centre);
        setFormData({
          name: centre?.name || `Block ${selectedCentre} Health Centre`,
          isOpen: centre?.isOpen !== undefined ? centre.isOpen : true,
          reason: centre?.reason || '',
          timings: centre?.timings || '',
          phone: centre?.phone || '',
          email: centre?.email || '',
        });

        const feedbackList = await getFeedbackByCentre(selectedCentre);
        setFeedback(feedbackList);
      } catch (err) {
        setError('Error loading centre data');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [selectedCentre]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSuccessMessage('');

    try {
      await updateHealthCentre(selectedCentre, {
        name: formData.name,
        isOpen: formData.isOpen,
        reason: formData.reason,
        timings: formData.timings,
        phone: formData.phone,
        email: formData.email,
      });

      setSuccessMessage('✓ Centre updated successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setError('Error saving changes');
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate('/');
    } catch (err) {
      setError('Error logging out');
    }
  };

  return (
    <div className="admin-dashboard-container">
      <div className="dashboard-header">
        <h1>Admin Dashboard</h1>
        <button className="logout-button" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className="dashboard-content">
        {/* Sidebar with centre selection */}
        <aside className="dashboard-sidebar">
          <h3>Select Centre</h3>
          <div className="centre-list">
            {centres.map((centre) => (
              <button
                key={centre}
                className={`centre-item ${selectedCentre === centre ? 'active' : ''}`}
                onClick={() => setSelectedCentre(centre)}
              >
                Block {centre}
              </button>
            ))}
          </div>
        </aside>

        {/* Main content */}
        <main className="dashboard-main">
          {loading ? (
            <div className="loading">Loading centre data...</div>
          ) : (
            <>
              {/* Centre Settings Form */}
              <section className="settings-section">
                <h2>Centre Settings - Block {selectedCentre}</h2>

                {error && <div className="error-message">{error}</div>}
                {successMessage && (
                  <div className="success-message">{successMessage}</div>
                )}

                <form onSubmit={handleSave} className="settings-form">
                  <div className="form-group">
                    <label htmlFor="name">Centre Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      disabled={saving}
                    />
                  </div>

                  <div className="form-group checkbox-group">
                    <label htmlFor="isOpen">
                      <input
                        type="checkbox"
                        id="isOpen"
                        name="isOpen"
                        checked={formData.isOpen}
                        onChange={handleInputChange}
                        disabled={saving}
                      />
                      <span>Centre is Open</span>
                    </label>
                  </div>

                  <div className="form-group">
                    <label htmlFor="reason">Reason (if closed)</label>
                    <textarea
                      id="reason"
                      name="reason"
                      value={formData.reason}
                      onChange={handleInputChange}
                      placeholder="e.g., Staff meeting, Maintenance, etc."
                      disabled={saving}
                    ></textarea>
                  </div>

                  <div className="form-group">
                    <label htmlFor="timings">Operating Timings</label>
                    <input
                      type="text"
                      id="timings"
                      name="timings"
                      value={formData.timings}
                      onChange={handleInputChange}
                      placeholder="e.g., 9:00 AM - 5:00 PM"
                      disabled={saving}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="phone">Contact Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g., +91-9876543210"
                      disabled={saving}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Contact Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g., health-centre-a@college.edu"
                      disabled={saving}
                    />
                  </div>

                  <button
                    type="submit"
                    className="save-button"
                    disabled={saving}
                  >
                    {saving ? 'Saving...' : '💾 Save Changes'}
                  </button>
                </form>
              </section>

              {/* Feedback Section */}
              <section className="feedback-section">
                <h2>Student Feedback - Block {selectedCentre}</h2>
                {feedback.length === 0 ? (
                  <p className="no-feedback">No feedback yet</p>
                ) : (
                  <div className="feedback-list">
                    {feedback.map((item) => (
                      <div key={item.id} className="feedback-item">
                        <div className="feedback-header">
                          <strong>{item.studentName}</strong>
                          <span className="student-id">ID: {item.studentId}</span>
                        </div>
                        <p className="feedback-message">{item.message}</p>
                        <p className="feedback-date">
                          {new Date(item.createdAt.toDate()).toLocaleString()}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
