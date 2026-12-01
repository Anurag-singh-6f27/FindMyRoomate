import api from './api'
import { endpoints } from './endpoints'

export const authService = {
  me: () => api.get(endpoints.auth.me).then(r => r.data.user),
  register: payload => api.post(endpoints.auth.register, payload).then(r => r.data.user),
  login: payload => api.post(endpoints.auth.login, payload).then(r => r.data.user),
  logout: () => api.post(endpoints.auth.logout).then(r => r.data),
  forgotPassword: email => api.post(endpoints.auth.forgot, { email }).then(r => r.data),
  resetPassword: (token, password) => api.post(endpoints.auth.reset, { token, password }).then(r => r.data),
  changePassword: (currentPassword, newPassword) => api.post(endpoints.auth.changePassword, { currentPassword, newPassword }).then(r => r.data),
}
