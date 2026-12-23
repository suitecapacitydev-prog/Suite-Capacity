export interface TownLawSummary {
  name: string;
  href: string;
  jurisdiction: string;
  minStay: string;
  permit: string;
  insurance: string;
  sources: { label: string; href: string }[];
}

export const STR_LAW_TOWNS: TownLawSummary[] = [
  {
    name: 'Seaside Heights',
    href: '/seaside-heights-airbnb-management',
    jurisdiction: 'Borough of Seaside Heights',
    minStay:
      'Borough Code Article II defines a short-term rental as occupancy for less than 30 consecutive days, up to a cumulative total not to exceed 180 days in a calendar year.',
    permit:
      'Owners must obtain a Borough STR license before renting or advertising. Inspections are handled by Code Enforcement and Housing. Article VII sets primary-occupant age rules and requires posted occupancy notices.',
    insurance:
      'Confirm current insurance and registration filings with Seaside Heights when you apply for the STR license.',
    sources: [
      { label: 'Borough Code Article II: Short-Term Rentals', href: 'https://ecode360.com/33822505' },
      { label: 'Seaside Heights Code Enforcement / Housing', href: 'https://www.seaside-heightsnj.org/171/Code-EnforcementHousing' },
    ],
  },
  {
    name: 'Lavallette',
    href: '/lavallette-airbnb-management',
    jurisdiction: 'Borough of Lavallette',
    minStay:
      'Borough Code Chapter 51 defines a seasonal rental as residential accommodations rented for less than one year, including any part of the period from May 15 to September 15.',
    permit:
      'Owners must complete Landlord / Business Owner Registration and submit a liability insurance certificate. Chapter 51 addresses disorderly conduct and substantiated complaints.',
    insurance:
      'The Borough forms page lists a Liability Insurance Certificate that owners must submit with registration.',
    sources: [
      { label: 'Borough Code Chapter 51: Seasonal Rentals', href: 'https://ecode360.com/6677693' },
      { label: 'Lavallette Borough forms', href: 'https://lavallette.org/forms.html' },
    ],
  },
  {
    name: 'Point Pleasant Beach',
    href: '/point-pleasant-airbnb-management',
    jurisdiction: 'Borough of Point Pleasant Beach',
    minStay:
      'Ordinance 2024-32B: short-term rentals under one month are prohibited from October 1 through May 14. Seasonal stays of seven days or more are permitted from May 15 through September 30, unless an owner-occupied multiunit exception applies.',
    permit:
      'A rental certificate of occupancy, rental license, and inspection are required prior to occupancy or advertising. Seasonal licenses expire December 31 of the year issued.',
    insurance:
      'Ordinance 2024-08 implements P.L. 2022, c. 92. Rental owners must carry at least $500,000 in liability coverage and register the certificate of insurance with the Borough.',
    sources: [
      { label: 'Point Pleasant Beach Rental Properties', href: 'https://www.pointpleasantbeach.org/168/Rental-Properties' },
      {
        label: 'Ordinance 2024-32B',
        href: 'https://www.pointpleasantbeach.org/DocumentCenter/View/519/Ordinance-2024-32B-Amending-Section-13-14-Duration-of-Rentals-Version-B---ADOPTED-121824',
      },
      {
        label: 'Ordinance 2024-08',
        href: 'https://www.pointpleasantbeach.org/DocumentCenter/View/353/Ordinance-2024-08-Amend-Ch-5---Licenses-General-ADOPTED-5724',
      },
    ],
  },
  {
    name: 'Toms River',
    href: '/toms-river-airbnb-management',
    jurisdiction: 'Township of Toms River, including mainland neighborhoods',
    minStay:
      'Mainland Toms River: 30-day minimum year-round. Barrier island neighborhoods such as Ortley Beach and Normandy Beach: stays of two days or more from April 1 through November 30; 30 days or more from December 1 through March 31.',
    permit:
      'Register and obtain a Rental Certificate of Inspection through the online SDL Portal before leasing, occupying, or advertising. The registration number must appear on advertisements. Seasonal island rentals are inspected annually on or before April 30.',
    insurance:
      'Annual P.L. 2022, c. 92 liability insurance registration of at least $500,000 is due on or before January 1.',
    sources: [
      { label: 'Township Code Article II: Rental Properties', href: 'https://ecode360.com/12009732' },
      { label: 'Township Code Article VI: Short-Term Rentals', href: 'https://ecode360.com/32714921' },
      { label: 'Toms River Property Maintenance / Rental Applications', href: 'https://www.tomsrivertownship.com/177' },
      { label: 'Rental Inspection Guidelines', href: 'https://tomsrivertownship.com/DocumentCenter/View/10565/Rental-Inspection-Guidelines' },
    ],
  },
  {
    name: 'Ortley Beach',
    href: '/ortley-beach-airbnb-management',
    jurisdiction: 'Toms River Township barrier island neighborhood',
    minStay:
      'Ortley Beach follows the Toms River barrier island exception: minimum stays of two days from April 1 through November 30, and 30 days or more from December 1 through March 31.',
    permit:
      'Use the Toms River SDL Portal, Rental Certificate of Inspection, and advertising rules. Seasonal certificates are valid April 1 through November 30 on the barrier island.',
    insurance:
      'Same Toms River P.L. 2022, c. 92 annual insurance registration as other Township rentals.',
    sources: [
      { label: 'Township Code Article II: Rental Properties', href: 'https://ecode360.com/12009732' },
      { label: 'Toms River Property Maintenance / Rental Applications', href: 'https://www.tomsrivertownship.com/177' },
    ],
  },
  {
    name: 'Seaside Park',
    href: '/seaside-park-airbnb-management',
    jurisdiction: 'Borough of Seaside Park',
    minStay:
      'Chapter 364 requires a rental permit regardless of term. Summer seasonal permits cover April 15 to October 15. Annual permits cover other periods. The cited Borough sources do not set a separate short-term minimum-stay ordinance.',
    permit:
      'Obtain a summer seasonal or annual rental permit and inspection before occupancy. Summer fees step up after May 1 and June 1. Annual fees step up after March 1 and April 1. Schedule inspections at least two weeks in advance. Reinspection is $50.',
    insurance:
      'The Borough rental packet requires a liability insurance declaration page under P.L. 2022, c. 92, generally $500,000 for rental units.',
    sources: [
      { label: 'Borough Code Chapter 364 Article I: Rental Permits', href: 'https://ecode360.com/15481482' },
      { label: 'Ordinance 2025-04', href: 'https://ecode360.com/SE0265/laws/LF2302694.pdf' },
      { label: 'Seaside Park Code Enforcement', href: 'https://www.seasideparknj.org/departments/code_enforcement.php' },
    ],
  },
];

