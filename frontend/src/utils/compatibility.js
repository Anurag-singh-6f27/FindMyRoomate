export function calculateCompatibility(preferences = {}, candidate = {}) {
  const dimensions = [
    { key: 'budget', label: 'Budget compatibility', weight: 0.18, score: budgetScore(preferences.budgetMax, candidate.budget) },
    { key: 'food', label: 'Food preference', weight: 0.16, score: choiceScore(preferences.food, candidate.food, 'No preference') },
    { key: 'sleep', label: 'Sleep schedule', weight: 0.14, score: choiceScore(preferences.sleep, candidate.sleep, 'Flexible') },
    { key: 'cleanliness', label: 'Cleanliness', weight: 0.16, score: choiceScore(preferences.cleanliness, candidate.cleanliness, 'Flexible') },
    { key: 'city', label: 'Location', weight: 0.16, score: preferences.city && candidate.city && preferences.city === candidate.city ? 100 : 55 },
    { key: 'work', label: 'Work routine', weight: 0.10, score: choiceScore(preferences.work, candidate.work, 'No preference') },
    { key: 'room', label: 'Accommodation', weight: 0.10, score: choiceScore(preferences.roomType, candidate.roomType, 'Flexible') },
  ]

  const total = dimensions.reduce((sum, item) => sum + item.score * item.weight, 0)
  return {
    score: Math.round(total),
    dimensions: dimensions.map(({ label, score }) => ({ label, score: Math.round(score) })),
  }
}

function budgetScore(maxBudget, candidateBudget) {
  if (!maxBudget || !candidateBudget) return 70
  if (candidateBudget <= maxBudget) return 100
  const difference = candidateBudget - maxBudget
  return Math.max(35, 100 - (difference / Math.max(maxBudget, 1)) * 100)
}

function choiceScore(preferred, candidate, neutral) {
  if (!preferred || preferred === neutral || !candidate) return 80
  if (preferred === candidate) return 100
  if (preferred === 'No preference' || candidate === neutral) return 80
  return 55
}
