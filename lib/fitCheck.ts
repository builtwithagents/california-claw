/**
 * The "Is my business a good fit?" checker: questions, scoring and the plain
 * wording of the result. Pure functions and data only, no React, so the
 * scoring can be unit tested and reused by the request form.
 *
 * The weights mirror how we pick venues. They are never shown to visitors:
 * the UI shows a verdict and reasons, not points or a score.
 *
 * Copy rules: no earnings, no percentages, no promise of a placement.
 * Always "San Francisco Bay Area" in full.
 */

/** sessionStorage key the request form on /get-a-free-machine reads. */
export const FIT_STORAGE_KEY = 'cc_fit'

/** Venue-type answer for a business that is not on our list. */
export const OTHER_VENUE_TYPE = 'Something else'

export const FIT_MAX_SCORE = 90

export type FitBand = 'strong' | 'good' | 'maybe' | 'unlikely' | 'outside'

export type FitQuestionId =
  | 'venueType'
  | 'dwell'
  | 'kids'
  | 'traffic'
  | 'spot'
  | 'games'
  | 'location'

type Side = 'favor' | 'consider'

type Option<V extends string> = {
  value: V
  label: string
  /** Weight toward the total. Never shown in the UI. */
  points: number
  /** Which result list this answer lands in, and the sentence it adds. */
  side: Side
  reason: string
}

const dwellOptions = [
  {
    value: 'under5',
    label: 'Under 5 minutes',
    points: 5,
    side: 'consider',
    reason: 'Customers are in and out in under 5 minutes, which leaves little time to stop and play.',
  },
  {
    value: '5to15',
    label: '5 to 15 minutes',
    points: 18,
    side: 'favor',
    reason: 'A wait of 5 to 15 minutes is enough time for people to notice a machine and try it.',
  },
  {
    value: '15to45',
    label: '15 to 45 minutes',
    points: 25,
    side: 'favor',
    reason: 'Customers stay 15 to 45 minutes, which is the length of visit we look for most.',
  },
  {
    value: 'over45',
    label: 'More than 45 minutes',
    points: 22,
    side: 'favor',
    reason: 'Customers stay more than 45 minutes, so they have time to walk over and play.',
  },
] as const satisfies readonly Option<string>[]

const kidsOptions = [
  {
    value: 'most',
    label: 'Most days',
    points: 20,
    side: 'favor',
    reason: 'Kids, families or teens come in most days, and they are the people most likely to play.',
  },
  {
    value: 'sometimes',
    label: 'Sometimes',
    points: 10,
    side: 'consider',
    reason:
      'Kids, families or teens only come in sometimes, so the machine would rely more on your adult customers.',
  },
  {
    value: 'rarely',
    label: 'Rarely',
    points: 0,
    side: 'consider',
    reason: 'Kids, families or teens rarely come in, and they are the people most likely to play.',
  },
] as const satisfies readonly Option<string>[]

const trafficOptions = [
  {
    value: 'under50',
    label: 'Fewer than 50',
    points: 3,
    side: 'consider',
    reason: 'Fewer than 50 customers a day means few people would walk past the machine.',
  },
  {
    value: '50to150',
    label: '50 to 150',
    points: 8,
    side: 'consider',
    reason:
      'Having 50 to 150 customers a day is on the lighter side. A long wait or a family crowd can make up for it.',
  },
  {
    value: '150to400',
    label: '150 to 400',
    points: 14,
    side: 'favor',
    reason: 'Having 150 to 400 customers a day is the steady foot traffic we look for.',
  },
  {
    value: 'over400',
    label: 'More than 400',
    points: 20,
    side: 'favor',
    reason: 'More than 400 customers a day means a lot of people would see the machine.',
  },
] as const satisfies readonly Option<string>[]

const spotOptions = [
  {
    value: 'entrance',
    label: 'By the entrance or where people wait',
    points: 15,
    side: 'favor',
    reason: 'You have a spot by the entrance or where people wait, which is where a machine gets seen.',
  },
  {
    value: 'inside',
    label: 'Somewhere inside the room',
    points: 8,
    side: 'consider',
    reason:
      'A spot inside the room can work. The closer it is to the door or the waiting area, the better.',
  },
  {
    value: 'back',
    label: 'Only in a back corner',
    points: 0,
    side: 'consider',
    reason:
      'A back corner is hard for customers to see. A machine needs to be somewhere people walk past.',
  },
  {
    value: 'unsure',
    label: 'Not sure yet',
    points: 6,
    side: 'consider',
    reason:
      'You are not sure about a spot yet. That is common, and finding one is part of looking at the space together.',
  },
] as const satisfies readonly Option<string>[]

