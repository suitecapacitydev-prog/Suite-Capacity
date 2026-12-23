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
  {
    name: 'Long Beach Island',
    href: '/long-beach-island-airbnb-management',
    jurisdiction: 'Six LBI municipalities; Long Beach Township is the largest',
    minStay:
      'Long Beach Island spans Barnegat Light, Harvey Cedars, Surf City, Ship Bottom, Long Beach Township, and Beach Haven. Each municipality keeps its own rental rules. Confirm the town that governs the address. This summary details Long Beach Township.',
    permit:
      'Long Beach Township’s 2026 Business / Rental Registration is due by March 31. The form lists a $125 rental fee before March 31, a $250 fee after March 31, and a $100 insurance filing fee. The Township Construction and Zoning page points owners to the Ocean County Fire Marshal’s Fire Code for Residential Rental Properties.',
    insurance:
      'Township Chapter 104 requires at least $500,000 in liability coverage, or $300,000 for an owner-occupied multifamily home of four or fewer units. File the certificate with the Municipal Clerk within 30 days of issuance or renewal. The filing fee is $100.',
    sources: [
      {
        label: 'Long Beach Township Chapter 104: Business and Rental Insurance Registration',
        href: 'https://ecode360.com/print/LO1479?guid=44870415,44870416,44870419,44870423,44870424,44870425',
      },
      { label: 'Long Beach Township official portal', href: 'https://www.longbeachtownship.com/' },
      {
        label: '2026 Long Beach Township Business / Rental Registration',
        href: 'https://www.longbeachtownship.com/wp-content/uploads/2026/01/2026-Business-Rental-application-1.pdf',
      },
    ],
  },
  {
    name: 'Beach Haven',
    href: '/beach-haven-airbnb-management',
    jurisdiction: 'Borough of Beach Haven, Long Beach Island',
    minStay:
      'Chapter 155, amended in 2026 by Ordinance 2026-4C, defines a seasonal rental as not more than 125 consecutive days and a long-term rental as 126 or more consecutive days by the same tenant.',
    permit:
      'Register with the Borough Clerk prior to occupancy. Seasonal rentals register once a year prior to May 31. Seasonal fees are $35 on or before May 31 and $70 after May 31. Long-term registration is $35 on a tenant change. Unregistered occupancy can bring a $250 to $1,200 penalty. Seasonal fire inspections are due before May 31.',
    insurance:
      'Chapter 155 and the 2026 rental requirements letter require liability insurance proof, generally at least $500,000, filed with registration under P.L. 2022, c. 92.',
    sources: [
      { label: 'Borough Code Chapter 155: Rental Property', href: 'https://ecode360.com/8939023' },
      {
        label: 'Notice of Final Adoption, Ordinance 2026-4C',
        href: 'https://beachhaven-nj.gov/notice-of-final-adoption-2026-4c-rental-property-registration/',
      },
      {
        label: 'Official 2026 Beach Haven Rental Requirements letter',
        href: 'https://beachhaven-nj.gov/wp-content/uploads/2026/03/UPDATED-Letter-about-Rental-Requirements.pdf',
      },
    ],
  },
  {
    name: 'Asbury Park',
    href: '/asbury-park-airbnb-management',
    jurisdiction: 'City of Asbury Park',
    minStay:
      'Article 13-1300 defines a short-term rental as 30 or fewer consecutive days, up to 180 cumulative days in a calendar year. Stays of more than 30 continuous days with the same occupant are not short-term rental property. Short-term rentals are limited to qualifying owner-occupied principal-residence classes.',
    permit:
      'An STR Permit and Certificate of Inspection are required before renting or advertising. The permit is non-transferable. City packets list a $500 initial application, a $100 renewal, and an $85 reinspection. Principal-residence proof includes a NJ ID, 1040 tax return, and a bank statement from the past three months.',
    insurance:
      'The official registration and renewal packets require general liability insurance of at least $500,000 in the owner’s name for the permit period.',
    sources: [
      { label: 'City Code Article 13-1300: Short-Term Rentals', href: 'https://ecode360.com/34671942' },
      {
        label: 'Official Asbury Park STR Registration Process',
        href: 'https://www.cityofasburypark.com/DocumentCenter/View/5833',
      },
      {
        label: 'Official Asbury Park STR Renewal Process',
        href: 'https://www.cityofasburypark.com/DocumentCenter/View/5832',
      },
    ],
  },
  {
    name: 'Belmar',
    href: '/belmar-airbnb-management',
    jurisdiction: 'Borough of Belmar',
    minStay:
      'Chapter 26 Article II requires a Summer Rental License before occupancy of a rental under 175 consecutive days. A Special License is available for short-term rentals of 31 days or less to different tenants during a window of less than 175 days. Article III defines a seasonal rental as less than one year and including any part of May 15 to September 15.',
    permit:
      'Housing Department inspection is required. No temporary or conditional licenses are issued. Maximum occupancy is calculated under PM-405 and posted in the unit. Applications are filed through the SDL Portal. Two substantiated complaints can trigger an Animal House bond, and two convictions in a licensing year can support suspension or revocation.',
    insurance:
      'Confirm current liability insurance filings with Belmar Housing when you apply. New Jersey P.L. 2022, c. 92 generally requires at least $500,000 in rental liability coverage.',
    sources: [
      {
        label: 'Borough Code Chapter 26 Article II: Licensing of Public Accommodations',
        href: 'https://ecode360.com/35397399',
      },
      { label: 'Borough Code Chapter 26 Article III: Rental Property', href: 'https://ecode360.com/35397555' },
      {
        label: 'Belmar Housing: Rental Licenses and SDL Portal filing',
        href: 'https://belmar.com/departments/community-development/housing/property-inspection-rental-sales',
      },
    ],
  },
  {
    name: 'Wildwood',
    href: '/wildwood-airbnb-management',
    jurisdiction: 'City of Wildwood; Wildwood Island also includes North Wildwood, Wildwood Crest, and West Wildwood',
    minStay:
      'City of Wildwood Chapter 22 defines a short-term rental as less than 175 consecutive days, including any tenancy between May 1 and September 30. Confirm rules with the municipality that governs the address.',
    permit:
      'Rental properties must be inspected and licensed annually. A Mercantile / Rental Permit from the City Clerk and Landlord Registration are required. Chapter 23 requires a tenant register filed with the Police Department before occupancy and a Cape May County resident contact person on the mercantile license application.',
    insurance:
      'Confirm current liability insurance filings with the City of Wildwood when you apply for the Rental Permit.',
    sources: [
      {
        label: 'City of Wildwood Chapter 22: Rental Permit Regulations',
        href: 'https://ecode360.com/print/WI2993?guid=34856851',
      },
      {
        label: 'City of Wildwood Chapter 23: Registration of Tenants',
        href: 'https://ecode360.com/34857098',
      },
    ],
  },
  {
    name: 'Ocean City',
    href: '/ocean-city-airbnb-management',
    jurisdiction: 'City of Ocean City',
    minStay:
      'The official rental registration application distinguishes residential seasonal short-term rentals from year-round rentals with a lease period of 175 days or more. Confirm current stay rules with the Licensing Office.',
    permit:
      'Volume I, Section 5-1 requires an annual Mercantile License / Rental Registration for residential rentals. The application cites Municipal Ordinance 5-2. Renewals are invoiced before a June 30 due date. The Licensing Office is at 115 12th Street, 609-399-6111 extension 9701.',
    insurance:
      'The application requires an annual certificate of liability insurance under N.J.S.A. 40A:10A, the insurance rule associated with P.L. 2022, c. 92. One- and two-family residential rentals also need smoke and carbon monoxide alarm certification.',
    sources: [
      { label: 'City of Ocean City Mercantile Licensing FAQ', href: 'https://www.ocnj.us/mercantile' },
      {
        label: 'Official Ocean City Application for Rental Registration',
        href: 'https://www.ocnj.us/media/KnightBuilding/Mercantile%20Licensing/rental-registration.pdf',
      },
    ],
  },
];

