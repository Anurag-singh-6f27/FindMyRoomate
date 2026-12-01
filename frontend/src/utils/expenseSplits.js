export function calculateSplits(amount, participantIds, method = 'equal', customAmounts = {}, percentages = {}) {
  if (!Number.isFinite(amount) || amount <= 0 || participantIds.length === 0) return {}

  if (method === 'custom') {
    return Object.fromEntries(participantIds.map(id => [id, Number(customAmounts[id] || 0)]))
  }

  if (method === 'percentage') {
    return Object.fromEntries(participantIds.map(id => [id, Math.round((amount * Number(percentages[id] || 0)) / 100 * 100) / 100]))
  }

  const equal = Math.round((amount / participantIds.length) * 100) / 100
  return Object.fromEntries(participantIds.map(id => [id, equal]))
}
