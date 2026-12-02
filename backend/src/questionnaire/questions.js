// ─────────────────────────────────────────────────────────────────────────────
// THE QUESTIONNAIRE, AS DATA.
// Change wording, options, order or required-ness here. No frontend change is needed:
// the React wizard renders whatever GET /api/questionnaire returns.
//
// stage:   'stage1'  required right after sign-up
//          'groupA'  required before the match feed
//          'groupB'  optional "deepen your profile"
// type:    single | multi | text | longtext | compound
// showIf:  { id, in: [...] }  show only when another answer matches
// used / weight are internal notes for the matching engine and are not sent to the client.
// IMPORTANT: never rename an option `value` or question `id` once users have answered.
// ─────────────────────────────────────────────────────────────────────────────

const o = (...pairs) => pairs.map(([value, label, hint]) => (hint ? { value, label, hint } : { value, label }))

// Localities for the pilot city. Add more cities as you expand.
export const AREAS_BY_CITY = {
  Nagpur: [
    'Dharampeth', 'Sitabuldi', 'Ramdaspeth', 'Manish Nagar', 'Pratap Nagar', 'Wardha Road',
    'Bajaj Nagar', 'Laxmi Nagar', 'Shankar Nagar', 'Gokulpeth', 'Ambazari', 'Civil Lines',
    'Sadar', 'Sakkardara', 'Narendra Nagar', 'Trimurti Nagar', 'Khamla', 'Somalwada',
    'Besa', 'Beltarodi', 'Hingna', 'MIHAN', 'Mahal', 'Itwari', 'Nandanvan', 'Medical Square',
    'Dhantoli', 'Katol Road', 'Kamptee Road', 'Koradi Road', 'Wadi',
  ],
}

const DEPOSITS = o(
  ['0', 'No deposit'], ['5000', 'Up to ₹5,000'], ['10000', 'Up to ₹10,000'],
  ['20000', 'Up to ₹20,000'], ['30000', 'Up to ₹30,000'], ['50000', 'Up to ₹50,000'], ['any', 'No limit'],
)

