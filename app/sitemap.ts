import { MetadataRoute } from 'next'
import { counties } from '@/lib/counties'
import { rentalCities } from '@/lib/rentalCities'
import { posts } from '@/lib/posts'
import { venueHref, venueTypes } from '@/lib/venueTypes'
import { hasRegionalNotes, regions, venueRegionHref } from '@/lib/venueRegions'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://californiaclaw.com'

  const countyRoutes = counties.map((county) => ({
    url: `${base}/${county.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }))

  const rentalCityRoutes = rentalCities.map((c) => ({
    url: `${base}/rent-a-claw-machine/${c.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }))

  const venueRoutes = venueTypes.map((v) => ({
    url: `${base}${venueHref(v)}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.9,
  }))

  const venueRegionRoutes = venueTypes
    .filter((v) => hasRegionalNotes(v.slug))
    .flatMap((v) =>
      regions.map((r) => ({
        url: `${base}${venueRegionHref(v.slug, r.slug)}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.8,
      }))
    )

  const postRoutes = posts.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(p.updatedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [
    {
      url: base,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${base}/rent-a-claw-machine`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${base}/get-a-free-machine`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${base}/free-claw-machine`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${base}/book-an-event`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${base}/service-areas`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${base}/about`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/blog`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${base}/fit-check`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${base}/help`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    ...venueRoutes,
    ...venueRegionRoutes,
    ...rentalCityRoutes,
    ...countyRoutes,
    ...postRoutes,
  ]
}
