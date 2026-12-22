import { getVenueType, venueHref } from '@/lib/venueTypes'

/**
 * Maps a county page's venue card to the page written for that kind of
 * business, so "Laundromats" on the San Francisco page points somewhere
 * useful rather than sitting there as inert copy.
 *
 * Venue-type landing pages (/free-claw-machine/<slug>) win first. Cards with
 * no landing page of their own fall back to the closest placement guide.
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
  const page = venuePages.find((v) => v.match.test(title))
  const venue = page && getVenueType(page.slug)
  if (venue) return { href: venueHref(venue), label: `Free machines for ${venue.plural}` }

  const hit = venueGuides.find((v) => v.match.test(title))
  return hit && { href: hit.href, label: hit.label }
}
