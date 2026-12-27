import { liveVenueTypes, venueHref } from '@/lib/venueTypes'

/**
 * Maps a county page's venue card to the page written for that kind of
 * business, so "Laundromats" on the San Francisco page points somewhere
 * useful rather than sitting there as inert copy.
 *
 * Venue-type landing pages (/free-claw-machine/<slug>) win first. Cards with
 * no live landing page of their own fall back to the closest placement guide.
 * Venue types with neither (campuses, shopping centers, rec centers) stay
 * unlinked instead of all pointing at the same hub with the same anchor text.
 */
const venuePages: { match: RegExp; slug: string }[] = [
  { match: /laundr/i, slug: 'laundromats' },
  { match: /taquer|taco/i, slug: 'taco-shops' },
  { match: /boba|milk tea/i, slug: 'boba-shops' },
  { match: /pizz/i, slug: 'pizza-places' },
  { match: /diner/i, slug: 'diners' },
  { match: /hotel|motel|\binns?\b/i, slug: 'hotels' },
  { match: /ice cream|frozen yogurt|froyo|gelato/i, slug: 'ice-cream-shops' },
  { match: /donut|doughnut/i, slug: 'donut-shops' },
  { match: /burger/i, slug: 'burger-joints' },
  { match: /ramen|\bpho\b|noodle/i, slug: 'noodle-shops' },
  { match: /hot ?pot|korean/i, slug: 'hot-pot-and-korean-bbq' },
  { match: /brewer|taproom/i, slug: 'breweries' },
  { match: /sports bar/i, slug: 'sports-bars' },
  { match: /food hall|food court/i, slug: 'food-halls' },
  { match: /grocer|market/i, slug: 'grocery-stores' },
  { match: /auto|tire|mechanic/i, slug: 'auto-repair-shops' },
  { match: /car wash/i, slug: 'car-washes' },
  { match: /barber/i, slug: 'barbershops' },
  { match: /salon/i, slug: 'salons' },
  { match: /apartment|clubhouse/i, slug: 'apartment-communities' },
  { match: /caf(e|é)|coffee/i, slug: 'coffee-shops' },
  { match: /family|ice cream|frozen yogurt|froyo/i, slug: 'family-restaurants' },
]

const venueGuides: { match: RegExp; href: string; label: string }[] = [
  {
    match: /dessert|caf(e|é)|coffee/i,
    href: '/blog/free-claw-machine-for-your-boba-shop',
    label: 'How it works in a café',
  },
  {
    match: /restaurant|eater|food hall|brewer|taproom|barcade|bars?\b|pub\b/i,
    href: '/blog/free-claw-machine-for-your-restaurant',
    label: 'How it works in a restaurant',
  },
]

export type VenueGuide = { href: string; label: string }

export function getVenueGuide(title: string): VenueGuide | undefined {
  const live = liveVenueTypes()
  const page = venuePages.find((p) => p.match.test(title) && live.some((v) => v.slug === p.slug))
  const venue = page && live.find((v) => v.slug === page.slug)
  if (venue) return { href: venueHref(venue), label: `Free machines for ${venue.plural}` }

  const hit = venueGuides.find((v) => v.match.test(title))
  return hit && { href: hit.href, label: hit.label }
}