export const STR_LAW_FAQS = [
  {
    question: 'Which Jersey Shore towns does this STR ordinance guide cover?',
    answer:
      'This guide covers 12 Jersey Shore markets: Seaside Heights, Lavallette, Point Pleasant Beach, Toms River, Ortley Beach, Seaside Park, Long Beach Island, Beach Haven, Asbury Park, Belmar, Wildwood, and Ocean City. Each town hub links to official municipal sources. Ortley Beach is part of Toms River Township. Long Beach Island spans six municipalities, and Wildwood Island spans four.',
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
  {
    question: 'Does Asbury Park allow short-term rentals in non-owner-occupied homes?',
    answer:
      'Generally no. Asbury Park limits short-term rentals of 30 or fewer consecutive days to qualifying owner-occupied principal-residence classes, capped at 180 cumulative days a year. Non-owner-occupied investment properties should plan around stays of more than 30 continuous days unless the City confirms a current exemption.',
  },
  {
    question: 'Are Long Beach Island rental rules the same in every town?',
    answer:
      'No. LBI spans Barnegat Light, Harvey Cedars, Surf City, Ship Bottom, Long Beach Township, and Beach Haven. Long Beach Township is the largest jurisdiction. Beach Haven has its own Chapter 155 registration rules, including a May 31 seasonal deadline. Confirm the municipality on the tax bill.',
  },
];
