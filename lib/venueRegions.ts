import type { VenueFaq } from '@/lib/venueTypes'
import { regionalCore } from '@/lib/venues/regional-core'
import { regionalBatchA } from '@/lib/venues/batch-a'
import { regionalBatchB } from '@/lib/venues/batch-b'
import { regionalBatchC } from '@/lib/venues/batch-c'

/**
 * Region pages under /free-claw-machine/<venue>/<region>: what placing a
 * machine in that kind of business looks like in each of the two regions we
 * serve. Only two regions, on purpose. A page per city would be the same
 * page with the name swapped.
 *
 * Copy rules: same as lib/venueTypes.ts (no revenue figures, no venue names,
 * no percentages), plus: only places and facts that are common knowledge
 * about the region, never a statistic.
 */

export type RegionSlug = 'san-francisco-bay-area' | 'san-diego'

export type RegionalNote = {
  /** Two or three sentences on this kind of business in this region. */
  intro: string
  /** Three to five parts of the region where this kind of business clusters. */
  areas: { name: string; note: string }[]
  /** One question an owner in this region would ask. */
  faq: VenueFaq
}

export type VenueRegional = Record<RegionSlug, RegionalNote>

export type Region = {
  slug: RegionSlug
  /** Heading form, e.g. "San Francisco Bay Area". */
  name: string
  /** In-sentence form, e.g. "the San Francisco Bay Area". */
  inSentence: string
  /** County slugs in this region (see lib/counties). */
  counties: string[]
}

export const regions: Region[] = [
  {
    slug: 'san-francisco-bay-area',
    name: 'San Francisco Bay Area',
    inSentence: 'the San Francisco Bay Area',
    counties: [
      'san-francisco-county',
      'san-mateo-county',
      'san-jose-county',
      'marin-county',
      'oakland-county',
      'contra-costa-county',
    ],
  },
  {
    slug: 'san-diego',
    name: 'San Diego',
    inSentence: 'San Diego',
    counties: ['san-diego-county'],
  },
]

const regionalNotes: Record<string, VenueRegional> = {
  ...regionalCore,
  ...regionalBatchA,
  ...regionalBatchB,
  ...regionalBatchC,
}

export function getRegion(slug: string): Region | undefined {
  return regions.find((r) => r.slug === slug)
}

export function getRegionalNote(venueSlug: string, region: RegionSlug): RegionalNote | undefined {
  return regionalNotes[venueSlug]?.[region]
}

/** Venue slugs that have notes written for both regions. */
export function hasRegionalNotes(venueSlug: string): boolean {
  const n = regionalNotes[venueSlug]
  return Boolean(n?.['san-francisco-bay-area'] && n?.['san-diego'])
}

export const venueRegionHref = (venueSlug: string, region: RegionSlug) =>
  `/free-claw-machine/${venueSlug}/${region}`
