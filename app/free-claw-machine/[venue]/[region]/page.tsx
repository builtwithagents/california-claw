import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { counties } from '@/lib/counties'
import { venuePhotos } from '@/lib/media'
import { getPostBySlug } from '@/lib/posts'
import { getVenueType, nearbyVenueTypes, venueHref, venueTypes } from '@/lib/venueTypes'
import {
  getRegion,
  getRegionalNote,
  hasRegionalNotes,
  regions,
  venueRegionHref,
} from '@/lib/venueRegions'
import PageHero, { HeroLink } from '@/components/PageHero'
import SectionHeading from '@/components/SectionHeading'
import FaqList from '@/components/FaqList'
import TagList from '@/components/TagList'
import LinkRows from '@/components/LinkRows'
import ContactSection from '@/components/ContactSection'

type Props = {
  params: Promise<{ venue: string; region: string }>
}

const base = 'https://californiaclaw.com'

export const dynamicParams = false

export function generateStaticParams() {
  return venueTypes
    .filter((v) => hasRegionalNotes(v.slug))
    .flatMap((v) => regions.map((r) => ({ venue: v.slug, region: r.slug })))
}

function load(venueSlug: string, regionSlug: string) {
  const venue = getVenueType(venueSlug)
  const region = getRegion(regionSlug)
  const note = region && getRegionalNote(venueSlug, region.slug)
  return venue && region && note ? { venue, region, note } : undefined
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { venue: v, region: r } = await params
  const data = load(v, r)
  if (!data) return {}
  const { venue, region } = data
  const url = venueRegionHref(venue.slug, region.slug)
  const description = `Free claw machines for ${venue.plural} in ${region.inSentence}. We own, stock, and repair the machine. Your ${venue.singular} provides the spot and earns a share.`

  return {
    title: `Free Claw Machines for ${venue.name} in ${region.name === 'San Diego' ? '' : 'the '}${region.name}`,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `Free claw machines for ${venue.plural} in ${region.inSentence}`,
      description,
      url,
    },
  }
}

export default async function VenueRegionPage({ params }: Props) {
  const { venue: v, region: r } = await params
  const data = load(v, r)
  if (!data) notFound()
  const { venue, region, note } = data

  const url = `${base}${venueRegionHref(venue.slug, region.slug)}`
  // The second photo leads here, so this page and its parent open differently.
  const photo = venuePhotos[venue.photos[1]]
  const faqs = [note.faq, ...venue.faqs]
  const countyRows = counties
    .filter((c) => region.counties.includes(c.slug))
    .map((c) => ({ href: `/${c.slug}`, title: c.name, note: c.city }))
  const guides = venue.guides.flatMap((s) => {
    const post = getPostBySlug(s)
    return post ? [{ href: `/blog/${post.slug}`, title: post.title }] : []
  })
  const otherRegion = regions.find((x) => x.slug !== region.slug)
  const others = nearbyVenueTypes(venue.slug, 5)
    .filter((x) => hasRegionalNotes(x.slug))
    .map((x) => ({
      href: venueRegionHref(x.slug, region.slug),
      title: `${x.name} in ${region.inSentence}`,
    }))

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: `Free claw machine placement for ${venue.plural} in ${region.inSentence}`,
      serviceType: 'Claw machine placement',
      url,
      provider: {
        '@type': 'LocalBusiness',
        name: 'California Claw',
        url: base,
        telephone: '+15105064159',
      },
      areaServed: { '@type': 'Place', name: region.name },
      audience: { '@type': 'BusinessAudience', name: venue.name },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Free claw machines', item: `${base}/free-claw-machine` },
        { '@type': 'ListItem', position: 2, name: venue.name, item: `${base}${venueHref(venue)}` },
        { '@type': 'ListItem', position: 3, name: region.name, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ]

  return (
    <>
      {schemas.map((s) => (
        <script
          key={s['@type']}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}

      <PageHero
        back={{ href: venueHref(venue), label: `Claw machines for ${venue.plural}` }}
        title={
          <>
            Free claw machines for {venue.plural} in{' '}
            <span className="text-brand-gold">{region.inSentence}</span>.
          </>
        }
        lede={note.intro}
        photo={photo}
        actions={
          <>
            <Link href="/get-a-free-machine" className="btn-gold px-8 py-4 text-lg">
              Request a free machine
              <ArrowRight className="w-5 h-5" />
            </Link>
            <HeroLink href="/fit-check">Check if you’re a good fit</HeroLink>
          </>
        }
      />

      {/* Where this kind of business clusters */}
      <section className="section-padding bg-white">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[minmax(0,380px)_1fr] gap-10 lg:gap-16 items-start">
          <SectionHeading
            title={`Where we look for ${venue.plural}.`}
            lede="Not on the list? Ask anyway. We cover the whole region."
          />
          <dl className="border-t-4 border-brand-navy">
            {note.areas.map((a) => (
              <div key={a.name} className="py-5 border-b-2 border-brand-navy/15 sm:grid sm:grid-cols-[220px_1fr] sm:gap-8">
                <dt className="font-display text-xl font-bold text-brand-navy">{a.name}</dt>
                <dd className="mt-1 sm:mt-0 text-brand-navy/75 leading-relaxed">{a.note}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section-padding bg-brand-gold">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[minmax(0,380px)_1fr] gap-10 lg:gap-16 items-start">
          <SectionHeading
            title={`A good fit if your ${venue.singular} has:`}
            lede={<span className="text-brand-navy/80">{venue.placement}</span>}
          />
          <TagList items={venue.goodFit} tone="gold" columns="sm:columns-2" />
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[minmax(0,380px)_1fr] gap-10 lg:gap-16 items-start">
          <SectionHeading title="Questions owners ask." />
          <FaqList faqs={faqs} />
        </div>
      </section>

      <section className="section-padding bg-brand-cream">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 lg:gap-16 items-start">
          <div>
            <SectionHeading title={`Our ${region.name} service area.`} className="mb-8" />
            <LinkRows
              rows={[
                ...countyRows,
                ...(otherRegion
                  ? [
                      {
                        href: venueRegionHref(venue.slug, otherRegion.slug),
                        title: `${venue.name} in ${otherRegion.inSentence}`,
                      },
                    ]
                  : []),
              ]}
            />
          </div>
          <div>
            <SectionHeading title="Read more first." className="mb-8" />
            <LinkRows rows={[...guides, ...others]} />
          </div>
        </div>
      </section>

      <ContactSection venueType={venue.name} />
    </>
  )
}
