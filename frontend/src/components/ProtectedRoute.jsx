import React from 'react';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from './LoadingSpinner';

const ProtectedRoute = ({ children, onOpenLogin }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner message="Verifying authentication..." />;
  }

  if (!isAuthenticated) {
    return (
      <div className="container section" style={{ textAlign: 'center', minHeight: '60vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <h2 style={{ fontSize: '1.8rem', color: 'var(--text-main)', marginBottom: '1rem' }}>Access Restricted</h2>
        <p style={{ color: 'var(--text-light)', marginBottom: '2rem' }}>You must be logged in as an Admin to access the management dashboard.</p>
        <button className="btn btn-primary" onClick={onOpenLogin}>
          Admin Login
        </button>
      </div>
    );
  }

  return children;
};

export default ProtectedRoute;
