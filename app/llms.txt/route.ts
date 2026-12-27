import { counties } from '@/lib/counties'
import { getBusinessPosts, getEventPosts } from '@/lib/posts'
import { liveVenueTypes, venueHref } from '@/lib/venueTypes'

/**
 * A plain-text summary of the business for AI assistants, in the llms.txt
 * format. Built from the same data as the pages, so it never drifts.
 */
// Rendered per request, so a newly released page is listed the moment it is live.
export const dynamic = 'force-dynamic'

const base = 'https://californiaclaw.com'

export function GET() {
  const link = (title: string, path: string, note?: string) =>
    `- [${title}](${base}${path})${note ? `: ${note}` : ''}`

  const text = `# California Claw

> California Claw places claw machines in local businesses for free across the San Francisco Bay Area and San Diego. It owns, installs, stocks, and repairs the machine. The business provides floor space and a power outlet, and earns a share of what the machine takes in. It also rents claw machines for events.

Key facts:
- Cost to the business: nothing. The machine stays California Claw's property.
- The business provides: roughly a 3-by-3-foot spot and a standard outlet.
- California Claw provides: delivery, installation, every prize, scheduled restocking, and all repairs.
- Payment: customers pay per play by card, cash, or coin at the machine.
- Terms: the business's share is agreed before anything is installed.
- Areas served: the San Francisco Bay Area and San Diego County only.
- Best fit: places where people wait or stay a while, with families or teens among the regulars.
- Contact: (510) 506-4159, team@californiaclaw.com, open daily 9am to 9pm.
- Legal name: Coastal Vending Company, doing business as California Claw.

## Start here
${[
    link('Request a free machine', '/get-a-free-machine'),
    link('Is my business a good fit?', '/fit-check', 'seven questions, answered on the page'),
    link('Rent a claw machine for an event', '/rent-a-claw-machine'),
    link('Service areas', '/service-areas'),
  ].join('\n')}

## Free placement by type of business
${liveVenueTypes().map((v) => link(v.name, venueHref(v), v.note)).join('\n')}

## Guides for business owners
${getBusinessPosts().map((p) => link(p.title, `/blog/${p.slug}`, p.excerpt)).join('\n')}

## Guides for event rentals
${getEventPosts().map((p) => link(p.title, `/blog/${p.slug}`, p.excerpt)).join('\n')}

## Service areas
${counties.map((c) => link(c.name, `/${c.slug}`)).join('\n')}
`

  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
