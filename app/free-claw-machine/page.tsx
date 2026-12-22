import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { venueHref, venueTypes } from '@/lib/venueTypes'
import { venuePhotos } from '@/lib/media'
import PageHero, { HeroLink } from '@/components/PageHero'
import SectionHeading from '@/components/SectionHeading'
import LinkRows from '@/components/LinkRows'
import RelatedGuides from '@/components/RelatedGuides'
import ContactSection from '@/components/ContactSection'

export const metadata: Metadata = {
  title: 'Free Claw Machines by Type of Business — California Claw',
  description:
    'Free claw machine placement for boba shops, taco shops, pizza places, laundromats, diners, hotels, and family restaurants across the San Francisco Bay Area and San Diego.',
  alternates: { canonical: '/free-claw-machine' },
}

const included = [
  'We supply and install the machine',
  'We stock every prize',
  'We handle every repair',
  'Your business earns a share',
]

export default function FreeClawMachineHub() {
  return (
    <>
      <PageHero
        title={
          <>
            Free claw machines for <span className="text-brand-gold">busy local spots</span>.
          </>
        }
        lede="We place claw machines in small, busy businesses where people wait and families come in. Pick your kind of business to see how it works there."
        photo={venuePhotos.pizzeriaWide}
        actions={
          <>
            <Link href="/get-a-free-machine" className="btn-gold px-8 py-4 text-lg">
              Request a free machine
              <ArrowRight className="w-5 h-5" />
            </Link>
            <HeroLink href="/service-areas">See service areas</HeroLink>
          </>
        }
      />

      <section className="section-padding bg-white">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[minmax(0,380px)_1fr] gap-10 lg:gap-16 items-start">
          <SectionHeading
            title="Pick your kind of business."
            lede="Each page covers why a machine works there, where it goes, and the questions owners ask."
          />
          <LinkRows
            rows={venueTypes.map((v) => ({ href: venueHref(v), title: v.name, note: v.note }))}
          />
        </div>
      </section>

      <section className="section-padding bg-brand-gold">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[minmax(0,380px)_1fr] gap-10 lg:gap-16 items-start">
          <SectionHeading title="The same deal everywhere." />
          <ul className="grid sm:grid-cols-2 gap-x-10 border-t-4 border-brand-navy">
            {included.map((item) => (
              <li
                key={item}
                className="flex items-baseline gap-3 py-4 border-b-2 border-brand-navy/15 font-display text-lg font-bold text-brand-navy"
              >
                <span className="w-2.5 h-2.5 bg-brand-navy flex-shrink-0 translate-y-[-2px]" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <RelatedGuides audience="business" heading="How free placement works." tone="sky" />

      <ContactSection />
    </>
  )
}
