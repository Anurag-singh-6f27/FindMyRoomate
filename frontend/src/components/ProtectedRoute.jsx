import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// <ProtectedRoute>…</ProtectedRoute>                    any signed-in user
// <ProtectedRoute roles={['poster','admin']}>…          only some roles (UI only; the API's requireRole() is the real check)
// <ProtectedRoute require="stage1">…                    only after the first profile questions are answered
// <ProtectedRoute require="groupA">…                    only after the required profile questions are answered (match feed)
// Listing posters/admins never see the questionnaire: onboarding.required is false for them.
export default function ProtectedRoute({ children, roles, require }) {
  const { isAuthenticated, loading, user } = useAuth()
  const location = useLocation()
  if (loading) return <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', color: '#64748b' }}>Loading…</div>
  if (!isAuthenticated) return <Navigate to="/login" replace state={{ from: location }} />
  if (roles && !roles.includes(user.role)) return <Navigate to="/dashboard" replace />

  const ob = user.onboarding
  if (require && ob?.required) {
    if (!ob.stage1.done) return <Navigate to="/onboarding" replace state={{ from: location }} />
    if (require === 'groupA' && !ob.groupA.done) return <Navigate to="/complete-profile" replace state={{ from: location }} />
  }
  return children
}

// For /login and /register: signed-in users go straight on (the guards above then send them to any missing questions)
export function PublicOnlyRoute({ children }) {
  const { isAuthenticated, loading } = useAuth()
  if (loading) return null
  return isAuthenticated ? <Navigate to="/dashboard" replace /> : children
}
