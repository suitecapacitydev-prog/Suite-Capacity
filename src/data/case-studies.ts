export const CASE_STUDIES_PATH = '/case-studies';
export const SEASIDE_PARK_CASE_STUDY_PATH = '/case-studies/1112-ne-central-seaside-park';
export const BOUTIQUE_HOTEL_CASE_STUDY_PATH = '/case-studies/jersey-shore-stay-boutique-hotel';

export const SEASIDE_PARK_CASE_STUDY_IMAGE =
  'https://hostaway-platform.s3.us-west-2.amazonaws.com/listing/155201-455210-Mgt5-MCIPyPn--WqqS05s805zPkmE8vFyjSfxLPWnSWA-691e1c23703b8';

export const BOUTIQUE_HOTEL_CASE_STUDY_IMAGE = '/images/jersey-shore-hotel.png';

export interface CaseStudyCard {
  href: string;
  badge: string;
  town: string;
  propertyName: string;
  title: string;
  summary: string;
  image: string;
  imageAlt: string;
  metrics: { value: string; label: string }[];
}

export const CASE_STUDY_CARDS: CaseStudyCard[] = [
  {
    href: SEASIDE_PARK_CASE_STUDY_PATH,
    badge: 'Single-Family Beach Home',
    town: 'Seaside Park',
    propertyName: '1112 NE Central Ave',
    title: 'From ~$15,000 Self-Managed to $78,953 Gross Booking Volume in Seaside Park',
    summary:
      'A 3-bedroom, 2.5-bath beach home at 1112 NE Central Ave. The owner reported ~$15,000 in 2025 self-managed gross booking volume. Confirmed 2026 Hostaway arrivals produced $78,952.61 in gross booking volume.',
    image: SEASIDE_PARK_CASE_STUDY_IMAGE,
    imageAlt: '3-bedroom Seaside Park beach home at 1112 NE Central Ave',
    metrics: [
      { value: '$78,952.61', label: '2026 gross booking volume' },
      { value: '34', label: 'Confirmed bookings' },
      { value: '9.7 / 10', label: 'Across 20 published reviews' },
    ],
  },
  {
    href: BOUTIQUE_HOTEL_CASE_STUDY_PATH,
    badge: '21-Unit Boutique Hotel',
    town: 'Seaside Heights',
    propertyName: 'Jersey Shore Stay',
    title: 'Launching a 21-Unit Seaside Heights Boutique Hotel to $340,273 in Its First Partial Season',
    summary:
      'Jersey Shore Stay at 135 Grant Ave and 134 Blaine Ave. First partial season from April through November 24, 2026 produced $340,273 in gross booking revenue across 554 confirmed bookings.',
    image: BOUTIQUE_HOTEL_CASE_STUDY_IMAGE,
    imageAlt: 'Jersey Shore Stay 21-unit boutique hotel in Seaside Heights',
    metrics: [
      { value: '$340,273', label: 'First partial season gross' },
      { value: '554', label: 'Confirmed bookings' },
      { value: '8.85 / 10', label: 'Across 272 published reviews' },
    ],
  },
];

export const SEASIDE_PARK_MONTHLY = [
  { month: 'Jan', revenue: '$1,948.66', nights: '8 nights', occupancy: '25.8%', amount: 1948.66 },
  { month: 'Feb', revenue: '$2,173.32', nights: '11 nights', occupancy: '39.3%', amount: 2173.32 },
  { month: 'Mar', revenue: '$3,355.31', nights: '18 nights', occupancy: '58.1%', amount: 3355.31 },
  { month: 'Apr', revenue: '$2,529.42', nights: '11 nights', occupancy: '36.7%', amount: 2529.42 },
  { month: 'May', revenue: '$8,559.35', nights: '21 nights', occupancy: '67.7%', amount: 8559.35 },
  { month: 'Jun', revenue: '$5,812.59', nights: '14 nights', occupancy: '46.7%', amount: 5812.59 },
  { month: 'Jul', revenue: '$12,413.99', nights: '26 nights', occupancy: '83.9%', amount: 12413.99 },
  { month: 'Aug', revenue: '$17,853.35', nights: '27 nights', occupancy: '87.1% peak', amount: 17853.35 },
  { month: 'Sep', revenue: '$6,373.75', nights: '16 nights', occupancy: '53.3%', amount: 6373.75 },
  { month: 'Oct', revenue: '$0.00', nights: '0 nights', occupancy: '0%', amount: 0 },
  { month: 'Nov', revenue: '$9,841.28', nights: '30 nights', occupancy: '100.0%', amount: 9841.28 },
  { month: 'Dec', revenue: '$9,185.20', nights: '28 nights', occupancy: '90.3%', amount: 9185.2 },
] as const;

export interface HotelMonthlyRow {
  month: string;
  revenue: string;
  nights: string;
  occupancy: string;
  adr: string;
  note?: string;
  amount: number;
}

export const HOTEL_MONTHLY: HotelMonthlyRow[] = [
  { month: 'Apr', revenue: '$1,735', nights: '12 nights', occupancy: '2%', adr: '$145 ADR', note: 'Blaine only', amount: 1735 },
  { month: 'May', revenue: '$26,515', nights: '101 nights', occupancy: '16%', adr: '$263 ADR', amount: 26515 },
  { month: 'Jun', revenue: '$45,982', nights: '193 nights', occupancy: '31%', adr: '$238 ADR', amount: 45982 },
  { month: 'Jul', revenue: '$118,572', nights: '426 nights', occupancy: '65%', adr: '$278 ADR', amount: 118572 },
  { month: 'Aug', revenue: '$95,197', nights: '318 nights', occupancy: '49%', adr: '$299 ADR', amount: 95197 },
  { month: 'Sep', revenue: '$43,489', nights: '234 nights', occupancy: '37%', adr: '$186 ADR', amount: 43489 },
  { month: 'Oct', revenue: '$6,857', nights: '54 nights', occupancy: '8%', adr: '$127 ADR', amount: 6857 },
  { month: 'Nov 1–24', revenue: '$1,927', nights: '15 nights', occupancy: '3%', adr: '$128 ADR', amount: 1927 },
];

export const SEASIDE_PARK_REVIEWS = [
  {
    quote:
      'The place was exactly just like the photos! It was soooo beautiful. We had the best time. The home was so beautiful and clean and in walking distance to everything.',
    source: 'Airbnb guest review, June 2026',
  },
  {
    quote:
      "Everything Was great. Just what we needed for my son's wedding event. The host was attentive and answered questions quickly. Excellent experience",
    source: 'Vrbo guest review, September 2026',
  },
  {
    quote:
      'Ideal location, beautifully decorated and very comfortable accommodations with an excellent host!',
    source: 'Airbnb guest review, January 2026',
  },
] as const;
