import Link from 'next/link'
import Image from 'next/image'
import logo from '@/public/california-claw-logo.jpg'
import { counties } from '@/lib/counties'
import { venueHref, venueTypes } from '@/lib/venueTypes'

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'Benefits', href: '/#benefits' },
  { label: 'Rent for events', href: '/rent-a-claw-machine' },
  { label: 'Service areas', href: '/service-areas' },
  { label: 'About us', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Report a machine problem', href: '/help' },
]

// The general guides, then the kinds of business we place in most. The hub
// page lists the rest.
const placementLinks = [
  { label: 'How Placement Works', href: '/blog/free-claw-machine-for-your-business-how-it-works' },
  { label: 'Placement vs. Buying', href: '/blog/free-claw-machine-vs-buying-vs-renting' },
  { label: 'Is My Business a Good Fit?', href: '/fit-check' },
  ...venueTypes.slice(0, 7).map((v) => ({ label: v.name, href: venueHref(v) })),
  { label: 'All business types', href: '/free-claw-machine' },
]

const legalLinks = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
]

export default function Footer() {
  return (
    <footer className="bg-brand-navy border-t-[6px] border-brand-gold">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-11 h-11 overflow-hidden bg-white">
                <Image
                  src={logo}
                  alt="California Claw logo"
                  width={88}
                  height={88}
                  className="w-full h-full object-contain scale-[1.35]"
                />
              </div>
              <span className="font-display text-white font-bold text-xl">
                California <span className="text-brand-gold">Claw</span>
              </span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-5">
              Premium claw machine services for universities, restaurants, and businesses.
              Zero cost, maximum fun.
            </p>
            <div className="space-y-2">
              <a
                href="mailto:team@californiaclaw.com"
                className="flex items-center gap-2 text-white/60 hover:text-brand-gold text-sm transition-colors"
              >
                team@californiaclaw.com
              </a>
              <a
                href="tel:+15105064159"
                className="flex items-center gap-2 text-white/60 hover:text-brand-gold text-sm transition-colors"
              >
                (510) 506-4159
              </a>
              <div className="flex items-center gap-2 text-white/60 text-sm">
                Open daily, 9am–9pm
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-white font-bold mb-4">Quick links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-brand-gold text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Placement guides, by business type */}
          <div>
            <h3 className="font-display text-white font-bold mb-4">Free placement</h3>
            <ul className="space-y-2">
              {placementLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/60 hover:text-brand-gold text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Areas */}
          <div>
            <h3 className="font-display text-white font-bold mb-4">Service areas</h3>
            <ul className="space-y-2">
              {counties.map((county) => (
                <li key={county.slug}>
                  <Link
                    href={`/${county.slug}`}
                    className="text-white/60 hover:text-brand-gold text-sm transition-colors"
                  >
                    {county.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h3 className="font-display text-white font-bold mb-4">Ready to get started?</h3>
            <p className="text-white/60 text-sm mb-5">
              Apply for a free claw machine at your location today. We&apos;ll handle everything.
            </p>
            <Link href="/get-a-free-machine" className="btn-gold text-sm px-6 py-3">
              Get a Free Machine →
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/60 text-sm">
            © {new Date().getFullYear()} Coastal Vending Company DBA California Claw. All rights reserved.
          </p>
          <div className="flex gap-6">
            {legalLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-white/60 hover:text-white/70 text-sm transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
