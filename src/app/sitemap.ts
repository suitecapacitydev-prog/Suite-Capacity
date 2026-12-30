import type { MetadataRoute } from 'next';
import { MARKETS } from '@/data/markets';
import { blogPosts } from '@/content/blog-posts';
import { properties } from '@/data/properties';
import { SITE_URL } from '@/lib/site-config';

const STATIC_PATHS = [
  '/',
  '/about',
  '/contact',
  '/invest',
  '/solutions',
  '/showcase',
  '/markets',
  '/markets/jersey-shore',
  '/markets/florida-coastal',
  '/markets/orlando-airbnb-management',
  '/markets/phoenix',
  '/markets/poconos',
  '/markets/smoky-mountains',
  '/blog',
  '/case-studies',
  '/case-studies/seaside-park-beach-home',
  '/case-studies/jersey-shore-stay-boutique-hotel',
  '/case-studies/lavallette-second-home',
  '/wizard',
  '/guest-list',
  '/guest-list/exclusive',
  '/guest-list/welcome',
  '/privacy-policy',
  '/terms-of-service',
  '/sms-terms',
  '/jersey-shore-short-term-rental-laws',
  '/jersey-shore-airbnb-management-vs-evolve-vacasa-awning',
  '/platform',
  '/platform/central-brain',
  '/platform/deployment',
  '/platform/guest-dashboard',
  '/platform/guest-ecosystem',
  '/platform/local-layer',
  '/platform/revenue-intelligence',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_PATHS.map((path) => ({
    url: `${SITE_URL}${path === '/' ? '' : path}`,
    lastModified,
    changeFrequency: path === '/' ? 'weekly' : 'monthly',
    priority:
      path === '/'
        ? 1
        : path === '/wizard'
          ? 0.9
          : path.startsWith('/case-studies')
            ? 0.8
            : 0.7,
  }));

  const marketEntries: MetadataRoute.Sitemap = MARKETS.flatMap((market) => {
    const entries: MetadataRoute.Sitemap = [];
    if (market.slug) {
      entries.push({
        url: `${SITE_URL}/${market.slug}`,
        lastModified,
        changeFrequency: 'weekly',
        priority: 0.8,
      });
    }
    for (const sub of market.subMarkets ?? []) {
      const isPriorityTown = [
        'seaside-heights-airbnb-management',
        'lavallette-airbnb-management',
        'point-pleasant-airbnb-management',
        'toms-river-airbnb-management',
        'ortley-beach-airbnb-management',
        'seaside-park-airbnb-management',
        'long-beach-island-airbnb-management',
        'beach-haven-airbnb-management',
        'asbury-park-airbnb-management',
        'belmar-airbnb-management',
        'wildwood-airbnb-management',
        'ocean-city-airbnb-management',
      ].includes(sub.slug);
      entries.push({
        url: `${SITE_URL}/${sub.slug}`,
        lastModified,
        changeFrequency: 'weekly',
        priority: isPriorityTown ? 0.9 : 0.8,
      });
    }
    return entries;
  });

  const blogEntries: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${SITE_URL}/blog/f/${post.slug}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  const listingEntries: MetadataRoute.Sitemap = properties.map((property) => ({
    url: `${SITE_URL}/guest-list/exclusive/listings/${property.id}`,
    lastModified,
    changeFrequency: 'weekly',
    priority: 0.5,
  }));

  return [...staticEntries, ...marketEntries, ...blogEntries, ...listingEntries];
}
