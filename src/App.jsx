import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { auth } from './firebase/config';
import CentreSelection from './components/CentreSelection';
import StatusPage from './components/StatusPage';
import FeedbackPage from './components/FeedbackPage';
import AdminLogin from './components/AdminLogin';
import AdminDashboard from './components/AdminDashboard';
import './styles/App.css';

const ProtectedRoute = ({ children, isAuthenticated, loading }) => {
  if (loading) {
    return <div className="loading-container">Loading...</div>;
  }
  return isAuthenticated ? children : <Navigate to="/admin/login" />;
};

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  return (
    <Router>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<CentreSelection />} />
        <Route path="/status/:centreId" element={<StatusPage />} />
        <Route path="/feedback/:centreId" element={<FeedbackPage />} />
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Protected admin route */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute isAuthenticated={!!user} loading={loading}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
