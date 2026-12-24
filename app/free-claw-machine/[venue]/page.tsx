import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { counties } from '@/lib/counties'
import { getPostBySlug } from '@/lib/posts'
import { clips, venuePhotos } from '@/lib/media'
import { getVenueType, nearbyVenueTypes, sharedFaqs, venueHref, venueTypes } from '@/lib/venueTypes'
import { hasRegionalNotes, regions, venueRegionHref } from '@/lib/venueRegions'
import PageHero, { HeroLink } from '@/components/PageHero'
import SectionHeading from '@/components/SectionHeading'
import FaqList from '@/components/FaqList'
import TagList from '@/components/TagList'
import LinkRows from '@/components/LinkRows'
import ContactSection from '@/components/ContactSection'

type Props = {
  params: Promise<{ venue: string }>
}

const base = 'https://californiaclaw.com'

export const dynamicParams = false

export function generateStaticParams() {
  return venueTypes.map((v) => ({ venue: v.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { venue: slug } = await params
  const venue = getVenueType(slug)
  if (!venue) return {}

  return {
    title: venue.metaTitle,
    description: venue.metaDescription,
    alternates: { canonical: venueHref(venue) },
    openGraph: {
      title: `Free claw machines for ${venue.plural}`,
      description: venue.metaDescription,
      url: venueHref(venue),
    },
  }
}

export default async function VenueTypePage({ params }: Props) {
  const { venue: slug } = await params
  const venue = getVenueType(slug)
  if (!venue) notFound()

  const clip = clips.find((c) => c.name === venue.clip) ?? clips[0]
  const [whyPhoto, howPhoto] = venue.photos.map((name) => venuePhotos[name])
  const faqs = [...venue.faqs, ...sharedFaqs(venue)]

  const guides = venue.guides.flatMap((s) => {
    const post = getPostBySlug(s)
    return post ? [{ href: `/blog/${post.slug}`, title: post.title }] : []
  })

  // The venue's likeliest counties first, then the rest.
  const areaRows = [
    ...venue.counties.flatMap((s) => counties.filter((c) => c.slug === s)),
    ...counties.filter((c) => !venue.counties.includes(c.slug)),
  ].map((c) => ({ href: `/${c.slug}`, title: c.name, note: c.city }))

  const regionRows = hasRegionalNotes(venue.slug)
    ? regions.map((r) => ({
        href: venueRegionHref(venue.slug, r.slug),
        title: `${venue.name} in ${r.inSentence}`,
      }))
    : []

  const otherVenues = [
    ...nearbyVenueTypes(venue.slug, 6).map((v) => ({ href: venueHref(v), title: v.name, note: v.note })),
    { href: '/free-claw-machine', title: 'See every kind of business' },
  ]

  const steps = [
    {
      title: 'We supply the machine',
      description:
        'A compact cabinet, delivered and installed by us. It stays our machine, so there is nothing to buy or rent.',
    },
    {
      title: 'We stock every prize',
      description:
        'We buy the plush, fill the machine, and restock it on a schedule. Nothing comes out of your stock.',
    },
    {
      title: 'We keep it running',
      description:
        'If a claw sticks or the card reader acts up, call or text us and we fix it. A real person, not a ticket queue.',
    },
    {
      title: `Your ${venue.singular} earns a share`,
      description:
        'Customers pay per play, and you earn a share of what the machine takes in. We agree the terms with you before anything is installed.',
    },
  ]

  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Free claw machine placement for ${venue.plural}`,
    serviceType: 'Claw machine placement',
    description: venue.metaDescription,
    url: `${base}${venueHref(venue)}`,
    provider: {
      '@type': 'LocalBusiness',
      name: 'California Claw',
      url: base,
      telephone: '+15105064159',
    },
    areaServed: [
      { '@type': 'Place', name: 'San Francisco Bay Area' },
      { '@type': 'Place', name: 'San Diego' },
    ],
    audience: { '@type': 'BusinessAudience', name: venue.name },
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <PageHero
        back={{ href: '/free-claw-machine', label: 'All business types' }}
        title={
          <>
            Free claw machines for <span className="text-brand-gold">{venue.plural}</span>.
          </>
        }
        lede={venue.intro}
        clip={clip}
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

      {/* Why it works, beside one of our machines */}
      <section className="section-padding bg-white">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[1fr_340px] gap-12 lg:gap-20 items-center">
          <div>
            <SectionHeading title={venue.whyTitle} className="mb-10" />
            <dl className="space-y-8">
              {venue.why.map((w) => (
                <div key={w.title} className="border-t-4 border-brand-gold pt-4 max-w-xl">
                  <dt className="font-display text-2xl font-bold text-brand-navy mb-2">{w.title}</dt>
                  <dd className="text-lg text-brand-navy/75 leading-relaxed">{w.body}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="justify-self-center lg:justify-self-end w-full max-w-[340px] lg:mr-[10px]">
            <div className="photo-frame aspect-[3/4]">
              <Image
                src={whyPhoto.src}
                alt={whyPhoto.alt}
                fill
                sizes="340px"
                placeholder="blur"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="section-padding bg-brand-navy-dark text-white">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[340px_1fr] gap-12 lg:gap-20 items-center">
          <div className="hidden lg:block lg:mr-[10px]">
            <div className="photo-frame aspect-[3/4]">
              <Image
                src={howPhoto.src}
                alt={howPhoto.alt}
                fill
                sizes="340px"
                placeholder="blur"
                className="object-cover"
              />
            </div>
          </div>
          <div>
            <SectionHeading
              tone="dark"
              title={
                <>
                  How it <span className="text-brand-gold">works</span>.
                </>
              }
              lede="You provide the floor space and an outlet. We handle the rest."
              className="mb-10"
            />
            <ol className="relative border-l-4 border-brand-gold ml-2 space-y-9 max-w-xl">
              {steps.map((step) => (
                <li key={step.title} className="relative pl-8">
                  <span
                    className="absolute -left-[14px] top-1.5 w-6 h-6 rounded-full bg-brand-navy border-4 border-brand-gold"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-2xl font-bold mb-1.5">{step.title}</h3>
                  <p className="text-white/70 leading-relaxed">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* What a good spot looks like, on gold */}
      <section className="section-padding bg-brand-gold">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[minmax(0,380px)_1fr] gap-10 lg:gap-16 items-start">
          <SectionHeading
            title={`A good fit if your ${venue.singular} has:`}
            lede={<span className="text-brand-navy/80">{venue.placement}</span>}
          />
          <TagList items={venue.goodFit} tone="gold" columns="sm:columns-2" />
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-white">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[minmax(0,380px)_1fr] gap-10 lg:gap-16 items-start">
          <SectionHeading title="Questions owners ask." />
          <FaqList faqs={faqs} />
        </div>
      </section>

      {/* Longer reads for this kind of business */}
      {guides.length > 0 && (
        <section className="section-padding bg-brand-cream">
          <div className="max-w-6xl mx-auto grid lg:grid-cols-[minmax(0,380px)_1fr] gap-10 lg:gap-16 items-start">
            <SectionHeading title="Read more first." />
            <LinkRows rows={guides} />
          </div>
        </section>
      )}

      {/* Where we place, and the other kinds of business we place in */}
      <section className="section-padding bg-white">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-14 lg:gap-16 items-start">
          <div>
            <SectionHeading as="h2" title="Where we place machines." className="mb-8" />
            <LinkRows rows={[...regionRows, ...areaRows]} />
          </div>
          <div>
            <SectionHeading as="h2" title="Other businesses we serve." className="mb-8" />
            <LinkRows rows={otherVenues} />
          </div>
        </div>
      </section>

      <ContactSection venueType={venue.name} />
    </>
  )
}
