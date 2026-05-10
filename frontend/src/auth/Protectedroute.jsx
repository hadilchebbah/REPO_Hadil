import { Navigate } from 'react-router-dom'

function ProtectedRoute({ role, element }) {
  const token = localStorage.getItem('token')
  const user  = JSON.parse(localStorage.getItem('user') || '{}')

  // Pas connecté → login
  if (!token) return <Navigate to="/login" replace />

  // Mauvais rôle → page d'accueil
  if (role && user.role !== role) return <Navigate to="/" replace />

  return element
}

export default ProtectedRoute