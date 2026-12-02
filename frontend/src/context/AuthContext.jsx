import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { authService } from '../services/authService'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true) // true until we know whether a valid session cookie exists

  useEffect(() => {
    authService.me().then(setUser).catch(() => setUser(null)).finally(() => setLoading(false))
    const onUnauthorized = () => setUser(null)
    window.addEventListener('auth:unauthorized', onUnauthorized)
    return () => window.removeEventListener('auth:unauthorized', onUnauthorized)
  }, [])

  const signIn = useCallback(async creds => { const u = await authService.login(creds); setUser(u); return u }, [])
  const signUp = useCallback(async data => { const u = await authService.register(data); setUser(u); return u }, [])
  const signOut = useCallback(async () => { try { await authService.logout() } finally { setUser(null) } }, [])

  // called after saving answers so route guards and the dashboard nudge see the new completion status
  const setOnboarding = useCallback(onboarding => setUser(u => (u ? { ...u, onboarding } : u)), [])

  const value = useMemo(() => ({ user, loading, isAuthenticated: !!user, signIn, signUp, signOut, setOnboarding }), [user, loading, signIn, signUp, signOut, setOnboarding])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
