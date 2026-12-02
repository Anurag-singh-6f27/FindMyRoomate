export const endpoints = Object.freeze({
  questionnaire: { get: '/questionnaire', status: '/questionnaire/status', save: '/questionnaire/answers', photo: '/profile/photo' },
  auth: { login: '/auth/login', register: '/auth/register', logout: '/auth/logout', me: '/auth/me', forgot: '/auth/forgot-password', reset: '/auth/reset-password', changePassword: '/auth/change-password' },
  profiles: { me: '/profiles/me', update: '/profiles/me', preferences: '/preferences/me' },
  flatmates: { search: '/flatmates/search', compatibility: '/flatmates/compatibility' },
  idealFlatmatePreferences: { get: '/flatmate-preferences/ideal', put: '/flatmate-preferences/ideal', recommendations: '/flatmates/ideal-recommendations' },
  requests: { received: '/requests/received', sent: '/requests/sent', mutual: '/requests/mutual', send: '/requests', action: id => `/requests/${id}/action` },
  rooms: { search: '/rooms/search', detail: id => `/rooms/${id}`, create: '/rooms', saved: '/rooms/saved' },
  expenses: { list: '/expenses', create: '/expenses', item: id => `/expenses/${id}`, settlements: '/expenses/settlements' },
  tasks: { list: '/tasks', create: '/tasks', item: id => `/tasks/${id}`, complete: id => `/tasks/${id}/complete` },
  messages: { conversations: '/messages/conversations', thread: id => `/messages/${id}` },
  notifications: { list: '/notifications', read: id => `/notifications/${id}/read` },
})
