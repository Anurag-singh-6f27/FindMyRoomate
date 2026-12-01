import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
  withCredentials: true, // sends the httpOnly session cookie set by the backend
})

api.interceptors.response.use(
  response => response,
  error => {
    // Session expired / invalid on a normal request: tell the app to drop its signed-in state.
    // (Login, register etc. return 401 for wrong credentials, which is not a session expiry.)
    const url = error.config?.url || ''
    if (error.response?.status === 401 && !url.startsWith('/auth/')) {
      window.dispatchEvent(new Event('auth:unauthorized'))
    }
    return Promise.reject(error)
  },
)

// Turns any axios error into a message that is safe to show the user
export function getErrorMessage(error, fallback = 'Something went wrong. Please try again.') {
  if (error.response?.data?.message) return error.response.data.message
  if (error.code === 'ERR_NETWORK' || error.code === 'ECONNABORTED') return 'Cannot reach the server. Please check your connection and try again.'
  return fallback
}

export default api
