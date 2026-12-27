import type { VenuePhotoName } from '@/lib/media'
import { isReleased } from '@/lib/releases'
import { venuesBatchA } from '@/lib/venues/batch-a'
import { venuesBatchB } from '@/lib/venues/batch-b'
import { venuesBatchC } from '@/lib/venues/batch-c'

/**
 * Venue-type landing pages under /free-claw-machine/<slug>: one service page
 * per kind of business we place machines in. These are the commercial pages;
 * the blog posts listed in `guides` are the longer reads they link to.
 *
 * Copy rules: no revenue figures, no venue names, no percentages. The venue
 * earns "a share", and the exact terms are settled before install.
 */

export type VenueFaq = { q: string; a: string }

export type VenueType = {
  slug: string
  /** List label, e.g. "Boba shops". */
  name: string
  /** In-sentence plural, e.g. "boba shops". */
  plural: string
  /** In-sentence singular, e.g. "boba shop". */
  singular: string
  metaTitle: string
  metaDescription: string
  /** Hero standfirst. */
  intro: string
  /** One line for list rows (hub page, footer-adjacent lists). */
  note: string
  whyTitle: string
  why: { title: string; body: string }[]
  /** What a good spot of this type looks like. */
  goodFit: string[]
  /** Where the machine goes in this kind of room. */
  placement: string
  /** Hero clip, by name (see lib/media `clips`). Always shown as a priority hero clip. */
  clip: string
  photos: [VenuePhotoName, VenuePhotoName]
  /** Blog slugs, most relevant first. */
  guides: string[]
  /** County slugs to list first; the rest follow. */
  counties: string[]
  faqs: VenueFaq[]
}

