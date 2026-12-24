import type { VenueType } from '@/lib/venueTypes'
import type { VenueRegional } from '@/lib/venueRegions'

/** More venue-type pages. Same copy rules as lib/venueTypes.ts. */
export const venuesBatchC: VenueType[] = [
  {
    slug: 'auto-repair-shops',
    name: 'Auto repair shops',
    plural: 'auto repair shops',
    singular: 'repair shop',
    metaTitle: 'Free Claw Machine for Auto Repair Shops — California Claw',
    metaDescription:
      'A free claw machine for your auto repair, tire, or oil change shop in the San Francisco Bay Area or San Diego. We supply, stock, and service it, and your shop earns a share of every play.',
    intro:
      'Nobody plans to spend an hour in a repair shop waiting room, least of all with a child. A claw machine makes that hour easier on the families sitting through it. We supply it, stock every prize, keep it running, and your shop earns a share of what it takes in.',
    note: 'For waiting rooms where families sit while the car is worked on.',
    whyTitle: 'Why it works in a repair shop.',
    why: [
      {
        title: 'The wait is real',
        body: 'Oil changes, tires, and brakes all keep people in the waiting room. They cannot leave with the car, so they look for something to do.',
      },
      {
        title: 'The family car brings the family',
        body: 'On Saturdays and after school, the kids come along. A game in the corner takes some pressure off the parent before you go over the bill.',
      },
      {
        title: 'Kids remember it',
        body: 'Most waiting rooms have a television and a coffee machine. A claw machine is the part a child will mention the next time the car needs work.',
      },
    ],
    goodFit: [
      'Customers who wait on site',
      'Families on Saturdays',
      'A waiting room apart from the bays',
      'Tire, oil change, or quick service',
      'A front counter with a view',
      'A standard wall outlet',
    ],
    placement:
      'In the customer waiting room only, in view of the seats and the front counter, clear of the path to the door, and never in or beside the service bays.',
    clip: 'diner',
    photos: ['cityView', 'dinerCorner'],
    guides: [
      'free-claw-machine-for-your-auto-shop-waiting-room',
      'how-to-keep-customers-entertained-while-they-wait',
      'free-claw-machine-for-your-business-how-it-works',
    ],
    counties: ['san-jose-county', 'oakland-county', 'san-diego-county', 'contra-costa-county'],
    faqs: [
      {
        q: 'Most of our customers drop off the car and leave. Is it still worth it?',
        a: 'Probably not. If nobody waits, the machine has no job to do, and we would rather say so than install it. It suits tire shops, oil change shops, and repair shops where people sit in the waiting room, especially with kids.',
      },
      {
        q: 'Will grease and dust from the shop be a problem?',
        a: 'Not if the machine is in the customer waiting room and away from the door to the bays. We clean it on service visits. In between, your staff can wipe the glass with whatever they use on the front windows.',
      },
    ],
  },
  {
    slug: 'car-washes',
    name: 'Car washes',
    plural: 'car washes',
    singular: 'car wash',
    metaTitle: 'Free Claw Machine for Car Washes — California Claw',
    metaDescription:
      'A free claw machine for your full-service or hand car wash in San Diego or the San Francisco Bay Area. We supply, stock, and service it, and your car wash earns a share of every play.',
    intro:
      'At a full-service wash, customers hand over the keys and wait for the car to come out clean. A claw machine in the lobby gives them, and the kids with them, something to do until it does. We supply it, stock every prize, keep it running, and your car wash earns a share of what it takes in.',
    note: 'For full-service washes with an indoor lobby or cashier area.',
    whyTitle: 'Why it works at a car wash.',
    why: [
      {
        title: 'Everyone is out of the car',
        body: 'At a full-service or hand wash, customers get out, pay, and wait for the finish. That is a few minutes on their feet with nothing to do.',
      },
      {
        title: 'Weekend errands with kids',
        body: 'The car wash is a Saturday errand, and kids often come along. Watching the cars go through is fun for a while. Then they want something else.',
      },
      {
        title: 'Regulars see it often',
        body: 'People who keep their car clean come back again and again. We change the prize mix when we restock, so there is something new to try for.',
      },
    ],
    goodFit: [
      'Full-service or hand wash',
      'An indoor lobby or cashier area',
      'Customers who wait for detailing',
      'Families on weekends',
      'A dry, level floor',
      'A standard wall outlet',
    ],
    placement:
      'Indoors, by the cashier or along the lobby wall, where people wait for their car. It needs to stay dry, away from the wash tunnel, and clear of the door to the pickup area.',
    clip: 'waterfall',
    photos: ['waterfallElephant', 'cityView2'],
    guides: [
      'how-to-keep-customers-entertained-while-they-wait',
      'where-to-put-a-claw-machine-in-your-business',
      'is-a-claw-machine-worth-it-for-a-small-business',
      'free-claw-machine-for-your-business-how-it-works',
    ],
    counties: ['san-diego-county', 'san-jose-county', 'contra-costa-county', 'san-mateo-county'],
    faqs: [
      {
        q: 'We run an express tunnel and drivers stay in the car. Does a machine fit?',
        a: 'Usually not. If nobody gets out and walks inside, nobody sees the machine. It fits a full-service wash, a hand wash, or a detail shop where customers wait in a lobby. If your site has both, tell us how many people come indoors.',
      },
      {
        q: 'Can the machine go outside under the awning?',
        a: 'No, we place it indoors. Water, sun, and an open lot are hard on the cabinet and the prizes. If the only waiting area is a bench outside, your site is probably not a fit, and we will tell you that.',
      },
    ],
  },
  {
    slug: 'barbershops',
    name: 'Barbershops',
    plural: 'barbershops',
    singular: 'barbershop',
    metaTitle: 'Free Claw Machine for Barbershops — California Claw',
    metaDescription:
      'A free claw machine for your walk-in or family barbershop in the San Francisco Bay Area or San Diego. We supply, stock, and service it, and your shop earns a share of every play.',
    intro:
      'In a walk-in barbershop, the wait depends on who got there first. A claw machine gives kids something to do until their turn and gives a parent one more reason to stay. We supply it, stock every prize, keep it running, and your shop earns a share of what it takes in.',
    note: 'For walk-in shops with kids’ cuts and a busy bench.',
    whyTitle: 'Why it works in a barbershop.',
    why: [
      {
        title: 'Walk-ins wait',
        body: 'Three people ahead and no set time is a hard sell for a parent with a child. Something to do makes it easier to sit down and stay.',
      },
      {
        title: 'Kids’ cuts go easier',
        body: 'A child who arrives in a good mood sits better in the chair. A turn at the machine afterward gives a parent something to promise.',
      },
      {
        title: 'It suits the room',
        body: 'A barbershop is already social, with clippers, music, and talk. A game in the corner fits that better than it would in a quiet room.',
      },
    ],
    goodFit: [
      'Walk-ins welcome',
      'Kids’ and family cuts',
      'A real waiting area',
      'Busy Saturdays',
      'A lively, social room',
      'A standard wall outlet',
    ],
    placement:
      'In the waiting area, where a parent in the chair can still see it, well away from the cutting stations and clear of the walkway from the door.',
    clip: 'green-pizzeria',
    photos: ['pizzeriaCorner', 'plushDiner'],
    guides: [
      'free-claw-machine-for-your-salon-or-barbershop',
      'how-to-keep-customers-entertained-while-they-wait',
      'is-a-claw-machine-worth-it-for-a-small-business',
      'free-claw-machine-for-your-business-how-it-works',
    ],
    counties: ['san-francisco-county', 'oakland-county', 'san-jose-county', 'san-diego-county'],
    faqs: [
      {
        q: 'We only have a few chairs and a short bench. Is that enough room?',
        a: 'Maybe not. The cabinet is compact, but it needs its own clear spot with room for someone to stand and play. If that puts a child within arm’s reach of a barber’s chair, it is too close. We look at the shop first and tell you either way.',
      },
      {
        q: 'Can kids get a free play after a haircut?',
        a: 'The machine can be set to free play or paid play. Free play suits some family shops as a thank-you after a child’s cut, but a machine on free play takes in nothing to share. We talk through both before install, and the setting can be changed later.',
      },
    ],
  },
  {
    slug: 'salons',
    name: 'Hair & nail salons',
    plural: 'hair and nail salons',
    singular: 'salon',
    metaTitle: 'Free Claw Machine for Hair & Nail Salons — California Claw',
    metaDescription:
      'A free claw machine for your family-friendly hair or nail salon in the San Francisco Bay Area or San Diego. We supply, stock, and service it, and your salon earns a share of every play.',
    intro:
      'In a casual, family-friendly salon, kids often come along and wait while a parent gets a cut or a manicure. A claw machine by the front gives them something of their own. We supply it, stock every prize, keep it running, and your salon earns a share of what it takes in.',
    note: 'For casual, family-friendly salons, not quiet spa rooms.',
    whyTitle: 'Why it works in a family salon.',
    why: [
      {
        title: 'Kids come along',
        body: 'A parent in the chair cannot do much to entertain a child on the waiting seats. A game within sight of the chair helps both of them.',
      },
      {
        title: 'Services take time',
        body: 'A cut, a color, or a full set is not quick. Friends and family who came along have time to fill while they wait.',
      },
      {
        title: 'Walk-ins have a reason to stay',
        body: 'When every station is taken, a walk-in decides on the spot whether to wait. Something to do up front makes waiting easier.',
      },
    ],
    goodFit: [
      'A casual, family-friendly room',
      'Walk-ins as well as bookings',
      'Kids’ cuts or kids in tow',
      'A front waiting area',
      'Space away from the stations',
      'A standard wall outlet',
    ],
    placement:
      'At the front, by the waiting seats or the window, in view of the front desk and well away from the stations, the sinks, and the product shelves.',
    clip: 'purple-lounge',
    photos: ['windowCafeTall', 'cityView2'],
    guides: [
      'free-claw-machine-for-your-salon-or-barbershop',
      'how-to-keep-customers-entertained-while-they-wait',
      'where-to-put-a-claw-machine-in-your-business',
      'what-happens-after-you-request-a-free-claw-machine',
    ],
    counties: ['san-jose-county', 'san-mateo-county', 'san-diego-county', 'san-francisco-county'],
    faqs: [
      {
        q: 'Our salon is quiet and upscale. Should we get one?',
        a: 'Probably not. If clients come to you for calm, a lit game works against the room you have built, even with the sound turned down. The same goes for an appointment-only salon where nobody waits. It fits a casual salon where families come in and the front is already a little busy.',
      },
      {
        q: 'Can the sound be turned down?',
        a: 'Yes. The sounds are adjustable, and we can turn them down or off so clients and stylists can talk normally. The lights stay on, so people still notice the machine from the waiting seats.',
      },
    ],
  },
  {
    slug: 'apartment-communities',
    name: 'Apartment communities',
    plural: 'apartment communities',
    singular: 'residential community',
    metaTitle: 'Free Claw Machine for Apartment Communities — California Claw',
    metaDescription:
      'A free claw machine for your apartment clubhouse, lounge, or laundry room in the San Francisco Bay Area or San Diego. We supply, stock, and service it, at no cost to the property.',
    intro:
      'Many clubhouses sit empty on a weekday afternoon. A claw machine gives families in the building a small reason to use the room. We supply it, stock every prize, and keep it running at no cost to the property. Set it to free play as a resident perk, or to paid play and the property earns a share.',
    note: 'A small extra for clubhouses, lounges, and shared laundry rooms.',
    whyTitle: 'Why it works in an apartment community.',
    why: [
      {
        title: 'It gets the room used',
        body: 'Kids want somewhere to go that is not their own apartment. A game gives families a reason to stop by the clubhouse or lounge.',
      },
      {
        title: 'Something to show on a tour',
        body: 'Most buildings show the same gym and package room. A claw machine is a small, specific thing a family with kids will remember.',
      },
      {
        title: 'No work for your staff',
        body: 'We stock it, clean it, and repair it. Your office does not order prizes or open the cabinet. We only need to know who can let us in.',
      },
    ],
    goodFit: [
      'Families with kids on site',
      'A clubhouse or resident lounge',
      'A shared laundry room',
      'Common areas with set hours',
      'An on-site office or manager',
      'A standard wall outlet',
    ],
    placement:
      'In the clubhouse or lounge first, or a roomy, well-lit laundry room. A lobby can work with the sound off. Keep it away from elevators, front doors, and the walls of ground-floor homes.',
    clip: 'purple-lounge',
    photos: ['cityView', 'windowCafe'],
    guides: [
      'claw-machine-for-your-apartment-building-or-clubhouse',
      'free-claw-machine-vs-buying-vs-renting',
      'what-happens-after-you-request-a-free-claw-machine',
      'free-claw-machine-for-your-business-how-it-works',
    ],
    counties: ['san-diego-county', 'san-jose-county', 'contra-costa-county', 'san-francisco-county'],
    faqs: [
      {
        q: 'Should residents pay to play?',
        a: 'Usually not in a clubhouse or lounge. Free play feels like a perk, while charging people in their own building can feel like an upsell. On free play there is no income to share. Paid play makes more sense in a busy shared laundry room. We talk through both before anything is installed.',
      },
      {
        q: 'Who has to approve it?',
        a: 'Whoever controls the common area. If you manage for an owner, an HOA, or a board, you will likely need their approval first. We can explain to them how it works: we own and look after the machine, and the property provides the spot and the outlet.',
      },
    ],
  },
  {
    slug: 'kids-activity-studios',
    name: 'Kids’ activity studios',
    plural: 'kids’ dance, martial arts, and gymnastics studios',
    singular: 'studio',
    metaTitle: 'Free Claw Machine for Kids’ Activity Studios — California Claw',
    metaDescription:
      'A free claw machine for your kids’ dance, martial arts, or gymnastics studio in the San Francisco Bay Area or San Diego. We supply, stock, and service it, and your studio earns a share of every play.',
    intro:
      'While one child is in class, a parent and a younger brother or sister are usually sitting in the lobby. A claw machine gives them something to do, and gives students something to look forward to after class. We supply it, stock every prize, keep it running, and your studio earns a share of what it takes in.',
    note: 'For lobbies where parents and siblings wait out a class.',
    whyTitle: 'Why it works in a kids’ studio.',
    why: [
      {
        title: 'Siblings wait too',
        body: 'A class is a long time for a younger child on a lobby chair. A game gives them something to do besides press against the studio window.',
      },
      {
        title: 'Classes change over',
        body: 'One group comes out as the next arrives. For a few minutes the lobby is full of kids, and that is when the machine gets noticed.',
      },
      {
        title: 'The same families every week',
        body: 'Students come back week after week. We change the prize mix when we restock, so regulars are not looking at the same plush all season.',
      },
    ],
    goodFit: [
      'Parents who stay for class',
      'Younger siblings in the lobby',
      'Back-to-back classes',
      'A lobby apart from the class floor',
      'A front desk with a view',
      'A standard wall outlet',
    ],
    placement:
      'In the lobby or the parent viewing area, in sight of the front desk, away from the mats or dance floor, and clear of the door where one class leaves as the next comes in.',
    clip: 'waterfall',
    photos: ['plushDiner', 'pizzeriaWide'],
    guides: [
      'how-to-keep-customers-entertained-while-they-wait',
      'where-to-put-a-claw-machine-in-your-business',
      'is-a-claw-machine-worth-it-for-a-small-business',
      'free-claw-machine-for-your-business-how-it-works',
    ],
    counties: ['contra-costa-county', 'san-jose-county', 'san-diego-county', 'san-mateo-county'],
    faqs: [
      {
        q: 'Will it distract students during class?',
        a: 'It should not, if it is in the right place. We put it in the lobby, out of view of the class floor, and we can turn the sound down or off. If your lobby and class floor are one open room, it is a harder fit, and we will tell you so when we look at the space.',
      },
      {
        q: 'Will parents feel pushed to spend money every week?',
        a: 'Some may, so it is worth thinking about. You can keep it to after class as a house rule, or ask us about free play, where students play at no charge and there is no income to share. We go over the options with you before install.',
      },
    ],
  },
  {
    slug: 'game-and-hobby-shops',
    name: 'Game & hobby shops',
    plural: 'comic, card, and game shops',
    singular: 'game shop',
    metaTitle: 'Free Claw Machine for Game & Hobby Shops — California Claw',
    metaDescription:
      'A free claw machine for your comic, card, or game shop in the San Francisco Bay Area or San Diego. We supply, stock, and service it, and your shop earns a share of every play.',
    intro:
      'People do not rush through a game shop. They browse, trade, play a round, and stay for the event. A claw machine gives them one more thing to play between matches. We supply it, stock every prize, keep it running, and your shop earns a share of what it takes in.',
    note: 'For shops with browsers, regulars, and game nights.',
    whyTitle: 'Why it works in a game shop.',
    why: [
      {
        title: 'Your customers like games',
        body: 'Someone who came in for cards, comics, or a board game does not need a claw machine explained. They will want to work out how to beat it.',
      },
      {
        title: 'Events have downtime',
        body: 'On game nights and tournament days, players finish a round early and wait for the next one. The machine is there for that gap.',
      },
      {
        title: 'Company for the shopper',
        body: 'Not everyone who walks in is the collector. Friends, parents, and siblings get something to do while someone goes through the card binders.',
      },
    ],
    goodFit: [
      'Game nights or tournaments',
      'Teens and groups of friends',
      'Families browsing together',
      'Open floor by the front',
      'A counter with a view',
      'A standard wall outlet',
    ],
    placement:
      'Near the front window or beside the play area, in view of the counter, without blocking display cases, shelves, or the space people need around the game tables.',
    clip: 'diner',
    photos: ['pizzeriaPlush', 'dinerClose'],
    guides: [
      'claw-machine-vs-vending-machine-vs-arcade-game',
      'free-claw-machine-vs-buying-vs-renting',
      'where-to-put-a-claw-machine-in-your-business',
      'free-claw-machine-for-your-business-how-it-works',
    ],
    counties: ['san-diego-county', 'san-jose-county', 'oakland-county', 'san-francisco-county'],
    faqs: [
      {
        q: 'Will the prizes compete with what we sell?',
        a: 'They should not. We stock plush, not cards, comics, or games. If you sell plush too, tell us what you carry and we will talk about the prize mix before install. We buy every prize, and nothing comes off your shelves.',
      },
      {
        q: 'Our floor is already packed with shelves and tables. Can it still fit?',
        a: 'Only if there is a clear spot for it. We would not ask you to give up a game table or a display case that earns its place. We look at the floor first, and if the shop is too tight we will say so.',
      },
    ],
  },
]

