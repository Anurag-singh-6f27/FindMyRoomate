import api from './api'
import { endpoints } from './endpoints'

export const questionnaireService = {
  get: () => api.get(endpoints.questionnaire.get).then(r => r.data),            // { questions, answers, status }
  status: () => api.get(endpoints.questionnaire.status).then(r => r.data.status),
  save: answers => api.put(endpoints.questionnaire.save, { answers }).then(r => r.data), // { answers, status }
  uploadPhoto: image => api.put(endpoints.questionnaire.photo, { image }).then(r => r.data),
  removePhoto: () => api.delete(endpoints.questionnaire.photo).then(r => r.data),
  photoUrl: version => `${api.defaults.baseURL}${endpoints.questionnaire.photo}?v=${version}`,
}