/** The first seven, written here. The rest live in lib/venues/. */
const coreVenueTypes: VenueType[] = [
  {
    slug: 'boba-shops',
    name: 'Boba shops',
    plural: 'boba shops',
    singular: 'boba shop',
    metaTitle: 'Free Claw Machine for Boba Shops — California Claw',
    metaDescription:
      'A free claw machine for your boba or milk tea shop in the San Francisco Bay Area or San Diego. We supply, stock, and service it, and your shop earns a share of every play.',
    intro:
      'Every drink is made to order, so there is always a small crowd by the pickup counter. A claw machine gives that crowd something to do while they wait. We supply it, stock every prize, keep it running, and your shop earns a share of what it takes in.',
    note: 'Something to do while drinks are made to order.',
    whyTitle: 'Why it works in a boba shop.',
    why: [
      {
        title: 'Everyone waits',
        body: 'Shaken, brewed, and topped to order means a few minutes by the counter for every customer. That is exactly when people look around for something to do.',
      },
      {
        title: 'The crowd plays',
        body: 'Students, teens after school, and groups of friends are the people most likely to try a claw machine, and the most likely to post the win.',
      },
      {
        title: 'Prizes that fit the shop',
        body: 'We stock plush that suits a boba crowd, food plush and cute animals included, so the machine looks like it belongs on your floor.',
      },
    ],
    goodFit: [
      'Drinks made to order',
      'Students and teens',
      'Groups who hang around',
      'A wait area by pickup',
      'Busy afternoons and weekends',
      'A standard wall outlet',
    ],
    placement:
      'The best spot is beside the pickup counter or by the door, where people waiting can see it without standing in the order line.',
    clip: 'purple-lounge',
    photos: ['windowCafeTall', 'pizzeriaPlush'],
    guides: [
      'free-claw-machine-for-your-boba-shop',
      'how-to-keep-customers-entertained-while-they-wait',
      'free-claw-machine-for-your-business-how-it-works',
    ],
    counties: ['san-francisco-county', 'san-jose-county', 'san-mateo-county', 'san-diego-county'],
    faqs: [
      {
        q: 'Will a claw machine fit in a small boba shop?',
        a: 'Usually, yes. We place compact cabinets that need a small corner and a standard outlet. We look at your floor before anything is installed and only suggest a spot that keeps the counter and the door clear.',
      },
      {
        q: 'What prizes go in the machine?',
        a: 'We buy and stock every prize ourselves, never anything from your shop. For boba shops that usually means food plush, animals, and characters a younger crowd recognizes, and we refresh the mix when we restock.',
      },
    ],
  },
  {
    slug: 'taco-shops',
    name: 'Taco shops',
    plural: 'taco shops',
    singular: 'taco shop',
    metaTitle: 'Free Claw Machine for Taco Shops & Taquerias — California Claw',
    metaDescription:
      'A free claw machine for your taco shop or taqueria in San Diego or the San Francisco Bay Area. We supply, stock, and service it, and your shop earns a share of every play.',
    intro:
      'Order at the counter, then wait for your number. That wait is when kids get restless and friends stand around. A claw machine fills it. We supply the machine, stock every prize, keep it running, and your shop earns a share of what it takes in.',
    note: 'A game for the wait between ordering and your number being called.',
    whyTitle: 'Why it works in a taco shop.',
    why: [
      {
        title: 'Order, then wait',
        body: 'Counter service means people stand around for a few minutes after paying. A machine by the counter turns that time into something to do.',
      },
      {
        title: 'Families and late crowds',
        body: 'Parents with kids at dinner, and groups of friends late in the evening, both like a quick game while the food comes up.',
      },
      {
        title: 'Seen from the counter',
        body: 'A lit cabinet by the register or the salsa bar gets noticed by every customer, without taking a table away.',
      },
    ],
    goodFit: [
      'Counter ordering',
      'Families with kids',
      'Evening and late-night crowds',
      'A spot near the register',
      'Casual, local feel',
      'A standard wall outlet',
    ],
    placement:
      'We put it where people wait for their order: by the register, the pickup counter, or the drinks station, never in the path to the counter.',
    clip: 'waterfall',
    photos: ['dinerCorner', 'plushDiner'],
    guides: [
      'free-claw-machine-for-your-restaurant',
      'how-to-keep-customers-entertained-while-they-wait',
      'free-claw-machine-for-your-business-how-it-works',
    ],
    counties: ['san-diego-county', 'oakland-county', 'san-francisco-county', 'san-jose-county'],
    faqs: [
      {
        q: 'Is a claw machine a good fit for a taqueria?',
        a: 'It fits best where people order at the counter and wait a few minutes, and where families or groups come in. If your shop is takeout only with no room to stand, we will tell you honestly that another spot may suit it better.',
      },
      {
        q: 'Will it get in the way of the line?',
        a: 'No. We look at your floor first and place the machine beside the waiting area, not in the path to the register or the door.',
      },
    ],
  },
  {
    slug: 'pizza-places',
    name: 'Pizza places',
    plural: 'pizza places',
    singular: 'pizza place',
    metaTitle: 'Free Claw Machine for Pizza Places & Pizzerias — California Claw',
    metaDescription:
      'A free claw machine for your pizzeria in the San Francisco Bay Area or San Diego. We supply, stock, and service it, and your restaurant earns a share of every play.',
    intro:
      'A good pie takes time in the oven, and kids do not wait quietly. A claw machine keeps them busy while the pizza bakes, for dine-in tables and takeout pickups alike. We supply it, stock every prize, keep it running, and your pizzeria earns a share of what it takes in.',
    note: 'Keeps kids busy while the pizza bakes.',
    whyTitle: 'Why it works in a pizza place.',
    why: [
      {
        title: 'Pizza takes time',
        body: 'Dine-in or takeout, customers wait while the pie bakes. A machine gives that wait a focus, especially for kids.',
      },
      {
        title: 'Families, teams, and parties',
        body: 'Pizza is the default for family dinners, team nights, and birthdays. Groups with kids are the claw machine’s best players.',
      },
      {
        title: 'Room for a corner',
        body: 'Most pizzerias have a corner by the door or the pickup counter where a compact cabinet fits without losing a table.',
      },
    ],
    goodFit: [
      'Dine-in and takeout',
      'Family dinners',
      'Team and birthday groups',
      'A corner by the door',
      'Casual, local feel',
      'A standard wall outlet',
    ],
    placement:
      'The pickup counter or the corner by the entrance works best: takeout customers see it while they wait, and kids at the tables can see it from their seats.',
    clip: 'green-pizzeria',
    photos: ['pizzeriaWide', 'pizzeriaCorner'],
    guides: [
      'free-claw-machine-for-your-restaurant',
      'how-to-keep-customers-entertained-while-they-wait',
      'free-claw-machine-for-your-business-how-it-works',
    ],
    counties: ['san-mateo-county', 'contra-costa-county', 'san-francisco-county', 'san-diego-county'],
    faqs: [
      {
        q: 'Why do pizza places suit claw machines?',
        a: 'Because the wait is built in and the crowd skews toward families. Kids waiting on a pizza are the people a claw machine is made for, and parents appreciate anything that keeps the table calm.',
      },
      {
        q: 'Does it work for a takeout-heavy pizzeria?',
        a: 'Yes, if there is a spot by the pickup counter. Customers waiting for a pickup order see the machine every time, and many bring kids along.',
      },
    ],
  },
  {
    slug: 'laundromats',
    name: 'Laundromats',
    plural: 'laundromats',
    singular: 'laundromat',
    metaTitle: 'Free Claw Machine for Laundromats — California Claw',
    metaDescription:
      'A free claw machine for your laundromat in the San Francisco Bay Area or San Diego. We supply, stock, and service it, and your store earns a share of every play.',
    intro:
      'A wash and dry is a long stretch of sitting around, and plenty of customers bring their kids. A claw machine gives them something to do between loads. We supply it, stock every prize, keep it running, and your laundromat earns a share of what it takes in.',
    note: 'Something to do between the wash and the dry.',
    whyTitle: 'Why it works in a laundromat.',
    why: [
      {
        title: 'Long, built-in waits',
        body: 'Customers stay for the whole cycle and then some. Few businesses have that much dwell time on every visit.',
      },
      {
        title: 'Kids come along',
        body: 'Parents doing the family laundry often have kids in tow. A claw machine keeps them busy and gives the family a reason to pick your store.',
      },
      {
        title: 'Easy to pay',
        body: 'Our machines take cards, cash, and coins, so nobody needs to hunt for quarters, and the machine runs on its own, separate from your washers and dryers.',
      },
    ],
    goodFit: [
      'Steady daily customers',
      'Families with kids',
      'Seating near the machines',
      'An attendant some or all hours',
      'Space by the entrance',
      'A standard wall outlet',
    ],
    placement:
      'Near the seating or the folding tables, where people spend their wait, and visible from the door so it draws people in.',
    clip: 'waterfall',
    photos: ['cityView', 'waterfallElephant'],
    guides: [
      'free-claw-machine-in-your-laundromat',
      'how-to-keep-customers-entertained-while-they-wait',
      'free-claw-machine-for-your-business-how-it-works',
    ],
    counties: ['san-francisco-county', 'oakland-county', 'san-diego-county', 'san-jose-county'],
    faqs: [
      {
        q: 'Does a claw machine work in an unattended laundromat?',
        a: 'It can. Machines in attended stores tend to get more play and less wear, so tell us your hours and staffing and we will give you a straight answer on fit.',
      },
      {
        q: 'Do customers need quarters?',
        a: 'No. Our machines take cards, cash, and coins, and they handle payment on their own, so nothing needs to tie into your laundry payment system.',
      },
    ],
  },
  {
    slug: 'diners',
    name: 'Diners',
    plural: 'diners',
    singular: 'diner',
    metaTitle: 'Free Claw Machine for Diners — California Claw',
    metaDescription:
      'A free claw machine for your diner in the San Francisco Bay Area or San Diego. We supply, stock, and service it, and your diner earns a share of every play.',
    intro:
      'A claw machine looks at home in a diner: bright, a little retro, and right by the booths. It keeps kids busy while food is on the way and gives a waiting party something to do. We supply it, stock every prize, keep it running, and your diner earns a share of what it takes in.',
    note: 'A natural fit by the booths and the waiting bench.',
    whyTitle: 'Why it works in a diner.',
    why: [
      {
        title: 'It suits the room',
        body: 'A lit claw machine fits the look of a diner better than almost anywhere else. It reads as part of the place, not an add-on.',
      },
      {
        title: 'Families and regulars',
        body: 'Weekend breakfasts, after-game dinners, and regulars with grandkids: diners draw the families who play.',
      },
      {
        title: 'Waits at the door',
        body: 'When the booths are full, a party waiting by the door has a few minutes to fill. The machine keeps them from wandering off.',
      },
    ],
    goodFit: [
      'Booths and counter seats',
      'Families and regulars',
      'Weekend waits at the door',
      'A spot by the entrance',
      'Casual, local feel',
      'A standard wall outlet',
    ],
    placement:
      'By the entrance or the waiting bench, where it is visible from the booths and clear of the servers’ path.',
    clip: 'diner',
    photos: ['dinerClose', 'dinerCorner'],
    guides: [
      'free-claw-machine-for-your-restaurant',
      'how-to-keep-customers-entertained-while-they-wait',
      'free-claw-machine-for-your-business-how-it-works',
    ],
    counties: ['san-mateo-county', 'contra-costa-county', 'san-diego-county', 'san-jose-county'],
    faqs: [
      {
        q: 'Where does the machine go in a diner?',
        a: 'Usually by the entrance or the waiting bench. That is where waiting parties stand and where kids at the booths can see it, and it keeps the machine out of the servers’ way.',
      },
      {
        q: 'Will it look out of place?',
        a: 'In most diners it looks like it has always been there. We place compact, cleanly lit cabinets and keep them stocked and tidy, so it adds to the room rather than cluttering it.',
      },
    ],
  },
  {
    slug: 'hotels',
    name: 'Hotels & motels',
    plural: 'hotels and motels',
    singular: 'hotel',
    metaTitle: 'Free Claw Machine for Hotels & Motels — California Claw',
    metaDescription:
      'A free claw machine for your hotel, motel, or inn lobby in San Diego or the San Francisco Bay Area. We supply, stock, and service it, and your property earns a share of every play.',
    intro:
      'Families check in with kids who have been in the car all day. A claw machine in the lobby gives them something fun the moment they arrive. We supply it, stock every prize, keep it running, and your property earns a share of what it takes in.',
    note: 'A lobby perk for families checking in.',
    whyTitle: 'Why it works in a hotel.',
    why: [
      {
        title: 'Families on the road',
        body: 'Casual, family-friendly hotels and motels see kids every day. A claw machine is the kind of small thing they remember about a stay.',
      },
      {
        title: 'Lobby downtime',
        body: 'Check-in lines, waiting for a room, the morning breakfast rush: guests spend more time in the lobby than you might think.',
      },
      {
        title: 'Nothing for staff to run',
        body: 'We restock and service the machine ourselves. If something needs attention, your front desk calls or texts us and we handle it.',
      },
    ],
    goodFit: [
      'Family travelers',
      'A lobby with seating',
      'A breakfast or pool area',
      'Casual, family-friendly feel',
      'Front desk staffed',
      'A standard wall outlet',
    ],
    placement:
      'In the lobby, within sight of the front desk, or by the breakfast room. Somewhere guests pass every day and staff can keep an eye on.',
    clip: 'purple-lounge',
    photos: ['cityView2', 'cityView'],
    guides: [
      'claw-machine-for-your-apartment-building-or-clubhouse',
      'how-to-keep-customers-entertained-while-they-wait',
      'free-claw-machine-for-your-business-how-it-works',
    ],
    counties: ['san-diego-county', 'san-francisco-county', 'san-mateo-county', 'marin-county'],
    faqs: [
      {
        q: 'What kind of hotels is this for?',
        a: 'Casual, family-friendly hotels, motels, and inns where guests often travel with kids. The lobby, the breakfast area, or a spot near the pool usually works.',
      },
      {
        q: 'Who looks after the machine?',
        a: 'We do. We restock it and fix it. Your staff do not need to open it or handle prizes. If a guest has a problem, the front desk calls or texts us and we take it from there.',
      },
    ],
  },
  {
    slug: 'family-restaurants',
    name: 'Family restaurants',
    plural: 'family restaurants',
    singular: 'family restaurant',
    metaTitle: 'Free Claw Machine for Family Restaurants & Dessert Shops — California Claw',
    metaDescription:
      'A free claw machine for your family restaurant, ice cream, or dessert shop in the San Francisco Bay Area or San Diego. We supply, stock, and service it, and you earn a share of every play.',
    intro:
      'If kids are a big part of your crowd, a claw machine is the easiest way to keep a table happy while the food comes. It works the same for ice cream and dessert spots where families linger. We supply it, stock every prize, keep it running, and your business earns a share of what it takes in.',
    note: 'For family restaurants, ice cream, and dessert spots.',
    whyTitle: 'Why it works where families eat.',
    why: [
      {
        title: 'Kids are the crowd',
        body: 'Where families come to eat, kids are the ones who notice a claw machine first, and the ones who ask to come back to the place with it.',
      },
      {
        title: 'A calmer wait',
        body: 'A few minutes at the machine keeps kids busy while the table waits for food, which parents and servers both appreciate.',
      },
      {
        title: 'A treat after the treat',
        body: 'At ice cream and dessert shops, families tend to linger. A quick game is a natural add-on to the visit.',
      },
    ],
    goodFit: [
      'Lots of families with kids',
      'Table or counter waits',
      'Ice cream and dessert stops',
      'A spot by the entrance',
      'Casual, local feel',
      'A standard wall outlet',
    ],
    placement:
      'By the entrance or the waiting area, visible from the tables so kids can see it, and clear of the path servers use.',
    clip: 'green-pizzeria',
    photos: ['windowCafe', 'plushDiner'],
    guides: [
      'free-claw-machine-for-your-restaurant',
      'free-claw-machine-for-your-salon-or-barbershop',
      'free-claw-machine-for-your-business-how-it-works',
    ],
    counties: ['san-mateo-county', 'contra-costa-county', 'san-diego-county', 'marin-county'],
    faqs: [
      {
        q: 'Is a claw machine a good idea with lots of young kids around?',
        a: 'Yes. The cabinet is fully enclosed, we service it ourselves, and parents decide whether their kids play. It gives children something to look at besides the table.',
      },
      {
        q: 'Do you place machines in ice cream and dessert shops?',
        a: 'Yes. Family-heavy ice cream, frozen yogurt, and dessert shops work the same way: kids come along, families linger, and the machine gives them one more reason to come back.',
      },
    ],
  },
]

