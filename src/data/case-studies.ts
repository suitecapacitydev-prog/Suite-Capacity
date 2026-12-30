export const CASE_STUDIES_PATH = '/case-studies';
export const SEASIDE_PARK_CASE_STUDY_PATH = '/case-studies/seaside-park-beach-home';
export const BOUTIQUE_HOTEL_CASE_STUDY_PATH = '/case-studies/jersey-shore-stay-boutique-hotel';
export const LAVALLETTE_CASE_STUDY_PATH = '/case-studies/lavallette-second-home';

export const SEASIDE_PARK_CASE_STUDY_IMAGE = '/images/case-studies/seaside-park-beach-home.jpg';

export const BOUTIQUE_HOTEL_CASE_STUDY_IMAGE = '/images/jersey-shore-hotel.png';

export const LAVALLETTE_CASE_STUDY_IMAGE = '/images/case-studies/lavallette-second-home.jpg';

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
    propertyName: '3-Bedroom Seaside Park Beach Home',
    title: 'From ~$15,000 Self-Managed to $78,953 Gross Booking Volume in Seaside Park',
    summary:
      'A single-family 3-bedroom beach home in Seaside Park, NJ. The owner reported ~$15,000 in 2025 self-managed gross booking volume. Confirmed 2026 Hostaway arrivals produced $78,952.61 in gross booking volume.',
    image: SEASIDE_PARK_CASE_STUDY_IMAGE,
    imageAlt: 'Single-family 3-bedroom beach home in Seaside Park, NJ',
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
    title: 'Launching a 21-Unit Seaside Heights Boutique Hotel to Mid-Six Figures in Its First Partial Season',
    summary:
      'Jersey Shore Stay is a 21-unit boutique hotel in Seaside Heights, NJ. It launched new to market in mid-May, had all units booked within 2 weeks of launch for Memorial Day weekend, and reached mid-six figures in first partial-season booking volume under full-service, hands-off management. Exact financials redacted for client privacy.',
    image: BOUTIQUE_HOTEL_CASE_STUDY_IMAGE,
    imageAlt: 'Jersey Shore Stay 21-unit boutique hotel in Seaside Heights',
    metrics: [
      { value: '$XXX,XXX', label: 'First partial season gross (exact financials redacted for client privacy)' },
      { value: '2 weeks', label: 'All units booked for Memorial Day weekend' },
      { value: 'Hands-off', label: 'Full-service management' },
    ],
  },
  {
    href: LAVALLETTE_CASE_STUDY_PATH,
    badge: 'Second Home',
    town: 'Lavallette',
    propertyName: 'Lavallette Second Home',
    title: 'Lavallette Second Home: Time for the Owners, Income When Guests Stay',
    summary:
      'A 3-bedroom second home in Lavallette, NJ. In 2026 the owners reserved 34 nights across 10 stays for their own use. Suite Capacity managed 28 guest bookings totaling 100 nights and $64,976.59 in gross booking volume, including deposits.',
    image: LAVALLETTE_CASE_STUDY_IMAGE,
    imageAlt: 'Patio of a 3-bedroom second home in Lavallette, NJ',
    metrics: [
      { value: '$64,976.59', label: '2026 gross booking volume, including deposits' },
      { value: '28', label: 'Confirmed paid bookings, 100 nights' },
      { value: '34', label: 'Owner nights across 10 stays' },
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
}

export const HOTEL_MONTHLY: HotelMonthlyRow[] = [
  { month: 'Apr', revenue: '$X,XXX', nights: '12 nights', occupancy: '2%', adr: '$XXX ADR', note: 'Partial inventory before mid-May launch' },
  { month: 'May', revenue: '$XX,XXX', nights: '101 nights', occupancy: '16%', adr: '$XXX ADR' },
  { month: 'Jun', revenue: '$XX,XXX', nights: '193 nights', occupancy: '31%', adr: '$XXX ADR' },
  { month: 'Jul', revenue: '$XXX,XXX', nights: '426 nights', occupancy: '65%', adr: '$XXX ADR' },
  { month: 'Aug', revenue: '$XX,XXX', nights: '318 nights', occupancy: '49%', adr: '$XXX ADR' },
  { month: 'Sep', revenue: '$XX,XXX', nights: '234 nights', occupancy: '37%', adr: '$XXX ADR' },
  { month: 'Oct', revenue: '$X,XXX', nights: '54 nights', occupancy: '8%', adr: '$XXX ADR' },
  { month: 'Nov 1–24', revenue: '$X,XXX', nights: '15 nights', occupancy: '3%', adr: '$XXX ADR' },
];

export const LAVALLETTE_MONTHLY = [
  { month: 'Jan', revenue: '$0.00', nights: '0 guest nights', occupancy: '0 owner · 9 blocked', amount: 0, guestNights: '0', ownerNights: '0', blockedNights: '9' },
  { month: 'Feb', revenue: '$0.00', nights: '0 guest nights', occupancy: '0 owner · 28 blocked', amount: 0, guestNights: '0', ownerNights: '0', blockedNights: '28' },
  { month: 'Mar', revenue: '$2,015.16', nights: '5 guest nights', occupancy: '0 owner · 3 blocked', amount: 2015.16, guestNights: '5', ownerNights: '0', blockedNights: '3' },
  { month: 'Apr', revenue: '$3,693.24', nights: '14 guest nights', occupancy: '1 owner · 5 blocked', amount: 3693.24, guestNights: '14', ownerNights: '1', blockedNights: '5' },
  { month: 'May', revenue: '$825.00', nights: '2 guest nights', occupancy: '10 owner · 2 blocked', amount: 825, guestNights: '2', ownerNights: '10', blockedNights: '2' },
  { month: 'Jun', revenue: '$9,993.23', nights: '13 guest nights', occupancy: '4 owner · 1 blocked', amount: 9993.23, guestNights: '13', ownerNights: '4', blockedNights: '1' },
  { month: 'Jul', revenue: '$26,460.95', nights: '29 guest nights', occupancy: '1 owner · 0 blocked', amount: 26460.95, guestNights: '29', ownerNights: '1', blockedNights: '0' },
  { month: 'Aug', revenue: '$11,630.98', nights: '13 guest nights', occupancy: '16 owner · 0 blocked', amount: 11630.98, guestNights: '13', ownerNights: '16', blockedNights: '0' },
  { month: 'Sep', revenue: '$8,771.28', nights: '16 guest nights', occupancy: '2 owner · 0 blocked', amount: 8771.28, guestNights: '16', ownerNights: '2', blockedNights: '0' },
  { month: 'Oct', revenue: '$1,586.75', nights: '8 guest nights', occupancy: '0 owner · 0 blocked', amount: 1586.75, guestNights: '8', ownerNights: '0', blockedNights: '0' },
  { month: 'Nov', revenue: '$0.00', nights: '0 guest nights', occupancy: '0 owner · 30 blocked', amount: 0, guestNights: '0', ownerNights: '0', blockedNights: '30' },
  { month: 'Dec', revenue: '$0.00', nights: '0 guest nights', occupancy: '0 owner · 31 blocked', amount: 0, guestNights: '0', ownerNights: '0', blockedNights: '31' },
] as const;

export const LAVALLETTE_REVIEWS = [
  {
    quote:
      'We appreciated how clean it was and the prompt and friendly communication from the host.',
    source: 'Guest review · July 2026 stay',
  },
  {
    quote:
      'Such a lovely stay! The space was beautiful, peaceful, and relaxing, with the ocean close by. A wonderful place to unwind!',
    source: 'Guest review · October 2026 stay',
  },
] as const;

export const SEASIDE_PARK_REVIEWS = [
  {
    quote:
      'The place was exactly just like the photos! It was soooo beautiful. We had the best time. The home was so beautiful and clean and in walking distance to everything.',
    source: 'Airbnb guest review, June 2026',
  },
  {
    quote:
      'Everything Was great. The host was attentive and answered questions quickly. Excellent experience',
    source: 'Vrbo guest review, September 2026',
  },
  {
    quote:
      'Ideal location, beautifully decorated and very comfortable accommodations with an excellent host!',
    source: 'Airbnb guest review, January 2026',
  },
] as const;
