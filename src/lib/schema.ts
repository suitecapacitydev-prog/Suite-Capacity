import {
  CALENDLY_URL,
  SITE_DBA,
  SITE_EMAIL,
  SITE_NAME,
  SITE_PHONE,
  SITE_URL,
} from '@/lib/site-config';
import { CURRENTLY_SERVING_MARKETS } from '@/data/jersey-shore-markets';

export function localBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#localbusiness`,
    name: SITE_DBA,
    alternateName: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    image: `${SITE_URL}/logo.png`,
    telephone: SITE_PHONE.e164,
    email: SITE_EMAIL,
    description:
      'Suite Capacity Property Management is a Jersey Shore short-term rental management company helping property owners with listing, pricing, guest operations, cleaning, maintenance, and local compliance.',
    areaServed: CURRENTLY_SERVING_MARKETS.map((market) => ({
      '@type': 'City',
      name: market.name,
      containedInPlace: {
        '@type': 'State',
        name: 'New Jersey',
      },
    })),
    address: {
      '@type': 'PostalAddress',
      addressRegion: 'NJ',
      addressCountry: 'US',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: SITE_PHONE.e164,
      contactType: 'customer service',
      areaServed: 'US',
      availableLanguage: 'English',
    },
    knowsAbout: [
      'Short-term rental management',
      'Airbnb management',
      'Jersey Shore vacation rentals',
      'Seaside Heights Airbnb management',
      'Lavallette Airbnb management',
      'Point Pleasant Beach Airbnb management',
      'Toms River Airbnb management',
      'Ortley Beach Airbnb management',
      'Seaside Park Airbnb management',
      'Long Beach Island Airbnb management',
      'Beach Haven Airbnb management',
      'Asbury Park Airbnb management',
      'Belmar Airbnb management',
      'Wildwood Airbnb management',
      'Ocean City Airbnb management',
      'Jersey Shore short-term rental laws',
    ],
    potentialAction: {
      '@type': 'ReserveAction',
      name: 'Book a consultation and discovery call',
      target: CALENDLY_URL,
    },
  };
}

export function wizardApplicationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['WebApplication', 'SoftwareApplication'],
    name: 'STR Blueprint AI',
    url: `${SITE_URL}/wizard`,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description:
      'Free Jersey Shore STR Blueprint AI from Suite Capacity Property Management for vacation rental owners.',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    provider: {
      '@type': 'Organization',
      name: SITE_DBA,
      url: SITE_URL,
      telephone: SITE_PHONE.e164,
      email: SITE_EMAIL,
    },
    telephone: SITE_PHONE.e164,
    email: SITE_EMAIL,
  };
}

export function faqPageJsonLd(
  faqs: { question: string; answer: string }[],
  pageUrl: string,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    url: pageUrl,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
