/**
 * Pages that are written but held back, and the day each one goes live: one a
 * day, at 8am Pacific. A path that is not listed here is live already.
 *
 * Nothing needs deploying on the day. Until its date, a page redirects to its
 * section page (middleware.ts) and stays out of the sitemap, llms.txt, and
 * every link on the site. To hold or reorder pages, edit the dates.
 *
 * No imports here: the tests load this file directly.
 */
export const releaseDates: Record<string, string> = {
  '/blog/where-to-put-a-claw-machine-in-your-business': '2026-12-27',
  '/free-claw-machine/grocery-stores': '2026-12-28',
  '/free-claw-machine/breweries': '2026-12-29',
  '/blog/how-to-improve-your-laundromat': '2026-12-30',
  '/free-claw-machine/ice-cream-shops': '2026-12-31',
  '/free-claw-machine/car-washes': '2027-01-01',
  '/blog/what-happens-after-you-request-a-free-claw-machine': '2027-01-02',
  '/free-claw-machine/buffets': '2027-01-03',
  '/free-claw-machine/barbershops': '2027-01-04',
  '/blog/how-to-get-more-repeat-customers-at-your-boba-shop': '2027-01-05',
  '/free-claw-machine/food-halls': '2027-01-06',
  '/free-claw-machine/kids-activity-studios': '2027-01-07',
  '/blog/passive-income-ideas-for-brick-and-mortar-businesses': '2027-01-08',
  '/free-claw-machine/coffee-shops': '2027-01-09',
  '/free-claw-machine/auto-repair-shops': '2027-01-10',
  '/blog/how-to-make-your-restaurant-more-family-friendly': '2027-01-11',
  '/free-claw-machine/hot-pot-and-korean-bbq': '2027-01-12',
  '/free-claw-machine/apartment-communities': '2027-01-13',
  '/blog/how-to-bring-more-customers-into-your-pizzeria': '2027-01-14',
  '/free-claw-machine/burger-joints': '2027-01-15',
  '/free-claw-machine/convenience-stores': '2027-01-16',
  '/blog/hotel-and-motel-amenities-for-families': '2027-01-17',
  '/free-claw-machine/sports-bars': '2027-01-18',
  '/free-claw-machine/game-and-hobby-shops': '2027-01-19',
  '/blog/how-to-bring-more-customers-into-your-taco-shop': '2027-01-20',
  '/free-claw-machine/noodle-shops': '2027-01-21',
  '/free-claw-machine/salons': '2027-01-22',
  '/free-claw-machine/donut-shops': '2027-01-23',
  '/free-claw-machine/chicken-shops': '2027-01-24',
  '/free-claw-machine/sandwich-shops': '2027-01-25',
}

/** 16:00 UTC is 8am Pacific in winter, 9am in summer. */
const releaseTime = (date: string) => Date.parse(`${date}T16:00:00Z`)

/** Whether an internal path is live. Ignores any #anchor or ?query. */
export function isReleased(path: string, now: number = Date.now()): boolean {
  const date = releaseDates[path.replace(/[?#].*$/, '').replace(/(.)\/$/, '$1')]
  return !date || now >= releaseTime(date)
}
