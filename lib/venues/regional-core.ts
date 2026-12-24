import type { VenueRegional } from '@/lib/venueRegions'

/** Region notes for the seven venue types defined in lib/venueTypes.ts, keyed by venue slug. */
export const regionalCore: Record<string, VenueRegional> = {
  'boba-shops': {
    'san-francisco-bay-area': {
      intro:
        'Boba is an everyday habit across the San Francisco Bay Area, from South Bay shopping centers to the streets around college campuses. Shops often sit a few doors apart with similar menus, so the room itself matters. A claw machine by the pickup counter is one more reason for a group to pick your door, and it costs the shop nothing.',
      areas: [
        {
          name: 'Cupertino',
          note: 'South Bay shopping centers where students fill the tea shops after school.',
        },
        {
          name: 'Milpitas',
          note: 'Large Asian shopping plazas with several tea shops sharing one parking lot.',
        },
        {
          name: 'Downtown San Mateo',
          note: 'A walkable Peninsula downtown with tea shops among the ramen and dessert spots.',
        },
        {
          name: 'Sunset District, San Francisco',
          note: 'Irving Street and the avenues, where shops are small and regulars walk in.',
        },
        {
          name: 'Berkeley',
          note: 'A college town with students in and out of the shops near campus all day.',
        },
      ],
      faq: {
        q: 'There are other boba shops on my block. Is a claw machine worth having?',
        a: 'It gives people a reason to choose your shop when the menus look alike. The machine costs you nothing, and we look at your space first to make sure it can sit where the waiting crowd will see it. If the room is too tight to place it well, we will tell you.',
      },
    },
    'san-diego': {
      intro:
        'In San Diego, boba centers on Convoy Street in Kearny Mesa, with more shops in Mira Mesa and near the college campuses. Most are strip-mall units with parking out front, and groups make an evening of it: dinner, then dessert, then tea. A claw machine gives that group something to do together while the drinks are made.',
      areas: [
        {
          name: 'Convoy District, Kearny Mesa',
          note: 'The center of Asian food and boba in San Diego, busy well into the evening.',
        },
        {
          name: 'Mira Mesa',
          note: 'Shopping centers along Mira Mesa Boulevard with a steady after-school crowd.',
        },
        {
          name: 'University City',
          note: 'Close to the university campus in La Jolla, so students are the regulars.',
        },
        {
          name: 'College Area',
          note: 'Shops near the state university campus and along El Cajon Boulevard.',
        },
        {
          name: 'Chula Vista',
          note: 'South County shopping centers where families stop in on weekends.',
        },
      ],
      faq: {
        q: 'My shop is one unit in a busy plaza. Will people notice the machine?',
        a: 'We place it where it can be seen from the door or the pickup counter, so anyone waiting on a drink notices it. The cabinet is lit and we keep it stocked. We look at your unit before installing to find that spot.',
      },
    },
  },

  'taco-shops': {
    'san-francisco-bay-area': {
      intro:
        'In the San Francisco Bay Area, a taqueria is a counter, a menu board, and a line that moves fast. The Mission District in San Francisco and Fruitvale in Oakland are the best-known clusters, with more in East San Jose and along the Peninsula. Many of these rooms are narrow, so we place a compact cabinet only where people already stand and wait.',
      areas: [
        {
          name: 'Mission District, San Francisco',
          note: 'The best-known taqueria neighborhood in the region, busy from lunch through late evening.',
        },
        {
          name: 'Fruitvale, Oakland',
          note: 'International Boulevard and the streets around it, with taquerias and taco trucks side by side.',
        },
        {
          name: 'East San Jose',
          note: 'Neighborhood taquerias along Story Road and Alum Rock Avenue with a family dinner crowd.',
        },
        {
          name: 'Redwood City',
          note: 'Middlefield Road has a long run of Mexican restaurants and taquerias.',
        },
      ],
      faq: {
        q: 'Most of my customers pay cash. Does the machine take it?',
        a: 'Yes. The machine takes cash, coin, and card on its own, so it works for every customer you have. Nothing runs through your register and your staff do not handle the payments.',
      },
    },
    'san-diego': {
      intro:
        'San Diego runs on taco shops. Nearly every neighborhood has one on a corner or in a strip mall, many with late hours, and families treat them as a weeknight dinner stop. Kids at dinner and friends late in the evening are the crowd a claw machine suits.',
      areas: [
        {
          name: 'Barrio Logan',
          note: 'A historic Mexican-American neighborhood south of downtown where people travel for tacos.',
        },
        {
          name: 'Chula Vista',
          note: 'A big South County city with family taco shops in most shopping centers.',
        },
        {
          name: 'National City',
          note: 'Just south of San Diego, with long-running neighborhood taco shops.',
        },
        {
          name: 'Pacific Beach',
          note: 'Beach crowds by day and a late crowd after the bars close.',
        },
        {
          name: 'City Heights',
          note: 'A dense central neighborhood where families walk to their taco shop.',
        },
      ],
      faq: {
        q: 'We are busiest late at night. Does the machine need staff attention?',
        a: 'No. It takes card, cash, and coin on its own and runs whenever your shop is open. We restock it on a schedule and handle repairs, so your crew stays on the line.',
      },
    },
  },

  'pizza-places': {
    'san-francisco-bay-area': {
      intro:
        'Pizza in the San Francisco Bay Area runs from the old Italian blocks of North Beach to suburban parlors that fill with families and youth teams after weekend games. City pizzerias tend to be tight on space, while suburban ones usually have a corner by the door. We look at the room first and place the machine only where it fits.',
      areas: [
        {
          name: 'North Beach, San Francisco',
          note: 'The historic Italian neighborhood of the city, with visitors and locals on foot.',
        },
        {
          name: 'Berkeley',
          note: 'A college town with a steady student crowd for slices and whole pies.',
        },
        {
          name: 'Walnut Creek',
          note: 'An East Bay suburb where families eat out downtown and in the shopping centers nearby.',
        },
        {
          name: 'San Mateo',
          note: 'A Peninsula city with family pizzerias downtown and along El Camino Real.',
        },
        {
          name: 'Willow Glen, San Jose',
          note: 'A neighborhood main street, Lincoln Avenue, with a family dinner crowd.',
        },
      ],
      faq: {
        q: 'My pizzeria is in an older building with few outlets. Is that a problem?',
        a: 'Usually not. The machine runs from one standard outlet and needs nothing else from the building. We look at the space before installing and pick a spot within reach of an outlet you already have.',
      },
    },
    'san-diego': {
      intro:
        'San Diego pizza places split between walkable spots near the coast and downtown, and big suburban parlors inland where teams and birthday parties take over the long tables. The weather keeps families out in every season. A machine by the door gives the kids in those groups somewhere to go while the pies bake.',
      areas: [
        {
          name: 'Little Italy',
          note: 'The Italian quarter by the downtown waterfront, with heavy foot traffic most evenings.',
        },
        {
          name: 'Pacific Beach',
          note: 'Slice shops near the boardwalk with beachgoers by day and a young crowd at night.',
        },
        {
          name: 'North Park',
          note: 'A walkable neighborhood of restaurants along University Avenue and 30th Street.',
        },
        {
          name: 'Poway',
          note: 'An inland suburb where team dinners and birthday parties fill the weekend.',
        },
        {
          name: 'Chula Vista',
          note: 'Family neighborhoods on the east side of the city, with pizzerias in the shopping centers.',
        },
      ],
      faq: {
        q: 'We host youth teams after games. Can the machine handle that many kids at once?',
        a: 'Yes. The cabinet is fully enclosed, we restock it on a schedule, and we handle any repairs. If a busy weekend empties it faster than usual, tell us.',
      },
    },
  },

  laundromats: {
    'san-francisco-bay-area': {
      intro:
        'Much of the housing in San Francisco, Oakland, and the older Peninsula and South Bay neighborhoods is apartments without laundry in the unit, so the laundromat is a weekly stop. Stores are often narrow storefronts on busy streets, and the customers are regulars who live a few blocks away. A compact claw machine gives those regulars and their kids something to do during the cycle.',
      areas: [
        {
          name: 'Mission District, San Francisco',
          note: 'Older apartment buildings and many families within walking distance.',
        },
        {
          name: 'Richmond and Sunset districts, San Francisco',
          note: 'Flats and small apartment buildings along the avenues, with laundromats on the main streets.',
        },
        {
          name: 'East Oakland',
          note: 'Neighborhood stores along International Boulevard that serve nearby families.',
        },
        {
          name: 'Daly City',
          note: 'Dense neighborhoods just south of San Francisco with busy shopping streets.',
        },
        {
          name: 'East San Jose',
          note: 'Strip-mall stores with parking, used by families doing a full week of laundry.',
        },
      ],
      faq: {
        q: 'My store is a narrow city storefront. Where would a machine go?',
        a: 'It needs roughly a 3-by-3-foot spot and a standard outlet. In narrow stores that is usually by the front window or beside the seating. We look at the space before installing and will not suggest a spot that blocks the aisle or the folding tables.',
      },
    },
    'san-diego': {
      intro:
        'San Diego County laundromats are mostly strip-mall stores with parking out front and more floor space than a city storefront. They serve apartment renters, large families, and, near the bases, military households. That extra room usually leaves a spot by the seating for a machine without crowding the folding tables.',
      areas: [
        {
          name: 'City Heights',
          note: 'A dense central neighborhood with many apartment renters and families.',
        },
        {
          name: 'National City',
          note: 'Older apartments and many families, close to the naval base.',
        },
        {
          name: 'El Cajon',
          note: 'An East County city with large apartment communities.',
        },
        {
          name: 'Oceanside',
          note: 'Next to Camp Pendleton, with military families and beach-area renters.',
        },
        {
          name: 'Escondido',
          note: 'An inland North County city with long-established neighborhood stores.',
        },
      ],
      faq: {
        q: 'I own more than one laundromat in San Diego County. Can each store get a machine?',
        a: 'Possibly. We look at each store on its own, because the layout and the customers differ from one location to the next. Tell us the addresses and we will go through them with you.',
      },
    },
  },

  diners: {
    'san-francisco-bay-area': {
      intro:
        'Diners in the San Francisco Bay Area are mostly long-running neighborhood places: a counter, a row of booths, and a wait at the door on weekend mornings. You find them along the old main roads, such as El Camino Real on the Peninsula, and in the suburban downtowns of the East Bay and Marin. A claw machine by the waiting bench gives that weekend line something to do.',
      areas: [
        {
          name: 'San Mateo',
          note: 'El Camino Real runs through town, lined with long-standing sit-down restaurants.',
        },
        {
          name: 'Concord',
          note: 'A large East Bay suburb where families go out for weekend breakfast.',
        },
        {
          name: 'San Jose',
          note: 'A spread-out city where most diners have a parking lot and room inside.',
        },
        {
          name: 'San Rafael',
          note: 'The largest city in Marin, on Highway 101, with a downtown of long-running restaurants.',
        },
      ],
      faq: {
        q: 'We are on the Peninsula, not in the city. Do you come out this far?',
        a: 'Yes. We place and service machines across the San Francisco Bay Area, including the Peninsula, the South Bay, the East Bay, and Marin. Delivery, restocking, and repairs are ours to do wherever you are in that area.',
      },
    },
    'san-diego': {
      intro:
        'Breakfast is a big part of eating out in San Diego, and diners near the coast fill with beachgoers and visitors as well as locals. Inland, the diner is more of a place for regulars, with families on weekends. Either way there is a wait at the door on a sunny weekend morning, and a claw machine fills it.',
      areas: [
        {
          name: 'Pacific Beach',
          note: 'Breakfast spots a few blocks from the sand, with a line most weekend mornings.',
        },
        {
          name: 'Ocean Beach',
          note: 'A laid-back beach neighborhood along Newport Avenue with a loyal local crowd.',
        },
        {
          name: 'Hillcrest',
          note: 'A central neighborhood known for weekend brunch.',
        },
        {
          name: 'La Mesa',
          note: 'An East County city with an old downtown village and long-time regulars.',
        },
        {
          name: 'Oceanside',
          note: 'Coast Highway runs through town and still has a roadside feel.',
        },
      ],
      faq: {
        q: 'We get visitors in summer and regulars the rest of the year. Does that matter?',
        a: 'Not much. The machine suits both: visiting families play while they wait for a booth, and local kids come back to it. We restock on a schedule, so let us know when your busy months are.',
      },
    },
  },

  hotels: {
    'san-francisco-bay-area': {
      intro:
        'Visitors to the San Francisco Bay Area stay in a few distinct places: the tourist blocks of San Francisco, the hotels around the airports, and the South Bay. Many of the family-friendly properties are motor inns and mid-size hotels with small lobbies, so we place a compact cabinet where it stays clear of the desk. Kids who have spent the day sightseeing or in the car find it the moment they walk in.',
      areas: [
        {
          name: 'Fisherman’s Wharf, San Francisco',
          note: 'The main family tourist area in the city, with hotels a short walk from the waterfront.',
        },
        {
          name: 'Lombard Street, San Francisco',
          note: 'A long row of motor inns in the Marina, on the route to the Golden Gate Bridge.',
        },
        {
          name: 'Burlingame and Millbrae',
          note: 'Airport hotels along the bay, used by families before and after flights.',
        },
        {
          name: 'San Jose and Santa Clara',
          note: 'South Bay hotels that serve business travelers on weekdays and families on weekends.',
        },
        {
          name: 'Sausalito and Mill Valley',
          note: 'Marin stops for visitors heading to the coast and the redwoods.',
        },
      ],
      faq: {
        q: 'Our lobby is small. Is there room for a machine in a compact city hotel?',
        a: 'Often there is. It needs roughly a 3-by-3-foot spot and a standard outlet, and in a small lobby that is usually beside the seating or near the breakfast room. We look at the space before installing and only suggest a spot that keeps the path to the desk and the elevator clear.',
      },
    },
    'san-diego': {
      intro:
        'San Diego is a family vacation city. The beaches, the zoo, and the theme parks bring kids through hotel lobbies in every season, with the biggest crowds in summer. Many properties are low-rise hotels and motels built around a pool, and a claw machine in the lobby gives kids one more thing to do between outings.',
      areas: [
        {
          name: 'Hotel Circle, Mission Valley',
          note: 'A loop of hotels and motels beside Interstate 8, central to most attractions.',
        },
        {
          name: 'Mission Bay and Pacific Beach',
          note: 'Beach and bayside hotels that fill with families in summer.',
        },
        {
          name: 'Old Town',
          note: 'Motels and inns beside the historic district, popular with first-time visitors.',
        },
        {
          name: 'Carlsbad',
          note: 'A North County beach city that draws families with young children.',
        },
        {
          name: 'Point Loma',
          note: 'Hotels near the harbor and the airport, used at the start and end of trips.',
        },
      ],
      faq: {
        q: 'We are full all summer and on holiday weekends. Can the machine keep up?',
        a: 'We restock on a schedule and handle repairs, and your front desk can call or text us if prizes run low or something needs attention. Tell us your peak weeks when we talk, so we know when the lobby is busiest.',
      },
    },
  },

  'family-restaurants': {
    'san-francisco-bay-area': {
      intro:
        'Family restaurants in the San Francisco Bay Area cluster in the suburbs: the East Bay valleys, the Peninsula, and northern Marin, where an early dinner with kids is routine. The crowd is mostly local families who come back often, and the ice cream and dessert shops in the same downtowns catch them after the meal. A claw machine gives the kids somewhere to head while the table waits.',
      areas: [
        {
          name: 'Walnut Creek',
          note: 'A busy downtown where families eat, shop, and stop for dessert.',
        },
        {
          name: 'San Ramon and Danville',
          note: 'East Bay valley suburbs with many young families and youth sports.',
        },
        {
          name: 'Fremont',
          note: 'A large East Bay city of family neighborhoods, with restaurants spread across many shopping centers.',
        },
        {
          name: 'Burlingame',
          note: 'A Peninsula downtown with family restaurants and ice cream shops along Burlingame Avenue.',
        },
        {
          name: 'Novato',
          note: 'A family suburb in northern Marin with restaurants in its old downtown.',
        },
      ],
      faq: {
        q: 'Most of our customers are the same local families every week. Will the kids get bored of it?',
        a: 'We buy and stock every prize, and we change the mix when we restock, so regulars find something new in the cabinet. It costs your restaurant nothing either way.',
      },
    },
    'san-diego': {
      intro:
        'Family dining in San Diego County follows the newer suburbs: the master-planned neighborhoods of eastern Chula Vista, the inland cities, and the North County towns near the coast. Restaurants there are usually in shopping centers with easy parking and room inside. Warm evenings keep ice cream and frozen dessert shops busy for most of the year, and families linger at both.',
      areas: [
        {
          name: 'Eastlake and Otay Ranch, Chula Vista',
          note: 'Master-planned neighborhoods with many young families and shopping-center restaurants.',
        },
        {
          name: 'Santee',
          note: 'An East County family suburb with restaurants grouped around its main shopping centers.',
        },
        {
          name: 'San Marcos',
          note: 'An inland North County city with family neighborhoods and a university campus.',
        },
        {
          name: 'Carmel Valley',
          note: 'A suburb near the coast with family neighborhoods and shopping plazas.',
        },
        {
          name: 'Encinitas',
          note: 'A beach town where families walk Coast Highway for dinner and ice cream.',
        },
      ],
      faq: {
        q: 'Our restaurant is in a shopping center. Does the machine go inside or out front?',
        a: 'Inside your restaurant, by the entrance or the waiting area, where your staff can see it. It needs roughly a 3-by-3-foot spot and a standard outlet. We look at the space before installing and agree the spot with you.',
      },
    },
  },
}
