import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import FitCheck from '@/components/FitCheck'
import FaqList from '@/components/FaqList'
import SectionHeading from '@/components/SectionHeading'
import { venueTypes } from '@/lib/venueTypes'

export const metadata: Metadata = {
  title: 'Is My Business a Good Fit for a Free Claw Machine? — California Claw',
  description:
    'Answer seven quick questions to see if your business suits a free claw machine. For local businesses in the San Francisco Bay Area and San Diego.',
  alternates: { canonical: '/fit-check' },
}

const factors = [
  {
    title: 'People wait or stay a while',
    body: 'An order being made, a wash cycle, a table that is not ready yet. A few spare minutes is what gets a machine played.',
  },
  {
    title: 'Kids, families or teens are regulars',
    body: 'Adults play too, but a place where families and teens already come in is the surest fit.',
  },
  {
    title: 'Steady foot traffic',
    body: 'The more people who walk past the machine on an ordinary day, the better it does.',
  },
  {
    title: 'A spot where it gets seen',
    body: 'About 3 feet by 3 feet, near a standard outlet, by the entrance or where people wait. A back corner rarely works.',
  },
  {
    title: 'A casual local place without its own arcade',
    body: 'If you already have a game area, one more machine adds little. We usually place where there is not one.',
  },
  {
    title: 'In our service area',
    body: 'We place and service machines in the San Francisco Bay Area and San Diego County.',
  },
]

const faqs = [
  {
    q: 'Does a good result mean I get a machine?',
    a: 'No. It is a first read based on seven answers. We talk with you and look at the space before anything is decided.',
  },
  {
    q: 'What if my result is not great?',
    a: 'Send a request anyway if you think we are missing something. The checker cannot see your room, and we will tell you plainly if it is not a fit.',
  },
  {
    q: 'What does a machine cost my business?',
    a: 'Nothing. We own the machine, deliver and install it, stock every prize, and handle repairs. You provide the floor space and a standard outlet, and your business earns a share of what the machine takes in.',
  },
  {
    q: 'What happens after I send a request?',
    a: 'A real person reads it and replies within 24 hours. Then we have a quick call about your space, foot traffic, and where a machine would go.',
  },
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

export default function FitCheckPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      <section className="bg-brand-navy text-white border-b-[6px] border-brand-gold">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 lg:pb-20 grid lg:grid-cols-[1fr_minmax(0,480px)] gap-10 lg:gap-16 items-start">
          <div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-[1.02] tracking-tight">
              Is your business a good fit for a{' '}
              <span className="text-brand-gold">free claw machine</span>?
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-white/75 leading-relaxed max-w-xl">
              Seven quick questions, and an honest answer at the end. We ask the same things before
              we place a machine anywhere.
            </p>
          </div>
          <div className="mr-[10px]">
            <FitCheck venueNames={venueTypes.map((v) => v.name)} />
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[minmax(0,380px)_1fr] gap-10 lg:gap-16 items-start">
          <SectionHeading
            title="What we look for."
            lede="No single one of these decides it. Two or three strong ones can make up for a weak one."
          />
          <dl className="border-t-4 border-brand-navy">
            {factors.map((f) => (
              <div key={f.title} className="py-6 border-b-2 border-brand-navy/15">
                <dt className="font-display text-xl font-bold text-brand-navy">{f.title}</dt>
                <dd className="mt-1.5 text-brand-navy/75 leading-relaxed max-w-xl">{f.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section-padding bg-brand-cream">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[minmax(0,380px)_1fr] gap-10 lg:gap-16 items-start">
          <SectionHeading title="About the checker." />
          <FaqList faqs={faqs} />
        </div>
      </section>

      <section className="bg-brand-gold">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-wrap items-center justify-between gap-5">
          <p className="font-display text-2xl sm:text-3xl font-extrabold text-brand-navy">
            Already know you want one?
          </p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
            <Link href="/get-a-free-machine" className="btn-navy px-6 py-3">
              Request a free machine
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/free-claw-machine"
              className="font-bold text-brand-navy underline decoration-2 underline-offset-4"
            >
              See it by type of business
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