export const QUESTIONS = [
  // ───────────── STAGE 1: right after sign-up ─────────────
  { id: 'looking_for', num: 1, stage: 'stage1', required: true, type: 'single', used: 'flow',
    label: 'What are you looking for?',
    options: o(
      ['have_flat', 'I have a flat and need a flatmate', 'Share a place you already have or have found'],
      ['need_room', 'I need a room or flat', 'Find a place within your budget and area'],
      ['need_both', 'I need both', 'Find compatible people and rent a whole apartment together'],
    ) },
  { id: 'occupation', num: 2, stage: 'stage1', required: true, type: 'single', used: 'conditional',
    label: 'I am a…',
    options: o(['student', 'Student'], ['professional', 'Working professional'], ['other', 'Other']) },
  { id: 'gender', num: 3, stage: 'stage1', required: true, type: 'single', used: 'filter',
    label: 'Your gender',
    options: o(['male', 'Male'], ['female', 'Female'], ['nonbinary', 'Non-binary'], ['na', 'Prefer not to say']) },
  { id: 'flatmate_gender_pref', num: 4, stage: 'stage1', required: true, type: 'single', used: 'filter',
    label: 'Flatmate gender preference',
    options: o(['same', 'Same gender only'], ['any', 'Any']) },
  { id: 'budget', num: 5, stage: 'stage1', required: true, type: 'compound', used: 'filter', check: 'rangeOrdered',
    label: 'Monthly rent budget (your share)',
    help: 'The range you are comfortable paying each month.',
    parts: [
      { key: 'min', type: 'number', label: 'Minimum', prefix: '₹', min: 500, max: 200000, step: 500, placeholder: '5000' },
      { key: 'max', type: 'number', label: 'Maximum', prefix: '₹', min: 500, max: 200000, step: 500, placeholder: '12000' },
      { key: 'utilities', type: 'single', label: 'Does this include utilities?',
        options: o(['included', 'Utilities included'], ['excluded', 'Utilities not included']) },
    ] },
  { id: 'areas', num: 6, stage: 'stage1', required: true, type: 'multi', used: 'filter', optionsFrom: 'areas',
    label: 'Preferred areas in {city}',
    help: 'Pick every area you would consider.' },
  { id: 'room_type', num: 9, stage: 'stage1', required: true, type: 'single', used: 'filter',
    label: 'Room type',
    options: o(['private', 'Private room'], ['sharing', 'Sharing a room'], ['either', 'Either']) },
  { id: 'wake_time', num: 11, stage: 'stage1', required: true, type: 'single', used: 'score',
    label: 'Weekday wake-up time',
    options: o(['before6', 'Before 6 AM'], ['6to8', '6–8 AM'], ['8to10', '8–10 AM'], ['after10', 'After 10 AM'], ['irregular', 'Irregular shifts']) },
  { id: 'diet', num: 16, stage: 'stage1', required: true, type: 'single', used: 'tag',
    label: 'Your diet',
    options: o(['veg', 'Vegetarian'], ['egg', 'Eggetarian'], ['nonveg', 'Non-vegetarian'], ['vegan', 'Vegan']) },
  { id: 'pets', num: 20, stage: 'stage1', required: true, type: 'single', used: 'score',
    label: 'Pets',
    options: o(['have', 'I have one'], ['want', 'Want one'], ['allergic', 'Allergic'], ['fine', 'Fine with pets'], ['none', 'Prefer none']) },
  { id: 'max_deposit', num: 22, stage: 'stage1', required: true, type: 'single', used: 'filter',
    label: 'Maximum security deposit',
    help: 'The most you can pay upfront.',
    options: DEPOSITS },

  // ───────────── STAGE 2, GROUP A: required before the match feed ─────────────
  { id: 'college_location', num: 7, stage: 'groupA', required: true, type: 'compound', used: 'distance',
    showIf: { id: 'occupation', in: ['student'] },
    label: 'Where is your college or coaching?',
    help: 'We use this to rank flatmates and rooms by distance.',
    parts: [{ key: 'location', type: 'text', label: 'College or coaching location', maxLength: 100, suggestAreas: true, placeholder: 'e.g. VNIT, Sitabuldi' }] },
  { id: 'office_location', num: 7, stage: 'groupA', required: true, type: 'compound', used: 'distance',
    showIf: { id: 'occupation', in: ['professional'] },
    label: 'Where do you work?',
    help: 'We use this to rank flatmates and rooms by distance.',
    parts: [
      { key: 'location', type: 'text', label: 'Office location', maxLength: 100, suggestAreas: true, placeholder: 'e.g. MIHAN, Wardha Road' },
      { key: 'wfh_days', type: 'single', label: 'Work-from-home days per week',
        options: o(['0', '0 (office every day)'], ['1', '1'], ['2', '2'], ['3', '3'], ['4', '4'], ['5', '5 (fully remote)']) },
    ] },
  { id: 'move_in', num: 8, stage: 'groupA', required: true, type: 'compound', used: 'filter', check: 'dateOrdered',
    label: 'Move-in date',
    help: 'Give us a window. Flexible windows get more matches.',
    parts: [
      { key: 'earliest', type: 'date', label: 'Earliest' },
      { key: 'latest', type: 'date', label: 'Latest' },
    ] },
  { id: 'bedtime', num: 10, stage: 'groupA', required: true, type: 'single', used: 'score', weight: 'heavy',
    label: 'Weekday bedtime',
    options: o(['before10', 'Before 10 PM'], ['10to11', '10–11 PM'], ['11to12', '11 PM–12 AM'], ['12to1', '12–1 AM'], ['after1', 'After 1 AM']) },
  { id: 'noise_pref', num: 12, stage: 'groupA', required: true, type: 'single', used: 'score',
    label: 'When I’m in my room I prefer',
    options: o(['silence', 'Silence'], ['light', 'Light background noise'], ['any', 'Music or calls don’t bother me']) },
  { id: 'tidiness', num: 13, stage: 'groupA', required: true, type: 'single', used: 'score', weight: 'heavy',
    label: 'How tidy do you keep shared spaces?',
    options: o(
      ['relaxed', 'Relaxed', 'Cleans weekly'], ['moderate', 'Moderate', 'Tidy most days'],
      ['very', 'Very tidy', 'Dishes done the same day'], ['strict', 'Strict', 'Daily cleaning'],
    ) },
  { id: 'friends_visit', num: 14, stage: 'groupA', required: true, type: 'single', used: 'score',
    label: 'Friends visiting',
    options: o(['rarely', 'Rarely'], ['monthly', 'Few times a month'], ['weekly', 'Weekly'], ['often', 'Very often']) },
  { id: 'overnight_guests', num: 15, stage: 'groupA', required: true, type: 'single', used: 'score',
    label: 'Overnight guests and parties at home',
    options: o(['no', 'Not okay'], ['notice', 'Occasionally, with notice'], ['fine', 'Fine']) },
  { id: 'nonveg_cooking', num: 17, stage: 'groupA', required: true, type: 'single', used: 'score',
    label: 'Cooking non-veg in the shared kitchen',
    options: o(['comfortable', 'Comfortable'], ['separate', 'Okay with separate utensils'], ['prefer_not', 'Prefer not']) },
  { id: 'smoking', num: 18, stage: 'groupA', required: true, type: 'compound', used: 'score',
    label: 'Smoking',
    parts: [
      { key: 'habit', type: 'single', label: 'Your habit', options: o(['never', 'Never'], ['occasionally', 'Occasionally'], ['regularly', 'Regularly']) },
      { key: 'accept', type: 'single', label: 'What you accept at home',
        options: o(['not_in_flat', 'Not in the flat'], ['balcony', 'Balcony only'], ['anywhere', 'Anywhere']) },
    ] },
  { id: 'drinking', num: 19, stage: 'groupA', required: true, type: 'compound', used: 'score',
    label: 'Drinking',
    parts: [
      { key: 'habit', type: 'single', label: 'Your habit', options: o(['never', 'Never'], ['occasionally', 'Occasionally'], ['regularly', 'Regularly']) },
      { key: 'accept', type: 'single', label: 'What you accept at home',
        options: o(['none', 'None at home'], ['outside', 'Outside only'], ['fine', 'Fine']) },
    ] },

  // ───────────── STAGE 2, GROUP B: optional "deepen your profile" ─────────────
  { id: 'stay_duration', num: 21, stage: 'groupB', required: false, type: 'single', used: 'score',
    label: 'How long do you plan to stay?',
    options: o(['u3', 'Under 3 months'], ['3to6', '3–6 months'], ['6to12', '6–12 months'], ['12plus', '12+ months']) },
  { id: 'chores', num: 23, stage: 'groupB', required: false, type: 'single', used: 'score',
    label: 'How should chores work?',
    options: o(['rotating', 'Rotating schedule'], ['own_mess', 'Everyone cleans their own mess'], ['maid_split', 'Hire a maid and split the cost'], ['flexible', 'Flexible']) },
  { id: 'cooking', num: 24, stage: 'groupB', required: false, type: 'compound', used: 'score',
    label: 'Cooking style',
    parts: [
      { key: 'style', type: 'single', label: 'How do you eat?',
        options: o(['daily', 'Cook daily'], ['sometimes', 'Sometimes'], ['outside', 'Mostly mess, tiffin or delivery']) },
      { key: 'shared_cook', type: 'single', label: 'Open to a shared cook?',
        options: o(['yes', 'Yes'], ['maybe', 'Maybe'], ['no', 'No']) },
    ] },
  { id: 'sharing', num: 25, stage: 'groupB', required: false, type: 'single', used: 'score',
    label: 'Sharing belongings and groceries',
    options: o(['separate', 'Everything separate'], ['basics', 'Share basics (milk, oil, salt)'], ['most', 'Share most things']) },
  { id: 'bill_payment', num: 26, stage: 'groupB', required: false, type: 'single', used: 'score',
    label: 'How do you pay shared bills?',
    options: o(['same_day', 'Same day'], ['few_days', 'Within a few days'], ['due_date', 'By the due date']) },
  { id: 'ac_usage', num: 27, stage: 'groupB', required: false, type: 'single', used: 'score',
    label: 'AC and room temperature',
    options: o(['most_nights', 'AC most nights'], ['hot_nights', 'Only on very hot nights'], ['rarely', 'Rarely use AC']) },
  { id: 'evenings', num: 28, stage: 'groupB', required: false, type: 'single', used: 'score',
    label: 'After a long day I prefer',
    options: o(['alone', 'Time alone'], ['chat', 'A short chat'], ['hangout', 'Hanging out']) },
  { id: 'disagreement', num: 29, stage: 'groupB', required: false, type: 'single', used: 'score',
    label: 'When there’s a disagreement',
    options: o(['talk_now', 'Talk straight away'], ['cool_off', 'Cool off, then talk'], ['message', 'Prefer a message'], ['avoid', 'Avoid it']) },
  { id: 'want_from_flatmate', num: 30, stage: 'groupB', required: false, type: 'single', used: 'score',
    label: 'What do you want from a flatmate?',
    options: o(['close_friend', 'A close friend'], ['friendly', 'Someone friendly'], ['coexist', 'Just coexist']) },
  { id: 'weekends', num: 31, stage: 'groupB', required: false, type: 'single', used: 'score',
    label: 'Weekends',
    options: o(['home', 'I go home'], ['mixed', 'Mixed'], ['city', 'I stay in the city']) },
  { id: 'languages', num: 32, stage: 'groupB', required: false, type: 'multi', used: 'score', weight: 'low',
    label: 'Languages you’re comfortable in',
    options: o(['hindi', 'Hindi'], ['marathi', 'Marathi'], ['english', 'English'], ['other', 'Other']) },
  { id: 'interests', num: 33, stage: 'groupB', required: false, type: 'multi', used: 'tags',
    label: 'Interests',
    help: 'Shown on your profile as tags.',
    options: o(
      ['fitness', 'Fitness'], ['gaming', 'Gaming'], ['music', 'Music'], ['cooking', 'Cooking'], ['movies', 'Movies'],
      ['travel', 'Travel'], ['reading', 'Reading'], ['cricket', 'Cricket'], ['art', 'Art'], ['tech', 'Tech'],
      ['photography', 'Photography'], ['yoga', 'Yoga'], ['outdoors', 'Outdoors'], ['anime', 'Anime'],
    ) },
  { id: 'notes', num: 34, stage: 'groupB', required: false, type: 'longtext', used: 'info', maxLength: 500,
    label: 'Anything flatmates should know?',
    help: 'Night shifts, allergies, partner visits… Shown only after you connect.',
    placeholder: 'e.g. I work night shifts twice a week' },
  { id: 'profile', num: 35, stage: 'groupB', required: false, type: 'compound', used: 'profile',
    label: 'Short bio and photo',
    parts: [
      { key: 'photo', type: 'photo', label: 'Profile photo' },
      { key: 'bio', type: 'longtext', label: 'Short bio', maxLength: 300, optional: true, placeholder: 'A line or two about you' },
    ] },
]