const gamesOptions = [
  {
    value: 'none',
    label: 'No',
    points: 10,
    side: 'favor',
    reason:
      'You do not have arcade or prize games yet, so a claw machine would be something new for your customers.',
  },
  {
    value: 'some',
    label: 'One or two machines',
    points: 5,
    side: 'consider',
    reason: 'You already have a machine or two, so a claw machine would share attention with them.',
  },
  {
    value: 'area',
    label: 'Yes, a game area',
    points: 0,
    side: 'consider',
    reason: 'You already have a game area. We usually place machines where there is not one.',
  },
] as const satisfies readonly Option<string>[]

const OUTSIDE_REASON =
  'Right now we only place machines in the San Francisco Bay Area and San Diego County.'

const locationOptions = [
  {
    value: 'sfBayArea',
    label: 'San Francisco Bay Area',
    points: 0,
    side: 'favor',
    reason: 'You are in the San Francisco Bay Area, which we serve.',
  },
  {
    value: 'sanDiego',
    label: 'San Diego County',
    points: 0,
    side: 'favor',
    reason: 'You are in San Diego County, which we serve.',
  },
  {
    value: 'elsewhereCa',
    label: 'Elsewhere in California',
    points: 0,
    side: 'consider',
    reason: OUTSIDE_REASON,
  },
  {
    value: 'outsideCa',
    label: 'Outside California',
    points: 0,
    side: 'consider',
    reason: OUTSIDE_REASON,
  },
] as const satisfies readonly Option<string>[]

export type DwellAnswer = (typeof dwellOptions)[number]['value']
export type KidsAnswer = (typeof kidsOptions)[number]['value']
export type TrafficAnswer = (typeof trafficOptions)[number]['value']
export type SpotAnswer = (typeof spotOptions)[number]['value']
export type GamesAnswer = (typeof gamesOptions)[number]['value']
export type LocationAnswer = (typeof locationOptions)[number]['value']

export type FitAnswers = {
  /** A venue type name from lib/venueTypes, or OTHER_VENUE_TYPE. */
  venueType: string
  dwell: DwellAnswer
  kids: KidsAnswer
  traffic: TrafficAnswer
  spot: SpotAnswer
  games: GamesAnswer
  location: LocationAnswer
}

/** The single-choice questions, i.e. every question but the venue type. */
export type ChoiceQuestionId = Exclude<FitQuestionId, 'venueType'>

const choiceOptions = {
  dwell: dwellOptions,
  kids: kidsOptions,
  traffic: trafficOptions,
  spot: spotOptions,
  games: gamesOptions,
  location: locationOptions,
} as const satisfies Record<ChoiceQuestionId, readonly Option<string>[]>

/** The questions whose answers carry weight. Location and venue type do not. */
const scoredIds = ['dwell', 'kids', 'traffic', 'spot', 'games'] as const

export type FitQuestion =
  | { id: 'venueType'; kind: 'select'; prompt: string; hint?: string }
  | {
      id: ChoiceQuestionId
      kind: 'choice'
      prompt: string
      hint?: string
      options: readonly { value: string; label: string }[]
    }

/** The seven questions, in the order they are asked. */
export const fitQuestions: readonly FitQuestion[] = [
  {
    id: 'venueType',
    kind: 'select',
    prompt: 'What kind of business is it?',
    hint: 'Pick the closest match.',
  },
  {
    id: 'dwell',
    kind: 'choice',
    prompt: 'How long do customers usually wait or stay?',
    options: dwellOptions,
  },
  {
    id: 'kids',
    kind: 'choice',
    prompt: 'How often do kids, families or teens come in?',
    options: kidsOptions,
  },
  {
    id: 'traffic',
    kind: 'choice',
    prompt: 'About how many customers come through on a typical day?',
    options: trafficOptions,
  },
  {
    id: 'spot',
    kind: 'choice',
    prompt: 'Is there a spot about 3 feet by 3 feet, near an outlet, where customers would see it?',
    options: spotOptions,
  },
  {
    id: 'games',
    kind: 'choice',
    prompt: 'Do you already have arcade or prize games?',
    options: gamesOptions,
  },
  {
    id: 'location',
    kind: 'choice',
    prompt: 'Where is the business?',
    options: locationOptions,
  },
]

/** Options for the venue-type question: our venue types, then "Something else". */
export function venueTypeChoices(venueNames: readonly string[]): string[] {
  return [...venueNames.filter((n) => n !== OTHER_VENUE_TYPE), OTHER_VENUE_TYPE]
}

function optionFor(id: ChoiceQuestionId, value: string): Option<string> {
  const option = choiceOptions[id].find((o) => o.value === value)
  if (!option) throw new Error(`Unknown answer "${value}" for fit question "${id}"`)
  return option
}

/** True once every question has a valid answer. */
export function isComplete(answers: Partial<FitAnswers>): answers is FitAnswers {
  if (!answers.venueType) return false
  return (Object.keys(choiceOptions) as ChoiceQuestionId[]).every((id) =>
    choiceOptions[id].some((o) => o.value === answers[id]),
  )
}

