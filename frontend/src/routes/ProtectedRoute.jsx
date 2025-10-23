// src/routes/ProtectedRoute.jsx
import { useAuthStore } from '../store/useAuthStore';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ProtectedRoute({ children }) {
  const { token } = useAuthStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!token) navigate('/login');
  }, [token, navigate]);

  if (!token) return <div>Redirecting...</div>;

  return children;
}