export const STR_LAW_FAQS = [
  {
    question: 'Which Jersey Shore towns does this STR ordinance guide cover?',
    answer:
      'This guide covers Seaside Heights, Lavallette, Point Pleasant Beach, Toms River, Ortley Beach, and Seaside Park. Each town hub links to official municipal sources. Ortley Beach is part of Toms River Township, so it follows Township rules rather than a separate borough code.',
  },
  {
    question: 'What is the Point Pleasant Beach short-term rental minimum stay?',
    answer:
      'Ordinance 2024-32B permits seasonal short-term stays of seven days or more from May 15 through September 30. From October 1 through May 14, stays under one month are prohibited unless an owner-occupied multiunit exception applies.',
  },
  {
    question: 'How do Toms River mainland and barrier island rental rules differ?',
    answer:
      'Mainland Toms River prohibits rentals shorter than 30 days year-round. On the barrier island, including Ortley Beach and Normandy Beach, minimum rentals of two days are permitted from April 1 through November 30. From December 1 through March 31, island stays must be 30 days or longer.',
  },
  {
    question: 'Does Seaside Park have a short-term rental minimum stay?',
    answer:
      'The cited Seaside Park sources require a rental permit regardless of term and separate summer seasonal and annual permits. Those sources do not set a dedicated short-term minimum-stay ordinance. Confirm current rules with Seaside Park Code Enforcement before you advertise.',
  },
  {
    question: 'What is New Jersey P.L. 2022, c. 92?',
    answer:
      'P.L. 2022, c. 92 requires rental-unit owners to maintain liability insurance, generally at least $500,000 for combined property damage and bodily injury, and to register the certificate of insurance with the municipality. Owner-occupied multifamily homes of four or fewer units are generally subject to a $300,000 minimum. Filing dates and portals vary by town.',
  },
  {
    question: 'Do I need a permit before I advertise a Jersey Shore rental?',
    answer:
      'In several covered towns, yes. Seaside Heights requires a Borough STR license before renting or advertising. Point Pleasant Beach requires the rental license and inspection prior to occupancy or advertising. Toms River prohibits advertising a rental unit that is not registered and certified. Confirm the rule for the town that governs the address.',
  },
  {
    question: 'Where should owners verify current fees and inspection calendars?',
    answer:
      'Use the official municipal links on this page and on each town hub. Fees, inspection windows, and forms change. This guide is a working summary for owners, not legal advice, and it is not a substitute for the current ordinance or a conversation with the local code office.',
  },
  {
    question: 'How can Suite Capacity help with Jersey Shore rental compliance?',
    answer:
      'Suite Capacity manages listing, pricing, guest operations, turnovers, and local coordination for owners in the covered towns. Request a free revenue audit and book a discovery call to review the property, the town rules, and the seasonal calendar.',
  },
];
