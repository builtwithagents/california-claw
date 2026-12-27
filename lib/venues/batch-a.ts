import type { VenueType } from '@/lib/venueTypes'

/** More venue-type pages. Same copy rules as lib/venueTypes.ts. */
export const venuesBatchA: VenueType[] = [
  {
    slug: 'ice-cream-shops',
    name: 'Ice cream & frozen yogurt shops',
    plural: 'ice cream and frozen yogurt shops',
    // "scoop shop", not "ice cream shop": sharedFaqs writes "a ${singular}".
    singular: 'scoop shop',
    metaTitle: 'Free Claw Machine for Ice Cream & Frozen Yogurt Shops — California Claw',
    metaDescription:
      'A free claw machine for your ice cream or frozen yogurt shop in the San Francisco Bay Area or San Diego. We supply, stock, and service it, and your shop earns a share of every play.',
    intro:
      'Ice cream is a family outing, and the kids finish their cones long before the adults are ready to leave. A claw machine gives them one more thing to do, and gives the line something to watch. We supply it, stock every prize, keep it running, and your shop earns a share of what it takes in.',
    note: 'One more treat for families at the scoop counter.',
    whyTitle: 'Why it works in an ice cream shop.',
    why: [
      {
        title: 'Kids pick the stop',
        body: 'Few places are chosen by the kids as often as the ice cream shop. The same kids spot a claw machine from the door, and remember which shop has one.',
      },
      {
        title: 'People linger',
        body: 'Nobody eats a cone in the car if they can help it. Families stand around or sit for a few minutes, and that is when a quick game gets played.',
      },
      {
        title: 'It suits a bright room',
        body: 'An ice cream shop is already colorful and a little playful. A lit cabinet full of plush looks like part of the shop, not something added on.',
      },
    ],
    goodFit: [
      'Families with kids',
      'A line on warm evenings',
      'Seats or standing room inside',
      'A corner near the door',
      'After-school and weekend crowds',
      'A standard wall outlet',
    ],
    placement:
      'Along the wall across from the dipping case or beside the seating, where kids can see it from the line and nobody has to step around it.',
    clip: 'purple-lounge',
    photos: ['windowCafe', 'plushDiner'],
    guides: [
      'how-to-make-your-restaurant-more-family-friendly',
      'where-to-put-a-claw-machine-in-your-business',
      'free-claw-machine-for-your-business-how-it-works',
    ],
    counties: ['marin-county', 'san-mateo-county', 'contra-costa-county', 'san-diego-county'],
    faqs: [
      {
        q: 'Does a claw machine work in an ice cream shop with no seating?',
        a: 'It can, if people stand inside while they order and eat. If your shop is a walk-up window with the line on the sidewalk, there is no floor for a machine, and we will tell you so when we look at the space.',
      },
      {
        q: 'Is it a fit for a self-serve frozen yogurt shop?',
        a: 'Yes, often a good one. Self-serve shops tend to have more open floor, and families take their time at the toppings. A spot near the seating or the door usually works.',
      },
    ],
  },
  {
    slug: 'donut-shops',
    name: 'Donut shops',
    plural: 'donut shops',
    singular: 'donut shop',
    metaTitle: 'Free Claw Machine for Donut Shops — California Claw',
    metaDescription:
      'A free claw machine for your donut shop in San Diego or the San Francisco Bay Area. We supply, stock, and service it, and your shop earns a share of every play.',
    intro:
      'A donut run is a small treat, and on weekend mornings it usually comes with kids. A claw machine by the case gives them something to do while the box gets filled. We supply it, stock every prize, keep it running, and your shop earns a share of what it takes in.',
    note: 'A small extra for the weekend donut run.',
    whyTitle: 'Why it works in a donut shop.',
    why: [
      {
        title: 'Weekend mornings are family time',
        body: 'Saturday and Sunday mornings bring parents with kids picking out a dozen. That is the crowd that plays, and they come in on a routine.',
      },
      {
        title: 'A treat next to a treat',
        body: 'People walk into a donut shop already in the mood for something small and fun. A quick game fits the same visit.',
      },
      {
        title: 'Something new for regulars',
        body: 'Donut shops run on regulars. We refresh the prize mix when we restock, so the same families have something new to look at.',
      },
    ],
    goodFit: [
      'Weekend family traffic',
      'Regulars from the neighborhood',
      'A few seats or a standing area',
      'Floor space beside the case',
      'Staff at the counter',
      'A standard wall outlet',
    ],
    placement:
      'Beside the display case or along the wall opposite it, in view of the line and clear of the door.',
    clip: 'waterfall',
    photos: ['cityView2', 'waterfallElephant'],
    guides: [
      'is-a-claw-machine-worth-it-for-a-small-business',
      'where-to-put-a-claw-machine-in-your-business',
      'free-claw-machine-for-your-business-how-it-works',
    ],
    counties: ['san-jose-county', 'oakland-county', 'contra-costa-county', 'san-diego-county'],
    faqs: [
      {
        q: 'Most of my customers are in and out in a minute. Does it still work?',
        a: 'It depends who they are. A weekday commuter grabbing a coffee will not stop to play. Families on weekend mornings and kids after school will. If your shop is nearly all quick weekday stops, a machine may sit quiet, and we would rather say that before installing one.',
      },
      {
        q: 'Do customers pay for plays at my register?',
        a: 'No. The machine takes card, cash, and coin on its own, with no tie-in to your register. Your staff do not need to open it or handle prizes.',
      },
    ],
  },
  {
    slug: 'burger-joints',
    name: 'Burger joints',
    plural: 'burger joints',
    singular: 'burger joint',
    metaTitle: 'Free Claw Machine for Burger Joints — California Claw',
    metaDescription:
      'A free claw machine for your burger joint in the San Francisco Bay Area or San Diego. We supply, stock, and service it, and your restaurant earns a share of every play.',
    intro:
      'A burger off the grill takes a few minutes, and a table of kids feels every one of them. A claw machine gives them somewhere to go while the order comes up. We supply it, stock every prize, keep it running, and your restaurant earns a share of what it takes in.',
    note: 'A game for the wait while burgers come off the grill.',
    whyTitle: 'Why it works in a burger joint.',
    why: [
      {
        title: 'Cooked to order',
        body: 'Counter service or table service, a fresh burger means a few minutes with nothing to do. A machine in sight of the counter fills them.',
      },
      {
        title: 'Teams and families',
        body: 'After practice, after a game, after school: burger places get the groups of kids and teens who play the most.',
      },
      {
        title: 'It matches the room',
        body: 'Booths, a soda fountain, a lit machine in the corner. It looks at home in a burger joint the same way it does in a diner.',
      },
    ],
    goodFit: [
      'Burgers cooked to order',
      'Families and youth teams',
      'Teens after school',
      'A dining room, not only a drive-through',
      'A corner near the counter',
      'A standard wall outlet',
    ],
    placement:
      'Near the pickup counter or the drink station, where people waiting on an order can see it and the path to the register stays clear.',
    clip: 'diner',
    photos: ['dinerClose', 'pizzeriaPlush'],
    guides: [
      'free-claw-machine-for-your-restaurant',
      'how-to-make-your-restaurant-more-family-friendly',
      'how-to-keep-customers-entertained-while-they-wait',
      'free-claw-machine-for-your-business-how-it-works',
    ],
    counties: ['contra-costa-county', 'san-diego-county', 'oakland-county', 'san-mateo-county'],
    faqs: [
      {
        q: 'Most of our orders go through the drive-through. Is it worth having?',
        a: 'Only customers who come inside can play, so it depends on your dining room. If families and groups eat in, yes. If nearly everything goes out the window, a machine will not see much use, and we will say so.',
      },
      {
        q: 'Will kids run back and forth to the machine during the meal?',
        a: 'Some will ask to, and parents decide. We look for a spot a parent can see from the tables, away from the kitchen door and the path your staff use to run food.',
      },
    ],
  },
  {
    slug: 'coffee-shops',
    name: 'Coffee shops & cafés',
    plural: 'coffee shops and cafés',
    singular: 'coffee shop',
    metaTitle: 'Free Claw Machine for Coffee Shops & Cafés — California Claw',
    metaDescription:
      'A free claw machine for your coffee shop or café in the San Francisco Bay Area or San Diego. We supply, stock, and service it, and your shop earns a share of every play.',
    intro:
      'Not every café is a quiet room full of laptops. In a neighborhood coffee shop with families, students, and a line at the bar, a claw machine gives people something to do while drinks are made. We supply it, stock every prize, keep it running, and your shop earns a share of what it takes in.',
    note: 'For neighborhood cafés with families, students, and a line.',
    whyTitle: 'Why it works in a coffee shop.',
    why: [
      {
        title: 'The wait at the bar',
        body: 'Espresso drinks are made one at a time. On a busy morning there is a knot of people by the pickup end of the bar with a few minutes to spare.',
      },
      {
        title: 'Kids come with the parents',
        body: 'Weekend mornings and after-school stops bring children who have nothing to do while the adults order. A quick game solves that.',
      },
      {
        title: 'A small footprint',
        body: 'A compact cabinet needs roughly a 3-by-3-foot spot, usually a corner or a stretch of wall by the window that was not doing much.',
      },
    ],
    goodFit: [
      'A line at the bar',
      'Families and students',
      'Weekend morning rushes',
      'A lively room, not a silent one',
      'A spare corner or window spot',
      'A standard wall outlet',
    ],
    placement:
      'By the pickup end of the bar or near the door, away from the tables where people sit to work or read.',
    clip: 'purple-lounge',
    photos: ['windowCafeTall', 'cityView'],
    guides: [
      'is-a-claw-machine-worth-it-for-a-small-business',
      'where-to-put-a-claw-machine-in-your-business',
      'passive-income-ideas-for-brick-and-mortar-businesses',
      'free-claw-machine-for-your-business-how-it-works',
    ],
    counties: ['san-francisco-county', 'oakland-county', 'san-diego-county', 'marin-county'],
    faqs: [
      {
        q: 'My café is a quiet place where people work. Is a claw machine a bad idea?',
        a: 'It might be, and we will say so. A machine is lit and draws a little activity around it. It suits a lively neighborhood café far better than a room people come to for quiet. Tell us what your room is like and we will give you a straight answer.',
      },
      {
        q: 'Will it clash with the look of my shop?',
        a: 'We place compact, cleanly lit cabinets and keep them stocked and tidy. In a casual café they read as a fun corner. If your room is spare and carefully designed and you think a machine would jar, trust that instinct. It is not right for every shop.',
      },
    ],
  },
  {
    slug: 'sandwich-shops',
    name: 'Delis & sandwich shops',
    plural: 'delis and sandwich shops',
    singular: 'sandwich shop',
    metaTitle: 'Free Claw Machine for Delis & Sandwich Shops — California Claw',
    metaDescription:
      'A free claw machine for your deli or sandwich shop in San Diego or the San Francisco Bay Area. We supply, stock, and service it, and your shop earns a share of every play.',
    intro:
      'A sandwich made to order means a few minutes at the counter after you pay. A claw machine gives that wait a focus, for the kid tagging along and the coworkers standing around. We supply it, stock every prize, keep it running, and your shop earns a share of what it takes in.',
    note: 'Something to do while the sandwich is made.',
    whyTitle: 'Why it works in a sandwich shop.',
    why: [
      {
        title: 'Made to order',
        body: 'Sliced, built, and wrapped while the customer watches. Every order comes with a short wait, and a line at lunch makes it longer.',
      },
      {
        title: 'Lunch groups and families',
        body: 'Coworkers who come in together, and parents with kids on weekends and school breaks, are the ones who walk over and try it.',
      },
      {
        title: 'Nothing added to your counter',
        body: 'The machine takes card, cash, and coin on its own. Nobody behind the counter has to stop slicing to deal with it.',
      },
    ],
    goodFit: [
      'Sandwiches made to order',
      'A lunch line',
      'Families on weekends',
      'A few tables or a waiting spot',
      'Wall space away from the line',
      'A standard wall outlet',
    ],
    placement:
      'Past the register near the pickup end of the counter, or by the tables, so people who have already ordered can drift over without cutting through the line.',
    clip: 'green-pizzeria',
    photos: ['pizzeriaWide', 'dinerCorner'],
    guides: [
      'free-claw-machine-for-your-restaurant',
      'how-to-keep-customers-entertained-while-they-wait',
      'claw-machine-vs-vending-machine-vs-arcade-game',
    ],
    counties: ['san-francisco-county', 'san-mateo-county', 'san-jose-county', 'san-diego-county'],
    faqs: [
      {
        q: 'My deli is narrow and the lunch line reaches the door. Is there room?',
        a: 'Maybe not, and that is a fair reason to pass. The machine needs a spot against a wall that the line does not run through. We look at your floor before suggesting anything, and if every foot is spoken for we will tell you.',
      },
      {
        q: 'We sell chips, drinks, and candy by the register. Does the machine compete with that?',
        a: 'No. The prizes are plush that we buy and stock ourselves, nothing you sell. Payment goes through the machine, separate from your register, and your shop earns a share of what it takes in.',
      },
    ],
  },
  {
    slug: 'noodle-shops',
    name: 'Ramen & pho shops',
    plural: 'ramen and pho shops',
    singular: 'noodle shop',
    metaTitle: 'Free Claw Machine for Ramen & Pho Shops — California Claw',
    metaDescription:
      'A free claw machine for your ramen or pho shop in the San Francisco Bay Area or San Diego. We supply, stock, and service it, and your shop earns a share of every play.',
    intro:
      'A busy ramen or pho shop has a wait at the door, and plenty of the parties waiting have kids with them. A claw machine gives them something to do until their table is ready. We supply it, stock every prize, keep it running, and your shop earns a share of what it takes in.',
    note: 'For the wait at the door before a table opens.',
    whyTitle: 'Why it works in a noodle shop.',
    why: [
      {
        title: 'A wait at the door',
        body: 'Popular noodle shops fill up, and parties put a name down and stand by the entrance. That is a few minutes, sometimes more, with nothing to do.',
      },
      {
        title: 'Families and friends',
        body: 'Pho is a family meal and ramen is a night out with friends. Both crowds include the kids, teens, and groups who play.',
      },
      {
        title: 'Prizes this crowd likes',
        body: 'We stock cute animal and food plush and refresh the mix when we restock, so the machine suits the room and the people in it.',
      },
    ],
    goodFit: [
      'A wait for tables at peak hours',
      'Families and groups of friends',
      'An entry or waiting area',
      'A dining room with tables',
      'Evening and weekend crowds',
      'A standard wall outlet',
    ],
    placement:
      'In the entry or beside the host stand, where waiting parties gather, and out of the way of servers carrying hot bowls.',
    clip: 'waterfall',
    photos: ['cityView', 'pizzeriaPlush'],
    guides: [
      'free-claw-machine-for-your-restaurant',
      'how-to-keep-customers-entertained-while-they-wait',
      'free-claw-machine-for-your-boba-shop',
      'what-happens-after-you-request-a-free-claw-machine',
    ],
    counties: ['san-jose-county', 'san-francisco-county', 'san-mateo-county', 'san-diego-county'],
    faqs: [
      {
        q: 'My ramen shop is mostly counter seats and the line waits outside. Is it too small?',
        a: 'It may be. A machine needs a clear spot inside, and in a narrow counter shop that floor is often needed for the aisle. We look at the space first, and we will not suggest a spot that puts a cabinet between your servers and the seats.',
      },
      {
        q: 'Do you place machines in pho restaurants as well as ramen shops?',
        a: 'Yes. Pho restaurants are often the easier fit: bigger dining rooms, more families, and an entry with room to stand. Ramen shops work when there is an indoor waiting area and not only a line on the sidewalk.',
      },
    ],
  },
  {
    slug: 'chicken-shops',
    name: 'Fried chicken & wing spots',
    plural: 'fried chicken and wing spots',
    singular: 'chicken shop',
    metaTitle: 'Free Claw Machine for Fried Chicken & Wing Spots — California Claw',
    metaDescription:
      'A free claw machine for your fried chicken or wing spot in San Diego or the San Francisco Bay Area. We supply, stock, and service it, and your shop earns a share of every play.',
    intro:
      'Chicken fried to order takes longer than most counter food, so every customer has a wait. A claw machine gives families and groups something to do until their number is called. We supply it, stock every prize, keep it running, and your shop earns a share of what it takes in.',
    note: 'A game for the wait while the chicken fries.',
    whyTitle: 'Why it works in a chicken shop.',
    why: [
      {
        title: 'Fried to order takes time',
        body: 'A fresh batch of wings or tenders is not a one-minute order. Customers who have paid stand near the counter with time on their hands.',
      },
      {
        title: 'Orders for a group',
        body: 'Chicken gets ordered by the bucket and the platter, for families and for groups of friends. More people waiting together means more people who will try a game.',
      },
      {
        title: 'Pickup customers see it too',
        body: 'People collecting a phone or online order still wait at the counter for a few minutes, often with kids along.',
      },
    ],
    goodFit: [
      'Chicken fried to order',
      'Families and groups',
      'Customers who wait inside',
      'A spot by the pickup counter',
      'Evening and weekend rushes',
      'A standard wall outlet',
    ],
    placement:
      'Beside the pickup counter or along the wall of the waiting area, where people holding a number can see it and the door stays clear.',
    clip: 'diner',
    photos: ['pizzeriaCorner', 'plushDiner'],
    guides: [
      'free-claw-machine-for-your-restaurant',
      'how-to-keep-customers-entertained-while-they-wait',
      'free-claw-machine-vs-buying-vs-renting',
    ],
    counties: ['oakland-county', 'san-diego-county', 'san-jose-county', 'contra-costa-county'],
    faqs: [
      {
        q: 'Most of our orders are takeout and delivery. Does it still make sense?',
        a: 'It makes sense if takeout customers wait inside for their order. It makes less sense if most bags go straight to delivery drivers, who are not there to play. Tell us your mix and we will give you an honest read.',
      },
      {
        q: 'We are a wing spot with TVs and a mostly adult crowd. Is that a fit?',
        a: 'It can be, though it is not our strongest fit. Families, teens, and groups of friends play the most. If your room is mainly adults watching a game, the machine will see less use, and we will tell you that when we look at the space.',
      },
    ],
  },
]

/** Region notes for the venue types above, keyed by venue slug. */