/** Region notes for the venue types above, keyed by venue slug. */
export const regionalBatchC: Record<string, VenueRegional> = {
  'auto-repair-shops': {
    'san-francisco-bay-area': {
      intro:
        'Repair shops in the San Francisco Bay Area range from older city garages with a couple of chairs by the counter to larger tire and service shops along the main roads of the South Bay and the East Bay. The larger shops are usually the easier fit, because they have a separate waiting room. In a city garage, it comes down to whether there is a clear corner away from the bays.',
      areas: [
        {
          name: 'Stevens Creek Boulevard, San Jose and Santa Clara',
          note: 'A long stretch of car dealerships, with service departments and repair shops nearby.',
        },
        {
          name: 'SoMa and the Bayview, San Francisco',
          note: 'Working garages and body shops on light-industrial blocks.',
        },
        {
          name: 'Oakland',
          note: 'Broadway north of downtown was the city’s Auto Row, and repair shops are found across the city.',
        },
        {
          name: 'El Camino Real, Peninsula',
          note: 'Tire, oil change, and repair shops along the main road between cities.',
        },
        {
          name: 'Concord',
          note: 'Dealerships and service shops that serve central Contra Costa County.',
        },
      ],
      faq: {
        q: 'Our waiting area is a few chairs in the same room as the front counter. Could it work?',
        a: 'Possibly. We need a clear spot near an outlet that does not block the counter or the door, and it has to be separate from the bays. In many older city garages there is no such spot. Send us a photo of the room and we can tell you whether it is worth a visit.',
      },
    },
    'san-diego': {
      intro:
        'San Diego is a driving county, and its car businesses gather in clear clusters, from the dealerships of Kearny Mesa and National City to the shops along Miramar Road. Many sit in business parks or on wide lots, with an office and waiting room set apart from the work. That layout suits a machine well, as long as customers stay while the car is on the lift.',
      areas: [
        {
          name: 'Kearny Mesa',
          note: 'Dealerships and repair shops around Convoy Street and Kearny Mesa Road.',
        },
        {
          name: 'Miramar',
          note: 'Business parks along Miramar Road with many repair, tire, and body shops.',
        },
        {
          name: 'National City',
          note: 'Known for its long row of car dealerships, the Mile of Cars.',
        },
        {
          name: 'El Cajon',
          note: 'Dealerships and independent shops serving East County.',
        },
        {
          name: 'Escondido',
          note: 'A cluster of dealerships and service shops around Auto Park Way.',
        },
      ],
      faq: {
        q: 'We are in a business park and get no foot traffic. Does that matter?',
        a: 'Not much. The machine is for people already in your waiting room, not for passersby. What matters is how many customers stay while you work and how often they bring kids. If most of them get a ride and come back later, it is not a good fit.',
      },
    },
  },
  'car-washes': {
    'san-francisco-bay-area': {
      intro:
        'Most San Francisco Bay Area car washes with room for a lobby are outside San Francisco itself, on the main commercial roads of the South Bay, the Peninsula, and the East Bay. Business follows the weather, with quiet spells in the winter rain and lines on the first sunny weekend after it. A machine indoors is there for both.',
      areas: [
        {
          name: 'San Jose',
          note: 'A spread-out, car-dependent city with washes on most of its major roads.',
        },
        {
          name: 'El Camino Real, Peninsula',
          note: 'Washes mixed in with the shops and services from San Mateo to Redwood City.',
        },
        {
          name: 'Walnut Creek and Concord',
          note: 'Suburban washes that see plenty of family cars at the weekend.',
        },
        {
          name: 'Fremont and Hayward',
          note: 'East Bay commuter cities with busy commercial roads.',
        },
      ],
      faq: {
        q: 'We slow right down when it rains. Is the machine still worth having?',
        a: 'It can be. The machine costs you nothing in a slow week, and it is there when the sun comes out and the line forms. What we look at is whether enough customers wait indoors over the whole year. Tell us about your slow months and we will be straight with you.',
      },
    },
    'san-diego': {
      intro:
        'Dry weather for much of the year, salt air by the coast, and dust inland give San Diego drivers steady reasons to wash the car. Many washes here are built around an outdoor patio, because the weather allows it. For a claw machine the question is what is indoors: a lobby, a cashier area, or a small shop.',
      areas: [
        {
          name: 'Pacific Beach and Point Loma',
          note: 'Coastal neighborhoods where sand and salt air are hard on a car.',
        },
        {
          name: 'Clairemont and Kearny Mesa',
          note: 'Central neighborhoods with wide commercial roads and plenty of car services.',
        },
        {
          name: 'Chula Vista',
          note: 'A large South Bay city with many family households.',
        },
        {
          name: 'El Cajon and La Mesa',
          note: 'Inland East County cities with hot, dusty summers.',
        },
        {
          name: 'Oceanside and Carlsbad',
          note: 'North County beach cities with local drivers and visitors.',
        },
      ],
      faq: {
        q: 'Our customers wait on the patio, but they pay inside. Is that enough?',
        a: 'It can be, if everyone walks through the indoor area and there is a clear spot near the cashier. They see the machine when they pay, and kids will ask to go back in. If people pay at a window or from the car, it is not a fit.',
      },
    },
  },
  barbershops: {
    'san-francisco-bay-area': {
      intro:
        'San Francisco Bay Area barbershops are often narrow storefronts on busy neighborhood streets, with a row of chairs down one wall and a bench by the window. The walk-in crowd is right, but the floor is the hard part. Shops in South Bay and East Bay plazas tend to have a more open front, and that is where a machine fits most easily.',
      areas: [
        {
          name: 'Mission District, San Francisco',
          note: 'Neighborhood barbershops on and around Mission Street and 24th Street.',
        },
        {
          name: 'Oakland',
          note: 'Local shops in Fruitvale, East Oakland, and downtown with loyal regulars.',
        },
        {
          name: 'East San Jose',
          note: 'Plaza and main-street shops in big family neighborhoods.',
        },
        {
          name: 'Daly City',
          note: 'Shops serving a dense, family-heavy city just south of San Francisco.',
        },
        {
          name: 'Richmond and Concord',
          note: 'East Bay cities with neighborhood shops in small plazas.',
        },
      ],
      faq: {
        q: 'Our shop is long and narrow, with the bench right by the door. Is there any point in asking?',
        a: 'Yes, but it may be a no. The machine cannot narrow the path from the door to the chairs. Sometimes the front window corner works, and sometimes there is nothing. Send us a photo and rough measurements, and we can often tell before anyone makes a trip.',
      },
    },
    'san-diego': {
      intro:
        'San Diego has a large military population, and service members need regular haircuts. Add the family shops of the South Bay and City Heights, and there are plenty of barbershops with a steady walk-in crowd. Many are in strip centers with parking at the door, where the front of the shop is wide enough for a real waiting area.',
      areas: [
        {
          name: 'Oceanside',
          note: 'Next to Camp Pendleton, with many shops that cut hair for Marines and their families.',
        },
        {
          name: 'National City and Chula Vista',
          note: 'South Bay family shops, with the naval base close by.',
        },
        {
          name: 'City Heights',
          note: 'A dense, varied neighborhood with walk-in shops on its main streets.',
        },
        {
          name: 'North Park',
          note: 'A walkable neighborhood with a younger crowd.',
        },
      ],
      faq: {
        q: 'A lot of our customers are service members in and out for a quick cut. Will they play?',
        a: 'Some will, mostly when there is a line. A quick cut with no wait does not leave much time for a game. The stronger case is a shop that also gets families, especially on weekends. Tell us how your week splits and we will tell you what we think.',
      },
    },
  },
  salons: {
    'san-francisco-bay-area': {
      intro:
        'The San Francisco Bay Area has every kind of salon, from quiet appointment-only studios to busy plaza salons where the whole family gets a cut. Only the second kind suits a claw machine. Those are easiest to find in the shopping centers of the South Bay, the northern Peninsula, and the suburban East Bay.',
      areas: [
        {
          name: 'San Jose',
          note: 'Hair and nail salons in neighborhood plazas across the city.',
        },
        {
          name: 'Daly City and South San Francisco',
          note: 'Family salons in plazas and on the main shopping streets.',
        },
        {
          name: 'Sunset District, San Francisco',
          note: 'Neighborhood salons along Irving Street, Noriega Street, and Taraval Street.',
        },
        {
          name: 'Fremont and Milpitas',
          note: 'Shopping plazas where families combine a salon visit with errands and a meal.',
        },
      ],
      faq: {
        q: 'We have a small waiting area and rent is high. Why give up floor space for this?',
        a: 'You may not want to, and that is a fair answer. If the spot could hold another station or a retail shelf that sells well, use it for that. A machine makes sense in a corner that is doing nothing now, in a salon where kids and walk-ins wait.',
      },
    },
    'san-diego': {
      intro:
        'San Diego salons are spread across neighborhood strip centers, where a salon often shares a parking lot with a grocery store, a pizza place, or a kids’ studio. Parents fit an appointment in between other stops and bring the kids. That is a good crowd for a machine. The spa-style salons near the coast are usually not.',
      areas: [
        {
          name: 'Mira Mesa',
          note: 'Family salons in the plazas along Mira Mesa Boulevard.',
        },
        {
          name: 'Chula Vista',
          note: 'Neighborhood salons from the older west side to the newer Eastlake centers.',
        },
        {
          name: 'Clairemont',
          note: 'Long-standing neighborhood shopping centers with everyday salons.',
        },
        {
          name: 'El Cajon and Santee',
          note: 'East County salons with families and regulars.',
        },
        {
          name: 'San Marcos and Escondido',
          note: 'Inland North County cities with many family households.',
        },
      ],
      faq: {
        q: 'Prom, wedding, and holiday weekends fill our front area. Will the machine be in the way?',
        a: 'It should not be, if the spot is chosen for your busiest day and not your quietest. We look at where people stand and where garment bags and strollers go, then suggest a place that stays clear. If the front is full wall to wall on those days, we would advise against it.',
      },
    },
  },
  'apartment-communities': {
    'san-francisco-bay-area': {
      intro:
        'Apartment living in the San Francisco Bay Area runs from older walk-ups with a shared laundry room to large new complexes with lounges and a gym. The larger communities with families on site are the best match. A tower of mostly single professionals may have a beautiful lounge and still not be the right place for a claw machine.',
      areas: [
        {
          name: 'North San Jose and Santa Clara',
          note: 'Large apartment complexes close to the tech campuses, many with clubhouses.',
        },
        {
          name: 'Mission Bay and SoMa, San Francisco',
          note: 'Newer mid-rise and high-rise buildings with shared lounges.',
        },
        {
          name: 'Emeryville and Oakland',
          note: 'A mix of loft conversions, new buildings, and older apartment blocks.',
        },
        {
          name: 'Walnut Creek and Concord',
          note: 'Suburban communities, many near BART, with more families on site.',
        },
        {
          name: 'Redwood City and San Mateo',
          note: 'New apartment buildings around the downtowns and train stations.',
        },
      ],
      faq: {
        q: 'Our residents are mostly young professionals. Would they use it?',
        a: 'A few would, but probably not enough. The communities that get real use out of a machine have kids living in them. If yours has few families, we would likely tell you to spend the space on something else. If the mix is changing, tell us about it and we will look again.',
      },
    },
    'san-diego': {
      intro:
        'Many San Diego apartment communities are laid out like small neighborhoods, with a leasing office, a pool, and a clubhouse in the middle. Families are a big part of the picture, military families included, and new residents arrive all year. A clubhouse next to the pool is the natural spot, as long as the machine is indoors.',
      areas: [
        {
          name: 'Mission Valley',
          note: 'Large apartment communities along the river and the trolley line.',
        },
        {
          name: 'University City',
          note: 'Complexes near the university and the shopping center, with students and families.',
        },
        {
          name: 'Eastlake and Otay Ranch, Chula Vista',
          note: 'Newer planned neighborhoods with many young families.',
        },
        {
          name: 'Oceanside and Vista',
          note: 'North County communities within reach of Camp Pendleton.',
        },
        {
          name: 'Rancho Bernardo and Poway',
          note: 'Inland suburbs that draw families for the schools.',
        },
      ],
      faq: {
        q: 'Our common area is mostly the pool deck. Can the machine go there?',
        a: 'Not on the deck itself. It has to be indoors, dry, and near a standard outlet. If the clubhouse opens onto the pool, a spot inside, away from wet feet at the door, can work well. If there is no indoor common room, we do not have a good place for it.',
      },
    },
  },
  'kids-activity-studios': {
    'san-francisco-bay-area': {
      intro:
        'In the suburbs of the San Francisco Bay Area, after-school hours are full of classes: ballet, taekwondo, gymnastics, and more. With traffic what it is, many parents stay for the class and do not drive home and back. That leaves a lobby of parents and younger kids, often in a plaza unit or a converted warehouse.',
      areas: [
        {
          name: 'Fremont',
          note: 'A family-heavy East Bay city with studios in many of its plazas.',
        },
        {
          name: 'Cupertino and Sunnyvale',
          note: 'South Bay suburbs where after-school classes are part of the weekly routine.',
        },
        {
          name: 'San Ramon and Danville',
          note: 'Family suburbs along Interstate 680 with busy youth programs.',
        },
        {
          name: 'San Mateo and Foster City',
          note: 'Peninsula cities with studios close to schools and homes.',
        },
        {
          name: 'San Rafael and Novato',
          note: 'Marin County’s larger cities, which draw families from the towns around them.',
        },
      ],
      faq: {
        q: 'Our studio is in a converted warehouse with only a small lobby. Could it still work?',
        a: 'Maybe. A warehouse unit often has open floor, but most of it is taken up by mats or equipment, and we will not put a machine there. We look for a spot on the lobby side, near an outlet, where parents already sit. If the lobby is only a bench and a shoe rack, it is likely too small.',
      },
    },
    'san-diego': {
      intro:
        'San Diego families keep a full activity calendar, and studios cluster in the suburban plazas and business parks where those families live. Dance, martial arts, and gymnastics run through the school year, with camps in summer. The best fit is a studio where parents stay and the lobby has a clear corner.',
      areas: [
        {
          name: 'Carmel Valley',
          note: 'A family suburb near the coast with plenty of after-school activities.',
        },
        {
          name: 'Eastlake, Chula Vista',
          note: 'Newer neighborhoods and shopping centers built around young families.',
        },
        {
          name: 'Poway and Rancho Bernardo',
          note: 'Inland suburbs with an active youth sports scene.',
        },
        {
          name: 'Carlsbad and San Marcos',
          note: 'North County cities with studios in business parks and plazas.',
        },
        {
          name: 'Scripps Ranch and Mira Mesa',
          note: 'Neighboring communities where many families have kids in classes.',
        },
      ],
      faq: {
        q: 'We run camps all summer and drop-off classes the rest of the year. Which matters more?',
        a: 'Tell us about both. With drop-off classes the lobby is quiet and the machine gets less use. Camp days bring more kids, but they are in your care, so you decide when they can play. A studio where parents and siblings stay through class is the better fit all year.',
      },
    },
  },
  'game-and-hobby-shops': {
    'san-francisco-bay-area': {
      intro:
        'The San Francisco Bay Area has a deep bench of comic, card, and board game shops, helped along by its universities, its tech workers, and a long love of anime and video games. Some are tiny city storefronts packed to the ceiling. Others, mostly in the suburbs, have a back room full of tables. The ones with tables are the better match.',
      areas: [
        {
          name: 'Berkeley',
          note: 'Comic and game shops with a steady student crowd.',
        },
        {
          name: 'Japantown, San Francisco',
          note: 'A destination for manga, anime goods, and collectibles.',
        },
        {
          name: 'San Jose and Santa Clara',
          note: 'South Bay shops with room for card tables and evening events.',
        },
        {
          name: 'San Mateo',
          note: 'A walkable downtown with a mix of small shops and Japanese restaurants.',
        },
        {
          name: 'Concord and Pleasant Hill',
          note: 'Suburban shopping centers that draw players from across Contra Costa County.',
        },
      ],
      faq: {
        q: 'Claw machine arcades are popular around here. Why would anyone play the one in our shop?',
        a: 'Because they are already there. Someone waiting for the next round or for a friend at the counter is not making a special trip. One machine in a shop is not an arcade and does not try to be. If you are next door to a claw arcade, though, tell us, because that does change the answer.',
      },
    },
    'san-diego': {
      intro:
        'San Diego hosts one of the best-known comic conventions in the world every summer, and local shops serve that same crowd all year. Many are in strip centers with parking out front and tables in the back for card nights. Regulars, military players, and students give them a crowd that stays a while.',
      areas: [
        {
          name: 'Kearny Mesa and Convoy Street',
          note: 'Hobby, anime, and card shops among the restaurants, with a late evening crowd.',
        },
        {
          name: 'Clairemont',
          note: 'Neighborhood shopping centers with room for a shop and its game tables.',
        },
        {
          name: 'North Park and Hillcrest',
          note: 'Walkable neighborhoods with independent shops and a younger crowd.',
        },
        {
          name: 'La Mesa and El Cajon',
          note: 'East County shops that serve local players and collectors.',
        },
        {
          name: 'Oceanside and Vista',
          note: 'North County shops with families and military players nearby.',
        },
      ],
      faq: {
        q: 'Convention week is our busiest time of year. Can the machine be in place before it?',
        a: 'Ask early and we will tell you honestly whether the timing works. We need to see the space, agree on the terms, and schedule the install first, so we will not promise a date up front. The machine is meant for your regular customers all year, not just one week.',
      },
    },
  },
}
