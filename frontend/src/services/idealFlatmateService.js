import api from './api'

const STORAGE_KEY = 'sf-ideal-flatmate-preferences'

export const idealFlatmatePreferencesService = {
  async save(preferences) {
    if (import.meta.env.VITE_USE_MOCKS !== 'false') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences))
      return { data: preferences, mock: true }
    }

    const response = await api.put('/flatmate-preferences/ideal', preferences)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(response.data?.data || preferences))
    return response.data
  },

  get() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      return stored ? JSON.parse(stored) : null
    } catch {
      return null
    }
  },

  async update(preferences) {
    return this.save(preferences)
  },
}
