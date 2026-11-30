# Smart Flatmate API Integration Contract

This document proposes frontend/backend contracts. The endpoints do not exist unless separately confirmed by the backend team.

## Authentication

- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/forgot-password`
- `POST /auth/reset-password`

Never store passwords or refresh tokens in localStorage. Production authentication should use the backend's approved secure cookie or in-memory/token strategy.

## Profiles and preferences

- `GET/PUT /profiles/me`
- `GET/PUT /preferences/me`

Preference payload:

```json
{
  "goal": "search",
  "city": "Bangalore",
  "locality": "Indiranagar",
  "budgetMin": 12000,
  "budgetMax": 22000,
  "roomType": "Shared",
  "food": "No preference",
  "smoking": "No preference",
  "sleep": "Flexible",
  "cleanliness": "Moderately organized"
}
```

## Matching and requests

- `POST /flatmates/search`
- `POST /flatmates/compatibility`
- `GET /requests/received`
- `GET /requests/sent`
- `GET /requests/mutual`
- `POST /requests`
- `POST /requests/{id}/action`

Expected action payload:

```json
{ "action": "accept" }
```

Allowed actions: `accept`, `reject`, `cancel`.

## Ideal flatmate questionnaire

For users who already have a flat:

- `GET /flatmate-preferences/ideal`
- `PUT /flatmate-preferences/ideal`
- `GET /flatmates/ideal-recommendations`

Payload:

```json
{
  "ageMin": 21,
  "ageMax": 30,
  "occupation": "Working professional",
  "gender": "No preference",
  "food": "Vegetarian",
  "smoking": "Non-smoker",
  "drinking": "Occasionally",
  "sleep": "Night owl",
  "personality": "Balanced",
  "cleanliness": "Very organized",
  "socialLifestyle": "Balanced",
  "guests": "Occasional guests",
  "pets": "Flexible",
  "rentContribution": 18000,
  "roomType": "Shared",
  "moveInDate": "2026-12-15",
  "responsibilities": "Equal household responsibilities",
  "expectations": ["Responsible", "Respectful", "Clean and hygienic"],
  "additionalExpectations": "Comfortable with occasional quiet home gatherings",
  "importance": {
    "food": "Must have",
    "sleep": "Prefer",
    "cleanliness": "Must have"
  }
}
```

## Rooms and listings

- `POST /rooms/search`
- `GET /rooms/{id}`
- `POST /rooms`
- `GET/POST /rooms/saved`

Listing payload fields: title, address, city, locality, rent, deposit, roomType, furnishing, amenities, houseRules, availableDate, preferredFlatmateRequirements.

## Expenses and settlements

- `GET/POST /expenses`
- `PUT/DELETE /expenses/{id}`
- `GET /expenses/settlements`

Split payload:

```json
{ "method": "equal|custom|percentage", "participants": ["user-id"], "amounts": {} }
```

## Tasks

- `GET/POST /tasks`
- `PUT/DELETE /tasks/{id}`
- `POST /tasks/{id}/complete`

## Messaging and notifications

- `GET /messages/conversations`
- `GET /messages/{conversationId}`
- `POST /messages/{conversationId}`
- `GET /notifications`
- `POST /notifications/{id}/read`

Messaging is a local/demo experience until the backend provides a real-time transport.
