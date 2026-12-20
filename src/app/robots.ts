import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/dashboard/', '/project/', '/settings/'],
    },
    sitemap: 'https://www.apilens.site/sitemap.xml',
  }
}