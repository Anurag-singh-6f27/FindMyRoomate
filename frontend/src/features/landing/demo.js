import { calculateCompatibility } from '../../utils/compatibility'

// Example preferences shown on the landing page. The scores below are produced by the
// app's real calculateCompatibility(), so the demo matches what members see.
export const DEMO_PREFS = {
  budgetMax: 20000, city: 'Bangalore', food: 'Vegetarian', sleep: 'Early bird',
  cleanliness: 'Moderately organized', work: 'Hybrid', roomType: 'Shared',
}

export const scoreFor = candidate => calculateCompatibility(DEMO_PREFS, candidate)

export const money = n => `₹${n.toLocaleString('en-IN')}`
