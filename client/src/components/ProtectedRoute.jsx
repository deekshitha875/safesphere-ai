import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children }) {
  const { user, initialized } = useAuth();

  // Wait for AuthContext to finish reading from localStorage
  if (!initialized) return null;

  if (!user) return <Navigate to="/login" replace />;
  // If somehow an admin hits a user route, send to admin panel
  if (user.role === 'admin') return <Navigate to="/admin" replace />;
  return children;
}