/** Every kind of business, including pages still waiting for their release date. */
export const venueTypes: VenueType[] = [
  ...coreVenueTypes,
  ...venuesBatchA,
  ...venuesBatchB,
  ...venuesBatchC,
]

/** Questions every venue-type page answers, worded for that kind of business. */
export function sharedFaqs(v: VenueType): VenueFaq[] {
  return [
    {
      q: `What does a claw machine cost a ${v.singular}?`,
      a: `Nothing. We own the machine, deliver and install it, stock every prize, and handle every repair. Your ${v.singular} provides the floor space and a power outlet.`,
    },
    {
      q: `How does a ${v.singular} earn from it?`,
      a: `Customers pay per play, by card, cash, or coin, and your ${v.singular} earns a share of what the machine takes in. We go over the exact terms with you before anything is installed.`,
    },
    {
      q: 'How much space does it need?',
      a: 'Roughly a 3-by-3-foot spot near a standard outlet. We look at your space first and suggest a spot where it gets seen without blocking anyone.',
    },
    {
      q: 'Which areas do you serve?',
      a: 'We place and service machines across the San Francisco Bay Area and greater San Diego. If you are nearby but not sure you are in range, ask anyway.',
    },
  ]
}

export function getVenueType(slug: string): VenueType | undefined {
  return venueTypes.find((v) => v.slug === slug)
}

/**
 * A few other venue types to link from a venue page: the ones that follow it
 * in the list, wrapping round. Every page links on to different neighbours, so
 * all of them get links without each page carrying the whole list.
 */
export function nearbyVenueTypes(slug: string, limit: number): VenueType[] {
  const i = venueTypes.findIndex((v) => v.slug === slug)
  return [...venueTypes.slice(i + 1), ...venueTypes.slice(0, Math.max(i, 0))]
    .filter(isVenueLive)
    .slice(0, limit)
}

export const venueHref = (v: VenueType) => `/free-claw-machine/${v.slug}`

const isVenueLive = (v: VenueType) => isReleased(venueHref(v))

/** Kinds of business whose page is live. Use this for anything that links. */
export const liveVenueTypes = (): VenueType[] => venueTypes.filter(isVenueLive)