/** Total weight of the answers, 0 to FIT_MAX_SCORE. */
export function scoreFit(answers: FitAnswers): number {
  return scoredIds.reduce((total, id) => total + optionFor(id, answers[id]).points, 0)
}

/** The band a score falls in, before the location and game-area overrides. */
export function bandForScore(score: number): Exclude<FitBand, 'outside'> {
  if (score >= 68) return 'strong'
  if (score >= 52) return 'good'
  if (score >= 36) return 'maybe'
  return 'unlikely'
}

/** We serve the San Francisco Bay Area and San Diego County only. */
export function isInServiceArea(location: LocationAnswer): boolean {
  return location === 'sfBayArea' || location === 'sanDiego'
}

/**
 * The verdict. Two overrides sit on top of the score: a business outside our
 * service area is `outside` whatever it scores, and a business that already
 * has a game area is capped at `maybe`.
 */
export function fitBand(answers: FitAnswers): FitBand {
  if (!isInServiceArea(answers.location)) return 'outside'
  const band = bandForScore(scoreFit(answers))
  if (answers.games === 'area' && (band === 'strong' || band === 'good')) return 'maybe'
  return band
}

/** One sentence per answer, sorted into what helps and what to think about. */
export function fitReasons(answers: FitAnswers): { favor: string[]; consider: string[] } {
  const lists: Record<Side, string[]> = { favor: [], consider: [] }

  for (const id of [...scoredIds, 'location'] as const) {
    const option = optionFor(id, answers[id])
    lists[option.side].push(option.reason)
  }

  if (answers.venueType === OTHER_VENUE_TYPE) {
    lists.consider.push(
      'Your kind of business is not on our usual list. That does not rule it out, so tell us what it is when you get in touch.',
    )
  } else {
    lists.favor.push(`${answers.venueType} are a kind of business we place machines in.`)
  }

  return lists
}

export type FitResult = {
  score: number
  band: FitBand
  favor: string[]
  consider: string[]
}

export function evaluateFit(answers: FitAnswers): FitResult {
  return { score: scoreFit(answers), band: fitBand(answers), ...fitReasons(answers) }
}

/** The chosen option label for every question, keyed by question id. */
export function answerLabels(answers: FitAnswers): Record<FitQuestionId, string> {
  return {
    venueType: answers.venueType,
    dwell: optionFor('dwell', answers.dwell).label,
    kids: optionFor('kids', answers.kids).label,
    traffic: optionFor('traffic', answers.traffic).label,
    spot: optionFor('spot', answers.spot).label,
    games: optionFor('games', answers.games).label,
    location: optionFor('location', answers.location).label,
  }
}

/**
 * What the checker leaves in sessionStorage under FIT_STORAGE_KEY when it
 * shows a result. The request form reads it, so keep the shape stable and
 * bump `v` if it ever has to change.
 */
export type StoredFit = {
  v: 1
  venueType: string
  score: number
  band: FitBand
  /** Question id to the label of the option chosen. */
  answers: Record<FitQuestionId, string>
}

export function toStoredFit(answers: FitAnswers): StoredFit {
  return {
    v: 1,
    venueType: answers.venueType,
    score: scoreFit(answers),
    band: fitBand(answers),
    answers: answerLabels(answers),
  }
}

/** Result wording per band. `action` is the label of the main button. */
export const fitVerdicts: Record<FitBand, { heading: string; body: string; action: string }> = {
  strong: {
    heading: 'Strong fit',
    body: 'Your answers match what we look for. This is a first read, not a decision. We look at the space with you before anything is decided.',
    action: 'Request a free machine',
  },
  good: {
    heading: 'Good fit',
    body: 'Most of what we look for is there. This is a first read, not a decision. We look at the space with you before anything is decided.',
    action: 'Request a free machine',
  },
  maybe: {
    heading: 'Worth a conversation',
    body: 'Some of what we look for is there and some is not, so it is worth talking through. We look at the space with you before anything is decided.',
    action: 'Request a free machine',
  },
  unlikely: {
    heading: 'Probably not the right spot yet',
    body: 'Going by your answers, a machine would probably not get much use in your space right now. Seven questions cannot see your room, though. If you think we are missing something, ask us anyway. We look at the space before anything is decided, and we will tell you plainly if it is not a fit.',
    action: 'Ask us anyway',
  },
  outside: {
    heading: 'Outside our area for now',
    body: 'Thanks for checking. Right now we only place and service machines in the San Francisco Bay Area and San Diego County, so we cannot place one with you today. You are still welcome to send a request, and we will tell you plainly whether we can reach you.',
    action: 'Send a request anyway',
  },
}
