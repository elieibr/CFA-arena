import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        // Seules les pages publiques sont indexables ; le reste demande un compte (proxy.ts)
        allow: ['/$', '/blog', '/login', '/signup', '/terms', '/privacy', '/legal'],
        disallow: '/',
      },
    ],
    sitemap: 'https://charterpath.app/sitemap.xml',
  }
}
