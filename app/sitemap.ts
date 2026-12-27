import { MetadataRoute } from 'next'
import { counties } from '@/lib/counties'
import { rentalCities } from '@/lib/rentalCities'
import { livePosts } from '@/lib/posts'
import { liveVenueTypes, venueHref } from '@/lib/venueTypes'

// Rendered per request, so a page is listed the moment its release date comes.
// Only posts carry lastModified: they are the pages with a real edit date.
export const dynamic = 'force-dynamic'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://californiaclaw.com'

  const countyRoutes = counties.map((county) => ({
    url: `${base}/${county.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }))

  const rentalCityRoutes = rentalCities.map((c) => ({
    url: `${base}/rent-a-claw-machine/${c.slug}`,
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }))

  const venueRoutes = liveVenueTypes().map((v) => ({
    url: `${base}${venueHref(v)}`,
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }))

  const postRoutes = livePosts().map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(p.updatedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [
    {
      url: base,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${base}/rent-a-claw-machine`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${base}/get-a-free-machine`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${base}/free-claw-machine`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${base}/book-an-event`,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${base}/service-areas`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${base}/about`,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/blog`,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${base}/fit-check`,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${base}/help`,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    ...venueRoutes,
    ...rentalCityRoutes,
    ...countyRoutes,
    ...postRoutes,
  ]
}
