import type { TownHubContent } from '@/data/town-hubs';
import { townHubRelatedLinks } from '@/data/owner-resources';

export const LONG_BEACH_ISLAND_HUB: TownHubContent = {
  slug: 'long-beach-island-airbnb-management',
  name: 'Long Beach Island',
  townValue: 'Long Beach Island',
  relatedLinks: townHubRelatedLinks('/long-beach-island-airbnb-management'),
  heroEyebrow: 'Long Beach Island Owner Hub',
  heroTitle: 'Vacation rental management built for',
  heroHighlight: 'Long Beach Island.',
  heroLead:
    'Long Beach Island is an 18-mile Ocean County barrier island made of six separate municipalities, each with its own rental rules. Suite Capacity manages listing, pricing, guest operations, turnovers, and the local registration sequence for the town that actually governs the address.',
  positioningTitle: 'How the Long Beach Island rental market actually works',
  positioning: [
    'Long Beach Island, often called LBI, runs from Barnegat Light to Holgate. Guests book the island for beach weeks, bay days, and family houses that can hold more than one generation. The operating problem is that LBI is not one town. The island spans Barnegat Light, Harvey Cedars, Surf City, Ship Bottom, Long Beach Township, and Beach Haven. A house in Brant Beach follows Long Beach Township rules. A house near the south-end downtown may sit in Beach Haven. Owners who copy a neighbor’s checklist without confirming the municipality can file the wrong form with the wrong clerk.',
    'Long Beach Township is the largest jurisdiction on the island. It covers named neighborhoods from Loveladies to Holgate, including North Beach Haven and South Beach Haven. Those names appear on the Township rental registration form. They are Township neighborhoods, not separate boroughs, even when the name sounds like Beach Haven.',
    'Suite Capacity treats LBI as an address-level market. We confirm the municipality first, then build the calendar, guest rules, and paperwork around that town. We do not publish invented nightly rates or occupancy percentages for Long Beach Island.',
  ],
  challengesTitle: 'Owner challenges unique to Long Beach Island',
  challenges: [
    {
      title: 'Six municipalities, six rulebooks',
      body: 'Barnegat Light, Harvey Cedars, Surf City, Ship Bottom, Long Beach Township, and Beach Haven each keep their own rental registration, inspection, and enforcement process. The first operating question is which town hall governs the address.',
    },
    {
      title: 'Long Beach Township is large and neighborhood-based',
      body: 'Long Beach Township covers many named neighborhoods from Loveladies to Holgate. The Township rental form asks owners to mark the neighborhood. Filing as Beach Haven when the parcel is North Beach Haven or South Beach Haven sends the paperwork to the wrong municipality.',
    },
    {
      title: 'Family weeks need turnover discipline',
      body: 'Many LBI guests want a Saturday-to-Saturday house. Cleaning, linens, outdoor showers, beach gear, and inspection-ready condition have to be planned before the first family arrives, especially when summer turns sit close together.',
    },
    {
      title: 'Insurance registration is a Township filing, not a listing note',
      body: 'Long Beach Township Chapter 104 requires rental owners to keep at least $500,000 in liability coverage and to file the certificate with the Municipal Clerk within 30 days of issuance or renewal, with a $100 filing fee. That filing is separate from the annual rental registration.',
    },
    {
      title: 'Smoke and carbon monoxide readiness is part of hosting',
      body: 'The Township Construction and Zoning page points owners to the Ocean County Fire Marshal’s Fire Code for Residential Rental Properties. One- and two-family rentals need working smoke and carbon monoxide protection before guests occupy the house.',
    },
  ],
  ordinanceTitle: 'Long Beach Island rental rules, starting with Long Beach Township',
  ordinanceIntro:
    'The notes below summarize official Long Beach Township sources for owners. They are a working guide, not legal advice. LBI’s other five municipalities keep their own rules. Confirm current requirements with the town that governs the property before you advertise or host. Beach Haven owners should also read the Beach Haven hub.',
  ordinanceFacts: [
    {
      title: 'Confirm the municipality before you file anything',
      body: 'Long Beach Island spans Barnegat Light, Harvey Cedars, Surf City, Ship Bottom, Long Beach Township, and Beach Haven. Each municipality has its own local rules. This hub details Long Beach Township as the largest jurisdiction. A Beach Haven address follows Borough of Beach Haven rules, which are covered on the Beach Haven owner hub.',
    },
    {
      title: 'Annual Long Beach Township rental registration',
      body: 'The 2026 Business / Rental Registration is due by March 31 with a certificate of liability insurance. The form lists $125 before March 31, $250 after March 31, and a $100 insurance filing fee. File with Long Beach Township, 6805 Long Beach Boulevard, Brant Beach.',
    },
    {
      title: 'Chapter 104: P.L. 2022, c. 92 insurance registration',
      body: 'Chapter 104 implements P.L. 2022, c. 92. Rental owners must keep at least $500,000 in liability coverage, or $300,000 for an owner-occupied multifamily home of four or fewer units. File the certificate with the Municipal Clerk within 30 days of issuance or renewal. The filing fee is $100. A violation is subject to a $500 fine.',
    },
    {
      title: 'Ocean County Fire Marshal smoke and CO compliance',
      body: 'The Long Beach Township Construction and Zoning page links owners to the Ocean County Fire Marshal’s Fire Code for Residential Rental Properties. One- and two-family rentals need smoke detectors, carbon monoxide alarms, and a properly mounted fire extinguisher consistent with that county fire code. Confirm the current inspection or certification step with the Township and the Ocean County Fire Marshal before occupancy.',
    },
    {
      title: 'Neighborhood names on the Township form',
      body: 'The 2026 rental registration form lists Long Beach Township neighborhoods from High Bar Harbor and Loveladies through Brant Beach, North Beach Haven, South Beach Haven, and Holgate. Those neighborhood names do not move the parcel into the Borough of Beach Haven.',
    },
  ],
  ordinanceDisclaimer:
    'Verify current Long Beach Township and other LBI municipal requirements before advertising or hosting. Ordinances, fees, inspection calendars, and enforcement practices can change. This page is not legal advice. Rules in Barnegat Light, Harvey Cedars, Surf City, Ship Bottom, and Beach Haven are not the same as Long Beach Township rules.',
  sources: [
    {
      label: 'Long Beach Township Chapter 104: Business and Rental Insurance Registration',
      href: 'https://ecode360.com/print/LO1479?guid=44870415,44870416,44870419,44870423,44870424,44870425',
    },
    {
      label: 'Long Beach Township official portal',
      href: 'https://www.longbeachtownship.com/',
    },
    {
      label: '2026 Long Beach Township Business / Rental Registration',
      href: 'https://www.longbeachtownship.com/wp-content/uploads/2026/01/2026-Business-Rental-application-1.pdf',
    },
    {
      label: 'Long Beach Township Construction and Zoning, including Ocean County Fire Marshal rental fire code',
      href: 'https://www.longbeachtownship.com/construction-zoning/',
    },
  ],
  seasonTitle: 'Peak summer, shoulder season, and winter care',
  seasonIntro:
    'LBI revenue follows the shore calendar and the municipality that governs the house. The useful levers are weekly summer stays, leftover-night fill, shoulder weekends, and off-season property care. We do not publish invented nightly rates or occupancy percentages for Long Beach Island.',
  seasons: [
    {
      title: 'Peak summer: Memorial Day to Labor Day',
      body: 'Family weeks are the backbone of many LBI calendars. Dynamic pricing should still move with remaining inventory, holidays, weather, and causeway traffic, but minimum stays often stay longer than in a boardwalk town. Turnover day needs enough time for a full clean, outdoor reset, and a house that still matches the listing photos.',
    },
    {
      title: 'Shoulder seasons: May, June, September, and October',
      body: 'May and June can mix early seasonal stays with weekend demand. September and October often shift toward shorter family or couple weekends after schools reopen. Pricing and minimum stays should follow that change. Registration and insurance filings should already be current before those early-season stays begin.',
    },
    {
      title: 'Off-season care and flexible mid-term stays',
      body: 'Winter work is about protecting a coastal house: heat, plumbing, storm readiness, dune access, exterior checks, and moisture control. Some owners consider mid-term stays when those stays fit the governing town’s rules and the owner’s goals. Off-season use should never replace summer registration, insurance filing, and detector readiness.',
    },
  ],
  servicesTitle: 'What Suite Capacity handles on Long Beach Island',
  services: [
    {
      title: 'Municipality-first launch',
      body: 'We confirm whether the address sits in Long Beach Township, Beach Haven, or another LBI borough, then sequence listing work around that town’s registration and insurance filings.',
    },
    {
      title: 'Family-stay operations',
      body: 'House rules, check-in, and turnover standards are set for guests who often stay a week and expect a complete island home, including outdoor showers, beach gear, and parking notes.',
    },
    {
      title: 'Insurance and detector readiness',
      body: 'We help Long Beach Township owners keep the Chapter 104 insurance filing, annual rental registration, and smoke and carbon monoxide readiness on the operating checklist.',
    },
    {
      title: 'Local turns and storm-aware care',
      body: 'Cleaning, inspections, restocking, and maintenance coordination are planned for barrier-island wear, summer turnover pace, and off-season vacancy.',
    },
  ],
  faqs: [
    {
      question: 'Is Long Beach Island one town for rental rules?',
      answer:
        'No. LBI spans Barnegat Light, Harvey Cedars, Surf City, Ship Bottom, Long Beach Township, and Beach Haven. Each town has its own rules. Confirm the municipality before you register or advertise.',
    },
    {
      question: 'Why does this LBI hub focus on Long Beach Township?',
      answer:
        'Long Beach Township is the largest jurisdiction and covers neighborhoods from Loveladies to Holgate. Other LBI towns, including Beach Haven, keep separate codes.',
    },
    {
      question: 'What insurance filing does Long Beach Township require?',
      answer:
        'Chapter 104 requires at least $500,000 in liability coverage, or $300,000 for a qualifying owner-occupied multifamily home, filed with the Municipal Clerk within 30 days of issuance or renewal. The filing fee is $100.',
    },
    {
      question: 'When is Long Beach Township rental registration due?',
      answer:
        'The 2026 form says new or renewal applications are due by March 31. It lists $125 before March 31, $250 after March 31, and a $100 insurance filing fee. Confirm current fees with the Township.',
    },
    {
      question: 'Do North Beach Haven and South Beach Haven follow Beach Haven Borough rules?',
      answer:
        'No. North Beach Haven and South Beach Haven are Long Beach Township neighborhoods. A Beach Haven Borough address is a different municipality.',
    },
    {
      question: 'What smoke and carbon monoxide rules apply to Long Beach Township rentals?',
      answer:
        'The Township points owners to the Ocean County Fire Marshal’s Fire Code for Residential Rental Properties. One- and two-family rentals need working smoke and carbon monoxide protection before occupancy.',
    },
    {
      question: 'Where should Beach Haven owners start?',
      answer:
        'Beach Haven is a separate LBI borough with its own Chapter 155 rules, including a May 31 seasonal registration deadline. Open the Beach Haven owner hub for those details.',
    },
    {
      question: 'How does Suite Capacity help Long Beach Island owners?',
      answer:
        'Suite Capacity manages listing, pricing, screening, turnovers, and local coordination for Long Beach Island vacation rentals, starting with the municipality that governs the address.',
    },
  ],
};

export const BEACH_HAVEN_HUB: TownHubContent = {
  slug: 'beach-haven-airbnb-management',
  name: 'Beach Haven',
  townValue: 'Beach Haven',
  relatedLinks: townHubRelatedLinks('/beach-haven-airbnb-management'),
  heroEyebrow: 'Beach Haven Owner Hub',
  heroTitle: 'Short-term rental management for',
  heroHighlight: 'Beach Haven.',
  heroLead:
    'Beach Haven is the walkable historic resort district at the south end of Long Beach Island, often called the Queen City. Suite Capacity manages listing, pricing, guest screening, turnovers, and the Borough’s 2026 rental registration sequence so owners can host inside local rules.',
  positioningTitle: 'How the Beach Haven rental market actually works',
  positioning: [
    'Beach Haven sits on Long Beach Island, and it is still its own borough. Guests come for the beach, the bay, Centre Street, and a downtown they can walk. Homes near the historic district often draw families who want restaurants and the beach without driving for every meal. That mix is different from a Long Beach Township neighborhood that happens to have Beach Haven in its name.',
    'Borough Code Chapter 155, amended in 2026 by Ordinance 2026-4C and Ordinance 2026-10C, requires rental registration with the Borough Clerk. Seasonal rentals register once a year before May 31. Long-term rentals of 126 or more consecutive days register on a tenant change. Unregistered occupancy can bring a $250 to $1,200 penalty.',
    'Suite Capacity positions Beach Haven homes for summer family weeks, walkable downtown stays, and shoulder weekends. Occupancy posting, fire-safety inspection, insurance proof, and guest messaging sit inside the operating plan. We do not publish invented nightly rates or occupancy percentages for Beach Haven.',
  ],
  challengesTitle: 'Owner challenges unique to Beach Haven',
  challenges: [
    {
      title: 'Beach Haven is not Long Beach Township',
      body: 'The Borough of Beach Haven has its own code, clerk, and 2026 rental amendments. North Beach Haven and South Beach Haven are Long Beach Township neighborhoods. Confirm the municipality on the tax bill before you file.',
    },
    {
      title: 'May 31 is a seasonal registration deadline',
      body: 'Chapter 155 requires seasonal rentals to register one time annually prior to May 31. The fee is $35 on or before May 31 and $70 after May 31. Waiting until the first guest arrives is already late.',
    },
    {
      title: 'Walkable downtown demand still needs house rules',
      body: 'Centre Street and beach access can support summer demand, and they also bring parking pressure, trash, and neighbor complaints. Occupancy, parking, and quiet hours have to match a residential borough block.',
    },
    {
      title: 'Occupancy posting is a Borough requirement',
      body: 'Chapter 155 requires a posted register with the owner name, maximum occupancy, sleeping accommodations, and deck or porch limits. Police and code officials may demand to inspect that register.',
    },
    {
      title: 'Fire inspection and insurance travel with registration',
      body: 'The 2026 letter and Chapter 155 require a current fire-safety certificate, liability insurance proof, and landlord registration. Seasonal fire inspections must be done before May 31.',
    },
  ],
  ordinanceTitle: 'Beach Haven rental registration and ordinance guide',
  ordinanceIntro:
    'The notes below summarize official Borough of Beach Haven sources for owners. They are a working guide, not legal advice. Confirm current requirements with Beach Haven before you advertise or host. For island-wide context, also read the Long Beach Island hub.',
  ordinanceFacts: [
    {
      title: 'Seasonal and long-term definitions',
      body: 'Chapter 155, amended March 9, 2026 by Ordinance 2026-4C, defines a long-term rental as 126 or more consecutive days by the same tenant and a seasonal rental as not more than 125 consecutive days. Register with the Borough Clerk before occupancy, on a long-term tenant change, and once a year prior to May 31 for seasonal rentals.',
    },
    {
      title: 'Registration fees and unregistered occupancy',
      body: 'Long-term registration is $35. Seasonal registration is $35 on or before May 31 and $70 after May 31. Each unit needs its own application, even on the same block and lot. Occupying an unregistered rental property carries a penalty of not less than $250 and not more than $1,200.',
    },
    {
      title: 'Documents required with registration',
      body: 'Ordinance 2026-10C, adopted July 13, 2026, requires proof of insurance, a current-year CSACMAPFEC certificate issued by the Borough, and a completed Landlord Registration form except for owner-occupied premises with not more than two rental units. Liability coverage is at least $500,000, or $300,000 for an owner-occupied multifamily home of four or fewer units. The Clerk issues a certificate of registration after the documents are filed.',
    },
    {
      title: '2026 rental requirements letter',
      body: 'The 2026 letter tells owners to register yearly, submit fire inspection certification, and file annual liability insurance proof under P.L. 2022, c. 92. Seasonal rentals must be inspected before May 31. Lead-safe exemptions include post-1978 dwellings and single- and two-family seasonal rentals of less than six months. That exemption does not extend to seasonal rentals with three or more units.',
    },
    {
      title: 'Occupancy limits, posting, and disorderly conduct',
      body: 'Chapter 155 sets sleeping-room area rules, living-space tables, and a deck occupancy limit of one person per nine square feet. Owners must post the required register. If two substantiated disorderly-conduct complaints occur in a twenty-four-month period, the Borough may require a bond of $500 to $5,000.',
    },
  ],
  ordinanceDisclaimer:
    'Verify current Beach Haven requirements with the Borough before advertising or hosting. Ordinances, fees, inspection calendars, and enforcement practices can change. This page is not legal advice. Beach Haven rules are not Long Beach Township rules.',
  sources: [
    {
      label: 'Borough Code Chapter 155: Rental Property',
      href: 'https://ecode360.com/8939023',
    },
    {
      label: 'Notice of Final Adoption, Ordinance 2026-4C',
      href: 'https://beachhaven-nj.gov/notice-of-final-adoption-2026-4c-rental-property-registration/',
    },
    {
      label: 'Official 2026 Beach Haven Rental Requirements letter',
      href: 'https://beachhaven-nj.gov/wp-content/uploads/2026/03/UPDATED-Letter-about-Rental-Requirements.pdf',
    },
  ],
  seasonTitle: 'Peak summer, shoulder season, and winter care',
  seasonIntro:
    'Beach Haven revenue follows the shore calendar and the Borough’s May 31 registration date. The useful levers are weekly summer stays, walkable downtown demand, leftover-night fill, and off-season property care. We do not publish invented nightly rates or occupancy percentages for Beach Haven.',
  seasons: [
    {
      title: 'Peak summer: Memorial Day to Labor Day',
      body: 'Family weeks and walkable downtown stays carry many Beach Haven calendars. Dynamic pricing should still move with remaining inventory, holidays, weather, and event weekends, but minimum stays often stay longer than a two-night boardwalk pattern. Turnover day needs time for a full clean, outdoor reset, and a posted occupancy register that still matches the house.',
    },
    {
      title: 'Shoulder seasons: May, June, September, and October',
      body: 'May is also registration season. Seasonal rentals must be registered and fire-inspected before May 31, so early-season advertising has to wait on Borough paperwork. June still carries family demand. September and October often shift toward shorter weekends after schools reopen. The home still needs to feel finished, because shoulder guests compare Beach Haven with quieter weeks on the same island.',
    },
    {
      title: 'Off-season care and flexible mid-term stays',
      body: 'Winter work is about protecting a coastal borough house: heat, plumbing, storm readiness, exterior checks, and moisture control. Long-term rentals of 126 or more consecutive days follow the tenant-change registration path rather than the May 31 seasonal path. Off-season use should never replace insurance proof, landlord registration, or detector readiness.',
    },
  ],
  servicesTitle: 'What Suite Capacity handles in Beach Haven',
  services: [
    {
      title: 'Borough-aware launch',
      body: 'We help owners sequence listing work around Beach Haven registration, the May 31 seasonal deadline, fire-safety inspection, and insurance proof so the home is not occupied before the Borough process is underway.',
    },
    {
      title: 'Walkable-town guest operations',
      body: 'House rules, check-in, parking notes, and occupancy communication are set for a historic downtown borough where guests often walk to the beach and Centre Street.',
    },
    {
      title: 'Occupancy posting and screening',
      body: 'Guest communication covers the posted maximum occupancy, deck limits, parking, and quiet hours so the stay fits Chapter 155 and the block.',
    },
    {
      title: 'Local turns and property care',
      body: 'Cleaning, inspections, restocking, and maintenance coordination are planned for island wear, summer turnover pace, and off-season vacancy.',
    },
  ],
  faqs: [
    {
      question: 'Is Beach Haven the same as Long Beach Island for rental rules?',
      answer:
        'Beach Haven is on Long Beach Island, and it is a separate borough. LBI spans six municipalities. Beach Haven follows Borough Code Chapter 155. Long Beach Township, including North Beach Haven and South Beach Haven, follows Township rules. Confirm the municipality before you register.',
    },
    {
      question: 'When must a Beach Haven seasonal rental register?',
      answer:
        'Chapter 155 requires seasonal rentals to register with the Borough Clerk one time annually prior to May 31. The seasonal fee is $35 on or before May 31 and $70 after May 31. Confirm the current deadline and fee with the Borough before you advertise.',
    },
    {
      question: 'How does Beach Haven define a seasonal rental?',
      answer:
        'After Ordinance 2026-4C, a seasonal rental is a dwelling rented for not more than 125 consecutive days. A long-term rental is 126 or more consecutive days by the same tenant. Long-term registration is $35 and is required on a tenant change.',
    },
    {
      question: 'What happens if a Beach Haven rental is occupied without registration?',
      answer:
        'Chapter 155 sets a penalty of not less than $250 and not more than $1,200 for any rental property occupied but not registered as required. Owners should complete registration before occupancy.',
    },
    {
      question: 'What documents does Beach Haven require with rental registration?',
      answer:
        'Chapter 155, as amended by Ordinance 2026-10C, requires proof of liability insurance, a current CSACMAPFEC fire-safety certificate, and a Landlord Registration form except for qualifying owner-occupied premises. The Borough’s 2026 letter also covers annual insurance filing under P.L. 2022, c. 92.',
    },
    {
      question: 'When must a Beach Haven seasonal rental complete the fire inspection?',
      answer:
        'The 2026 letter states that seasonal rentals must be inspected before May 31 and long-term rentals must be inspected prior to a tenant change.',
    },
    {
      question: 'Are Beach Haven seasonal rentals exempt from lead-safe inspection?',
      answer:
        'The 2026 letter lists exemptions for dwellings built in or after 1978 and for single- and two-family seasonal rentals of less than six months without consecutive renewals. That exemption does not extend to seasonal rentals with three or more units.',
    },
    {
      question: 'How does Suite Capacity help Beach Haven owners?',
      answer:
        'Suite Capacity manages listing, pricing, guest communication, screening, turnovers, and local coordination for Beach Haven vacation rentals. Owners can open the Long Beach Island hub for island context, request a free revenue audit, and book a discovery call.',
    },
  ],
};

export const ASBURY_PARK_HUB: TownHubContent = {
  slug: 'asbury-park-airbnb-management',
  name: 'Asbury Park',
  townValue: 'Asbury Park',
  relatedLinks: townHubRelatedLinks('/asbury-park-airbnb-management'),
  heroEyebrow: 'Asbury Park Owner Hub',
  heroTitle: 'Short-term rental management that follows',
  heroHighlight: 'Asbury Park rules.',
  heroLead:
    'Asbury Park allows short-term rentals of 30 or fewer consecutive days only in qualifying owner-occupied principal-residence classes, capped at 180 days a year. Suite Capacity helps qualifying owners stay compliant and helps other owners plan 31-day or longer stays.',
  positioningTitle: 'How the Asbury Park rental market actually works',
  positioning: [
    'Asbury Park is a Monmouth County beach city with a boardwalk and a year-round residential core. Guests come for the beach, events, and a walkable city stay. That demand does not override Article 13-1300, amended by Ordinance 2024-14, which defines a short-term rental as 30 or fewer consecutive days, up to 180 cumulative days a year, as an accessory use of a principal residence.',
    'The City permits short-term rentals only in listed owner-occupied principal-residence classes, including qualifying condominiums, single-family homes, and limited units in owner-occupied two-family or multifamily buildings. A non-owner-occupied investment house is not a qualifying short-term rental unless a narrow 2017 Summer Rental License exemption still applies to that same owner.',
    'If the owner qualifies, Suite Capacity helps sequence the STR Permit and Certificate of Inspection, principal-residence documents, insurance, advertising rules, and the 180-day cap. If the owner does not qualify, we plan around stays of more than 30 continuous days, which the ordinance excludes from the short-term rental definition.',
    'We do not publish invented nightly rates or occupancy percentages for Asbury Park.',
  ],
  challengesTitle: 'Owner challenges unique to Asbury Park',
  challenges: [
    {
      title: 'Owner-occupied principal residence is the STR gate',
      body: 'Short-term rentals of 30 or fewer consecutive days are limited to qualifying owner-occupied principal-residence classes. A second home or investor property generally cannot be advertised as a weekend Airbnb.',
    },
    {
      title: 'The 180-day annual cap is cumulative',
      body: 'Even a qualifying owner-occupant may host short-term stays only up to 180 days in a calendar year. Calendar tracking is an operating requirement, not a suggestion.',
    },
    {
      title: 'Permit and inspection come before advertising',
      body: 'The City requires an STR Permit and Certificate of Inspection before renting or advertising. The permit is non-transferable and expires on a change of ownership. The listing must show the permit number.',
    },
    {
      title: 'Non-owner-occupied homes need a 31-day plan',
      body: 'Dwelling units rented to the same occupant for more than 30 continuous days are not short-term rental property under the ordinance. Investment owners should plan furnished or seasonal stays of 31 days or longer rather than weekend STR nights.',
    },
    {
      title: 'Principal-residence proof is documentary',
      body: 'The City’s registration and renewal packets ask for a current NJ driver’s license or ID, the front page of the most recent federal 1040 showing the legal address, and a bank statement from the past three months showing that address.',
    },
  ],
  ordinanceTitle: 'Asbury Park short-term rental ordinance guide',
  ordinanceIntro:
    'The notes below summarize official City of Asbury Park sources for owners. They are a working guide, not legal advice. Confirm current requirements with Asbury Park before you advertise or host. This page is written to be accurate about the owner-occupied rule.',
  ordinanceFacts: [
    {
      title: 'What counts as a short-term rental',
      body: 'Article 13-1300, amended by Ordinance 2024-14, defines a short-term rental as the accessory use of a dwelling for occupancy by someone other than the owner or permanent resident for 30 or fewer consecutive days, up to a cumulative total of 180 days in a calendar year. Dwelling units rented to the same occupant for more than 30 continuous days are not short-term rental property.',
    },
    {
      title: 'Qualifying owner-occupied classes only',
      body: 'Permitted classes include qualifying condominiums, single-family homes identified as a principal residence, limited units in owner-occupied two-family or multifamily buildings, and not more than two bedrooms in an owner-occupied single-family home. A single-family home that no owner identifies as a principal residence is prohibited as a short-term rental.',
    },
    {
      title: 'Permit, inspection, fees, and advertising',
      body: 'Owners must obtain an STR Permit and Certificate of Inspection before renting or advertising. The permit is valid for one year and may not be transferred or assigned. The City registration packet lists a $500 initial application. The renewal packet lists a $100 renewal and an $85 reinspection. Advertising before the permit is issued is a violation, and the permit number must appear on web listings.',
    },
    {
      title: 'Principal residence documents and insurance',
      body: 'Principal residence requires the owner to spend the majority of non-working time there and to show the address on a NJ ID, the most recent federal 1040, and a bank statement from the past three months. City packets require at least $500,000 in general liability insurance in the owner’s name, plus proof of ownership and zoning confirmation.',
    },
    {
      title: '2017 Summer Rental License exemption',
      body: 'A narrow exemption can apply if the same owner received a valid 2017 Summer Rental License. It does not run with the land, and it can end if the permit lapses, is revoked, or the property is sold.',
    },
    {
      title: 'Operating rules for permitted STRs',
      body: 'Permitted STRs need a responsible party reachable 24 hours a day, a limit of one vehicle per two occupants, a primary occupant 21 or older, and occupancy reporting. Condo applications need an association approval letter.',
    },
  ],
  ordinanceDisclaimer:
    'Verify current Asbury Park requirements with the City before advertising or hosting. Ordinances, fees, inspection calendars, and enforcement practices can change. This page is not legal advice. Non-owner-occupied properties should not be marketed as short-term rentals unless the City confirms a current exemption.',
  sources: [
    {
      label: 'City Code Article 13-1300: Short-Term Rentals',
      href: 'https://ecode360.com/34671942',
    },
    {
      label: 'Official Asbury Park STR Registration Process',
      href: 'https://www.cityofasburypark.com/DocumentCenter/View/5833',
    },
    {
      label: 'Official Asbury Park STR Renewal Process',
      href: 'https://www.cityofasburypark.com/DocumentCenter/View/5832',
    },
  ],
  seasonTitle: 'Peak summer, shoulder season, and the 31-day path',
  seasonIntro:
    'The legal path depends on whether the property is a qualifying owner-occupied short-term rental or a non-owner-occupied home planned around stays longer than 30 days. We do not publish invented nightly rates or occupancy percentages for Asbury Park.',
  seasons: [
    {
      title: 'Qualifying owner-occupied STRs in peak summer',
      body: 'A permitted owner-occupant can host short-term guests in summer, subject to the 30-day consecutive limit and the 180-day annual cap. Dynamic pricing can still move with weekends, events, and remaining legal nights, but the calendar cannot exceed the cap. Guest screening, parking limits, and the 21-or-older primary occupant rule belong in the operating plan.',
    },
    {
      title: 'Shoulder season for permitted STRs',
      body: 'Spring and fall can still draw weekend and event demand. The same permit, inspection, and day-count rules apply. Shoulder stays count toward the 180-day annual total.',
    },
    {
      title: 'Non-owner-occupied homes: 31-day or longer stays',
      body: 'If the property is not a qualifying principal residence, the compliant revenue path is stays of more than 30 continuous days. That can include furnished monthly stays, seasonal 31-day bookings, and longer winter occupancy. Listing copy, minimum stays, and inquiry handling have to refuse weekend STR requests.',
    },
    {
      title: 'Off-season care',
      body: 'Winter work includes heat, leak checks, storm readiness, and a clean interior. A permitted STR still needs a current permit. A 31-day furnished home still needs screening and honest advertising.',
    },
  ],
  servicesTitle: 'What Suite Capacity handles in Asbury Park',
  services: [
    {
      title: 'Eligibility-first launch',
      body: 'We start with the owner-occupied principal-residence test. Qualifying owners get a permit-aware launch. Non-qualifying owners get a 31-day or longer furnished and seasonal plan.',
    },
    {
      title: 'Permit, inspection, and listing compliance',
      body: 'For permitted STRs, we sequence the STR Permit, Certificate of Inspection, insurance, and listing copy so the home is not advertised before the City process is complete.',
    },
    {
      title: 'Day-count and guest rules',
      body: 'Qualifying STRs are operated inside the 30-day consecutive limit, the 180-day annual cap, parking limits, and the 21-or-older primary occupant rule.',
    },
    {
      title: 'Mid-term operations for investment homes',
      body: 'Non-owner-occupied owners get calendar design, screening, and guest communication built around stays longer than 30 days, with local turns and property care between those stays.',
    },
  ],
  faqs: [
    {
      question: 'Can I run a weekend Airbnb in an Asbury Park investment property?',
      answer:
        'Generally no. Short-term rentals of 30 or fewer consecutive days are limited to qualifying owner-occupied principal-residence classes, unless a narrow 2017 exemption still applies to that same owner. Investment properties should plan around stays of more than 30 continuous days.',
    },
    {
      question: 'How does Asbury Park define a short-term rental?',
      answer:
        'A short-term rental is occupancy by someone other than the owner or permanent resident for 30 or fewer consecutive days, up to 180 cumulative days a year. A stay of more than 30 continuous days is not short-term rental property.',
    },
    {
      question: 'What is the Asbury Park 180-day cap?',
      answer:
        'A qualifying short-term rental may operate only up to 180 cumulative days in a calendar year. Confirm the current cap with the City before you advertise.',
    },
    {
      question: 'Do I need an Asbury Park STR permit before I advertise?',
      answer:
        'Yes. An STR Permit and Certificate of Inspection are required before renting or advertising. The permit is non-transferable. Packets list a $500 initial fee, a $100 renewal, and an $85 reinspection.',
    },
    {
      question: 'What documents prove principal residence in Asbury Park?',
      answer:
        'The packets ask for a current NJ driver’s license or ID, the front page of the most recent federal 1040, and a bank statement from the past three months, all showing the legal address.',
    },
    {
      question: 'What insurance does Asbury Park require for an STR permit?',
      answer:
        'The official packets require general liability insurance of at least $500,000 in the owner’s name for the permit period.',
    },
    {
      question: 'How can a non-owner-occupied Asbury Park owner still earn rental income?',
      answer:
        'Stays of more than 30 continuous days are outside the short-term rental definition. Suite Capacity helps those owners design 31-day or longer furnished and seasonal stays without offering prohibited weekend STR nights.',
    },
    {
      question: 'How does Suite Capacity help Asbury Park owners?',
      answer:
        'Suite Capacity helps qualifying owner-occupants stay inside the STR permit and day-count rules, and helps non-owner-occupied owners plan compliant 31-day or longer stays. Request a free revenue audit to review the property.',
    },
  ],
};

export const BELMAR_HUB: TownHubContent = {
  slug: 'belmar-airbnb-management',
  name: 'Belmar',
  townValue: 'Belmar',
  relatedLinks: townHubRelatedLinks('/belmar-airbnb-management'),
  heroEyebrow: 'Belmar Owner Hub',
  heroTitle: 'Short-term rental management built for',
  heroHighlight: 'Belmar.',
  heroLead:
    'Belmar is a Monmouth County beach and marina borough with weekend and summer demand from the Shore and from New York commuters. Suite Capacity manages listing, pricing, guest screening, turnovers, and the Summer Rental License sequence so owners can host inside Borough rules.',
  positioningTitle: 'How the Belmar rental market actually works',
  positioning: [
    'Belmar sits on the northern Jersey Shore with an ocean beach, a boardwalk, a marina, and a downtown that fills on summer weekends. Guests include Shore families, weekend groups, and New York-area visitors who can reach the borough without a full vacation week. That mix creates more turnover, parking pressure, and neighbor contact than a Saturday-to-Saturday island market.',
    'Chapter 26 Article II requires a Summer Rental License before occupancy of a dwelling rented for less than 175 consecutive days. Owners who host stays of 31 days or less to different tenants during a window shorter than 175 days may request a Special License for that period. Housing inspection is required, and the Borough does not issue temporary or conditional licenses.',
    'Suite Capacity positions Belmar homes for the stays the license covers: summer weeks, selected weekends under a Special License, and guest communication that matches a residential beach borough. We do not publish invented nightly rates or occupancy percentages for Belmar.',
  ],
  challengesTitle: 'Owner challenges unique to Belmar',
  challenges: [
    {
      title: 'The Summer Rental License comes before occupancy',
      body: 'Chapter 26 requires a Summer Rental License prior to occupancy of a rental under 175 consecutive days. Advertising a weekend stay before the license and inspection are complete puts the owner out of sequence with Borough rules.',
    },
    {
      title: 'Short-term stays may need a Special License',
      body: 'A standard Summer Rental License is tied to a stated lease term of up to 174 days. Owners who intend short-term rentals of 31 days or less to different tenants during a period of less than 175 days may request a Special License for that whole period.',
    },
    {
      title: 'No temporary or conditional licenses',
      body: 'The Borough will not issue a Summer Rental License until the unit has been inspected and found in full compliance. There are no temporary or conditional licenses. A failed inspection delays occupancy.',
    },
    {
      title: 'PM-405 occupancy is calculated and posted',
      body: 'Each Summer Rental License states the maximum occupancy calculated under Section PM-405. That limit applies to tenants and guests. Overcrowding is enforced, and the license must be posted inside the unit.',
    },
    {
      title: 'Weekend and commuter demand raises turnover pressure',
      body: 'Belmar’s beach, marina, and NYC-weekend market can stack shorter stays. Cleaning windows, parking notes, trash, and guest screening have to match that pace and the licensed occupancy.',
    },
  ],
  ordinanceTitle: 'Belmar summer rental license and ordinance guide',
  ordinanceIntro:
    'The notes below summarize official Borough of Belmar sources for owners. They are a working guide, not legal advice. Confirm current requirements with Belmar before you advertise or host.',
  ordinanceFacts: [
    {
      title: 'Summer Rental License and the 175-day line',
      body: 'Chapter 26 Article II requires a Summer Rental License prior to occupancy of a rental under 175 consecutive days by a person with a permanent home elsewhere. Each dwelling unit needs its own license, valid for a stated term of up to 174 days.',
    },
    {
      title: 'Special License for short-term stays',
      body: 'Applicants who intend to use the premises for short-term rentals of 31 days or less to different tenants during a given period of less than 175 days may request a Special License valid for that entire period. A new license is then not required upon a change in tenant identity during that period. A Special License number carries an “S” suffix for that season.',
    },
    {
      title: 'Inspection, no conditional licenses, and SDL Portal filing',
      body: 'No Summer Rental License is issued until the dwelling passes inspection. Temporary or conditional licenses are not issued. The Borough Housing page tells owners to file through the SDL Portal. Completed applications filed before May 1 are inspected within five business days; later applications are inspected within 10 business days.',
    },
    {
      title: 'PM-405 occupancy, posting, and fees listed in Article II',
      body: 'Maximum occupancy is calculated under Section PM-405, stated on the license, and posted in the unit with the Certificate of Inspection and any Borough summer rental poster. Article II lists a $100 Summer Rental License application fee. Confirm current inspection and mercantile fees with the Borough. The Code Official keeps a public list of licensed units and maximum occupancies.',
    },
    {
      title: 'Seasonal rental definition and Animal House bond rules',
      body: 'Chapter 26 Article III defines a seasonal rental as a rental of residential accommodations for less than one year that includes any part of the period from May 15 to September 15. If two substantiated disorderly-conduct complaints occur in a twenty-four-month period, the Borough may require a bond of $500 to $5,000. Two complaint convictions or guilty pleas in one licensing year may be grounds for license suspension or revocation.',
    },
  ],
  ordinanceDisclaimer:
    'Verify current Belmar requirements with the Borough before advertising or hosting. Ordinances, fees, inspection calendars, and enforcement practices can change. This page is not legal advice.',
  sources: [
    {
      label: 'Borough Code Chapter 26 Article II: Licensing of Public Accommodations',
      href: 'https://ecode360.com/35397399',
    },
    {
      label: 'Borough Code Chapter 26 Article III: Rental Property',
      href: 'https://ecode360.com/35397555',
    },
    {
      label: 'Belmar Housing: Rental Licenses and SDL Portal filing',
      href: 'https://belmar.com/departments/community-development/housing/property-inspection-rental-sales',
    },
  ],
  seasonTitle: 'Peak summer, shoulder season, and winter care',
  seasonIntro:
    'Belmar revenue follows the shore calendar, weekend demand, and the Summer Rental License. The useful levers are licensed summer stays, Special License short-term windows, leftover-night fill, and off-season property care. We do not publish invented nightly rates or occupancy percentages for Belmar.',
  seasons: [
    {
      title: 'Peak summer: Memorial Day to Labor Day',
      body: 'Beach, boardwalk, and marina weekends carry much of the summer calendar. Dynamic pricing should move with remaining inventory, holidays, weather, and event weekends. Minimum stays can be shorter than in a weekly island market when a Special License covers short-term stays, but occupancy cannot exceed the PM-405 number on the license.',
    },
    {
      title: 'Shoulder seasons: May, June, September, and October',
      body: 'May is inspection season. Applications filed after May 1 have a longer inspection window. June still carries weekend demand. September includes the May 15 to September 15 seasonal definition in Article III. The license still has to match the stay being offered.',
    },
    {
      title: 'Off-season care and longer stays',
      body: 'Winter work is about protecting a coastal borough house: heat, plumbing, storm readiness, and moisture control. Stays of 175 consecutive days or more sit outside the Summer Rental License definition, but they still need honest advertising and property care. Off-season use should never replace the next season’s inspection and license.',
    },
  ],
  servicesTitle: 'What Suite Capacity handles in Belmar',
  services: [
    {
      title: 'License-aware launch',
      body: 'We help owners sequence listing work around the Summer Rental License, Special License if needed, Housing inspection, and SDL Portal filing so the home is not occupied before the Borough process is complete.',
    },
    {
      title: 'Weekend and summer guest operations',
      body: 'House rules, check-in, parking notes, and occupancy communication are set for a beach and marina borough that draws both weekly families and shorter weekend stays.',
    },
    {
      title: 'PM-405 occupancy discipline',
      body: 'Screening and guest messaging follow the maximum occupancy stated on the license. Posted documents stay in the unit for the season.',
    },
    {
      title: 'Local turns and property care',
      body: 'Cleaning, inspections, restocking, and maintenance coordination are planned for shore wear, weekend turnover pace, and off-season vacancy.',
    },
  ],
  faqs: [
    {
      question: 'Do I need a Belmar Summer Rental License before guests arrive?',
      answer:
        'Yes. Chapter 26 Article II requires a Summer Rental License prior to occupancy of a dwelling rented for less than 175 consecutive days by a person with a permanent place of residence elsewhere. Confirm the current application steps with Belmar Housing before you host.',
    },
    {
      question: 'What is a Belmar Special License for short-term rentals?',
      answer:
        'Owners who intend short-term rentals of 31 days or less to different tenants during a period of less than 175 days may request a Special License valid for that entire period. A new license is then not required each time the tenant changes during that period.',
    },
    {
      question: 'Does Belmar issue temporary or conditional rental licenses?',
      answer:
        'No. The dwelling must first be inspected and found in full compliance. Chapter 26 states that no temporary or conditional certificates of occupancy or conditional licenses are issued for a Summer Rental License.',
    },
    {
      question: 'How is Belmar maximum occupancy set?',
      answer:
        'Each Summer Rental License states the maximum permitted occupancy calculated under Section PM-405. That number is posted in the unit and applies to tenants and guests. Confirm the calculated occupancy with the Code Official for the specific dwelling.',
    },
    {
      question: 'Where do Belmar owners file a Summer Rental License?',
      answer:
        'The Borough Housing page tells owners to file Winter, Annual, or Summer Rental License applications through the SDL Portal after creating an account and selecting Belmar as the primary town. Confirm the current portal link with the Borough before you file.',
    },
    {
      question: 'How does Belmar define a seasonal rental?',
      answer:
        'Chapter 26 Article III defines a seasonal rental as a rental of residential accommodations for a term of less than one year that includes any part of the period from May 15 to September 15. Confirm the current definition with the Borough.',
    },
    {
      question: 'What are Belmar Animal House bond and license suspension rules?',
      answer:
        'If two substantiated disorderly-conduct complaints occur in a twenty-four-month period, the Borough may require a bond of $500 to $5,000. Two complaint convictions or guilty pleas in one licensing year may be grounds for suspension or revocation of the license.',
    },
    {
      question: 'How does Suite Capacity help Belmar owners?',
      answer:
        'Suite Capacity manages listing, pricing, screening, turnovers, and license-aware calendar design for Belmar vacation rentals. Owners can request a free revenue audit and book a discovery call.',
    },
  ],
};

export const WILDWOOD_HUB: TownHubContent = {
  slug: 'wildwood-airbnb-management',
  name: 'Wildwood',
  townValue: 'Wildwood',
  relatedLinks: townHubRelatedLinks('/wildwood-airbnb-management'),
  heroEyebrow: 'Wildwood Owner Hub',
  heroTitle: 'Vacation rental management built for',
  heroHighlight: 'Wildwood.',
  heroLead:
    'Wildwood is a Cape May County boardwalk town with a free-beach family market. Wildwood Island spans four municipalities, each with its own mercantile and rental licensing. Suite Capacity manages listing, pricing, guest operations, turnovers, and City of Wildwood rental permit rules for addresses inside the City.',
  positioningTitle: 'How the Wildwood rental market actually works',
  positioning: [
    'Wildwood is known for a wide free beach, a boardwalk, and family weeks that fill houses from late spring through Labor Day. Guests often want a practical shore stay: parking, beach access, a kitchen, and enough beds for children and grandparents. That family market still produces Saturday turns, trash volume, and occupancy pressure.',
    'Wildwood Island spans the City of Wildwood, North Wildwood, Wildwood Crest, and West Wildwood. Each municipality keeps its own mercantile and rental licensing. This hub details City of Wildwood rules. A North Wildwood or Wildwood Crest address is a different filing, even if guests call the whole island Wildwood.',
    'City of Wildwood Chapter 22 defines a short-term rental as less than 175 consecutive days and includes any tenancy between May 1 and September 30. Rentals must be inspected and licensed annually. Suite Capacity positions City of Wildwood homes for family summer stays and posted occupancy. We do not publish invented nightly rates or occupancy percentages for Wildwood.',
  ],
  challengesTitle: 'Owner challenges unique to Wildwood',
  challenges: [
    {
      title: 'Four municipalities on one island',
      body: 'The City of Wildwood, North Wildwood, Wildwood Crest, and West Wildwood each keep their own mercantile and rental licensing. Confirm the municipality before you apply, advertise, or host.',
    },
    {
      title: 'Short-term rentals include the May 1 to September 30 window',
      body: 'Chapter 22 treats a tenancy of less than 175 consecutive days as a short-term rental and also includes any tenancy between May 1 and September 30. Summer occupancy sits inside that definition even when a stay is longer than a weekend.',
    },
    {
      title: 'Annual inspection and Rental Permit come first',
      body: 'All rental properties must be inspected and licensed annually. No rental unit may be leased or occupied unless a Rental Permit has been issued. Occupancy without a current permit is a violation.',
    },
    {
      title: 'Tenant register and Cape May County contact person',
      body: 'Chapter 23 requires owners to keep a tenant register and to submit a copy to the Police Department before occupancy. The mercantile license contact person must be a Cape May County resident for the term of the rental.',
    },
    {
      title: 'Free-beach family demand still needs occupancy control',
      body: 'Wildwood’s free beach and boardwalk draw families and groups. Posted maximum occupancy, noise rules, and guest screening have to match the licensed unit, not the size of the holiday weekend.',
    },
  ],
  ordinanceTitle: 'City of Wildwood rental permit and ordinance guide',
  ordinanceIntro:
    'The notes below summarize official City of Wildwood sources for owners. They are a working guide, not legal advice. North Wildwood, Wildwood Crest, and West Wildwood keep their own rules. Confirm current requirements with the municipality that governs the property before you advertise or host.',
  ordinanceFacts: [
    {
      title: 'Short-term and seasonal rental definitions',
      body: 'Chapter 22 defines a short-term rental as any lease or tenancy, written or oral, for less than 175 consecutive days where the tenant has a permanent place of residence elsewhere, and it includes any tenancy between May 1 and September 30. A seasonal rental has the same meaning and also encompasses any rental between May 1 and September 30.',
    },
    {
      title: 'Annual inspection, Rental Permit, and Landlord Registration',
      body: 'All rental properties must be inspected and licensed annually and registered under the Landlord Registration Act. No unit may be leased or occupied without a Rental Permit. The unit must pass inspection first. Applications go to the City Clerk. A completed license application also serves as the City’s Landlord Registration filing.',
    },
    {
      title: 'Permit term and occupancy before licensing',
      body: 'The Rental Permit expires on May 1 of the year after it is issued. No person other than the owner may occupy a rental unit until a valid Rental Permit is in the owner’s or agent’s possession. An owner may negotiate a lease before the permit is in hand, but occupancy must wait until the permit is issued. Each day of occupancy in an unlicensed unit is a separate violation.',
    },
    {
      title: 'Chapter 23 tenant registration and contact person',
      body: 'Every owner renting a residential property must keep a register with the names and addresses of all tenants and the owner’s contact information, give a copy to the tenants, and submit a copy to the City of Wildwood Police Department before occupancy. The contact person designated on the mercantile license application must be a resident of Cape May County for the term of the rental and is authorized to receive violation notices.',
    },
    {
      title: 'Occupancy posting and owner responsibility',
      body: 'Chapter 22 requires owners to comply with the maximum occupancy computed for the unit and to post that maximum. Owners are responsible for preventing noise violations and for keeping the property maintained. Resort-house event use is treated as a commercial use and is not a traditional seasonal rental.',
    },
  ],
  ordinanceDisclaimer:
    'Verify current City of Wildwood requirements with the City before advertising or hosting. Ordinances, fees, inspection calendars, and enforcement practices can change. This page is not legal advice. North Wildwood, Wildwood Crest, and West Wildwood rules are not the same as City of Wildwood rules.',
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
  seasonTitle: 'Peak summer, shoulder season, and winter care',
  seasonIntro:
    'Wildwood revenue follows the boardwalk calendar, the free-beach family market, and the City rental permit. The useful levers are summer family stays, leftover-night fill, shoulder weekends, and off-season property care. We do not publish invented nightly rates or occupancy percentages for Wildwood.',
  seasons: [
    {
      title: 'Peak summer: Memorial Day to Labor Day',
      body: 'Family weeks and boardwalk stays carry many Wildwood calendars. Dynamic pricing should still move with remaining inventory, holidays, weather, and event weekends. Minimum stays often follow family travel, while leftover nights still need a plan. The May 1 to September 30 window sits inside the City’s short-term rental definition, so summer stays need a current Rental Permit.',
    },
    {
      title: 'Shoulder seasons: May, June, September, and October',
      body: 'May 1 is both a seasonal marker and the Rental Permit expiration date. June still carries family demand. September and October often shift toward shorter weekends. The tenant register still has to be filed before occupancy.',
    },
    {
      title: 'Off-season care and longer stays',
      body: 'Winter work is about protecting a coastal house: heat, plumbing, storm readiness, and moisture control. A tenancy of 175 consecutive days or more may fall outside the short-term definition, but rental licensing and landlord duties still need confirmation with the City. Off-season use should never replace the next season’s inspection and permit.',
    },
  ],
  servicesTitle: 'What Suite Capacity handles in Wildwood',
  services: [
    {
      title: 'Municipality-first launch',
      body: 'We confirm whether the address sits in the City of Wildwood or another Wildwood Island town, then sequence listing work around that municipality’s rental permit and inspection.',
    },
    {
      title: 'Family boardwalk operations',
      body: 'House rules, check-in, parking notes, and occupancy communication are set for a free-beach family market with Saturday turns and summer volume.',
    },
    {
      title: 'Tenant register and local contact',
      body: 'We help City of Wildwood owners keep the tenant register, Police Department filing, and Cape May County contact-person requirement on the operating checklist.',
    },
    {
      title: 'Local turns and property care',
      body: 'Cleaning, inspections, restocking, and maintenance coordination are planned for shore wear, summer turnover pace, and off-season vacancy.',
    },
  ],
  faqs: [
    {
      question: 'Is Wildwood Island one town for rental licenses?',
      answer:
        'No. Wildwood Island spans the City of Wildwood, North Wildwood, Wildwood Crest, and West Wildwood. Each municipality has its own mercantile and rental licensing. Confirm the town that governs the address before you apply or advertise.',
    },
    {
      question: 'How does the City of Wildwood define a short-term rental?',
      answer:
        'Chapter 22 defines a short-term rental as a lease or tenancy of less than 175 consecutive days where the tenant has a permanent place of residence elsewhere, and it includes any tenancy between May 1 and September 30. Confirm the current definition with the City.',
    },
    {
      question: 'Do City of Wildwood rentals need an annual inspection and Rental Permit?',
      answer:
        'Yes. Chapter 22 requires rental properties to be inspected and licensed annually. No rental unit may be leased or occupied unless a Rental Permit has been issued. The unit must pass inspection before the permit is issued.',
    },
    {
      question: 'When does a City of Wildwood Rental Permit expire?',
      answer:
        'Chapter 22 states that the Rental Permit expires on May 1 of the year subsequent to its issue. Owners should plan inspection and renewal before that date so summer occupancy is not delayed.',
    },
    {
      question: 'What tenant register does Wildwood require?',
      answer:
        'Chapter 23 requires owners to keep a register of tenant names and addresses, give a copy to the tenants, and submit a copy to the City of Wildwood Police Department before occupancy. The register must be available to police and code officials.',
    },
    {
      question: 'Does Wildwood require a Cape May County contact person?',
      answer:
        'Yes. Chapter 23 defines the contact person designated on the mercantile license application as a resident of Cape May County for the term of the rental. That person is authorized to receive violation notices.',
    },
    {
      question: 'Is Landlord Registration required in the City of Wildwood?',
      answer:
        'Chapter 22 requires Landlord Registration with the City Clerk or the State as required. A completed license application serves as the City filing. Confirm current exemptions with the City Clerk.',
    },
    {
      question: 'How does Suite Capacity help Wildwood owners?',
      answer:
        'Suite Capacity manages listing, pricing, screening, turnovers, and local coordination for Wildwood vacation rentals, starting with the municipality that governs the address. Request a free revenue audit to review the property.',
    },
  ],
};

export const OCEAN_CITY_HUB: TownHubContent = {
  slug: 'ocean-city-airbnb-management',
  name: 'Ocean City',
  townValue: 'Ocean City',
  relatedLinks: townHubRelatedLinks('/ocean-city-airbnb-management'),
  heroEyebrow: 'Ocean City Owner Hub',
  heroTitle: 'Vacation rental management built for',
  heroHighlight: 'Ocean City.',
  heroLead:
    'Ocean City presents itself as America’s Greatest Family Resort, with multi-generational weekly summer demand and a quieter shoulder season. Suite Capacity manages listing, pricing, guest screening, turnovers, and the City’s annual Mercantile License / Rental Registration so owners can host inside local rules.',
  positioningTitle: 'How the Ocean City rental market actually works',
  positioning: [
    'Ocean City is a Cape May County barrier-island city with a boardwalk, beaches, and a family identity that shapes the guest mix. Many bookings are multi-generational weeks, often returning to the same block. Guests care about parking, beach access, a kitchen that can feed a crowd, and a house that is ready on Saturday afternoon.',
    'The owner problem is registration as much as hospitality. The City Licensing office states that, under Volume I, Section 5-1, all residential rental properties must obtain a Mercantile License, also known as a Rental Registration. The official Application for Rental Registration cites Municipal Ordinance 5-2 and requires annual registration. Seasonal short-term rentals and year-round rentals of 175 days or more are listed as different categories on that application. Owners who treat Ocean City like an unregistered listing market are already out of sequence with City rules.',
    'Suite Capacity positions Ocean City homes for weekly summer families, selected shoulder stays, and guest communication that matches a dry family resort town. Registration, liability insurance, smoke and carbon monoxide certification for one- and two-family rentals, occupancy, and Saturday turns sit inside the operating plan. We do not publish invented nightly rates or occupancy percentages for Ocean City.',
    'Owners who live off-island still need a local answer when a guest cannot find parking, a Saturday clean runs late, or a neighbor calls about noise.',
  ],
  challengesTitle: 'Owner challenges unique to Ocean City',
  challenges: [
    {
      title: 'Annual Mercantile License / Rental Registration',
      body: 'The City Licensing FAQ states that all residential rental properties must obtain a Mercantile License, also known as a Rental Registration. The official application requires annual registration. Occupancy without that filing is out of sequence with City rules.',
    },
    {
      title: 'Seasonal short-term and year-round categories differ',
      body: 'The rental registration application lists a residential seasonal short-term rental category and a year-round category for leases of 175 days or more. Fees and paperwork follow the category. Confirm the current classification with the Licensing Office.',
    },
    {
      title: 'Multi-generational weeks need a complete house',
      body: 'Ocean City guests often book a full family week. Sleeping layout, parking, beach gear, and a Saturday clean that finishes on time matter more than a nightlife listing template.',
    },
    {
      title: 'Insurance and detector filings travel with registration',
      body: 'The official application states that all rentals must annually submit a certificate of liability insurance under N.J.S.A. 40A:10A, and that residential rentals in one- and two-family dwellings require certification of smoke and carbon monoxide alarms.',
    },
    {
      title: 'Shoulder season still needs a guest-ready home',
      body: 'September and October can still draw families after peak summer. Closing the house the day after Labor Day leaves those weeks empty. The registration cycle and property care continue after the boardwalk crowds thin.',
    },
  ],
  ordinanceTitle: 'Ocean City rental registration and ordinance guide',
  ordinanceIntro:
    'The notes below summarize official City of Ocean City sources for owners. They are a working guide, not legal advice. Confirm current requirements with Ocean City before you advertise or host.',
  ordinanceFacts: [
    {
      title: 'Mercantile License / Rental Registration is required',
      body: 'The City Mercantile Licensing FAQ states that, as per Volume I, Section 5-1, all residential as well as commercial rental properties are required to obtain a Mercantile License, also known as a Rental Registration. The Licensing Office is at 115 12th Street, Ocean City, NJ 08226, phone 609-399-6111 extension 9701, email Licensing@ocnj.us.',
    },
    {
      title: 'Annual registration cycle and Ordinance 5-2',
      body: 'The official Application for Rental Registration states that owners of residential and commercial rental units must obtain a Rental Registration annually. The application cites Municipal Ordinance 5-2. It is used to generate an invoice on initial registration. Renewals are automatically invoiced each year, at least 30 days prior to a June 30 due date.',
    },
    {
      title: 'Seasonal short-term and year-round categories',
      body: 'The application lists $175 for one seasonal short-term unit and $350 for two units. A year-round rental is a lease of 175 days or more. One- and two-unit year-round rentals must register, with no fee listed, and yearly rentals built before 1978 require a lead paint inspection.',
    },
    {
      title: 'Liability insurance and smoke / CO certification',
      body: 'The application states that all rentals are required to annually submit a certificate of liability insurance under N.J.S.A. 40A:10A, the codified insurance rule associated with P.L. 2022, c. 92. Residential rentals in one- and two-family dwellings require certification of smoke and carbon monoxide alarms. Confirm current coverage amounts and filing steps with the Licensing Office.',
    },
    {
      title: 'Where to file and whom to call',
      body: 'Owners can contact the Office of Licensing at 115 12th Street, 609-399-6111 extension 9701, or Licensing@ocnj.us. The application accepts common forms of payment by mail, in person, or online. Confirm the current form, fee, and portal before you file.',
    },
  ],
  ordinanceDisclaimer:
    'Verify current Ocean City requirements with the City before advertising or hosting. Ordinances, fees, inspection calendars, and enforcement practices can change. This page is not legal advice.',
  sources: [
    {
      label: 'City of Ocean City Mercantile Licensing FAQ',
      href: 'https://www.ocnj.us/mercantile',
    },
    {
      label: 'Official Ocean City Application for Rental Registration',
      href: 'https://www.ocnj.us/media/KnightBuilding/Mercantile%20Licensing/rental-registration.pdf',
    },
  ],
  seasonTitle: 'Peak summer, shoulder season, and winter care',
  seasonIntro:
    'Ocean City revenue follows the family-resort calendar and the annual rental registration cycle. The useful levers are weekly summer stays, leftover-night fill, shoulder weekends, and off-season property care. We do not publish invented nightly rates or occupancy percentages for Ocean City.',
  seasons: [
    {
      title: 'Peak summer: Memorial Day to Labor Day',
      body: 'Multi-generational family weeks are the backbone of many Ocean City calendars. Dynamic pricing should still move with remaining inventory, holidays, weather, and boardwalk events, but minimum stays often stay longer than a two-night pattern. Turnover day needs enough time for a full clean, beach-gear reset, and a house that still matches the listing.',
    },
    {
      title: 'Shoulder seasons: May, June, September, and October',
      body: 'May and June can mix early seasonal stays with weekend demand. June 30 is the renewal due date on the City registration application, so insurance and registration paperwork should already be in motion before peak summer. September and October often shift toward shorter family or couple weekends after schools reopen. The home still needs to feel finished, because shoulder guests compare Ocean City with quieter weeks on the same island.',
    },
    {
      title: 'Off-season care and year-round stays',
      body: 'Winter work is about protecting a coastal house: heat, plumbing, storm readiness, and moisture control. Year-round rentals of 175 days or more follow the year-round registration category on the City application. Off-season use should never replace annual registration, insurance filing, and smoke and carbon monoxide readiness.',
    },
  ],
  servicesTitle: 'What Suite Capacity handles in Ocean City',
  services: [
    {
      title: 'Registration-aware launch',
      body: 'We help owners sequence listing work around the annual Mercantile License / Rental Registration, insurance certificate, and smoke and carbon monoxide certification so the home is not treated as an unregistered rental.',
    },
    {
      title: 'Family-week operations',
      body: 'House rules, check-in, and turnover standards are set for multi-generational guests who often stay a week and expect a complete shore home.',
    },
    {
      title: 'Neighborhood-aware screening',
      body: 'Guest communication covers occupancy, parking, quiet hours, and trash so the stay fits a family resort block.',
    },
    {
      title: 'Local turns and property care',
      body: 'Cleaning, inspections, restocking, and maintenance coordination are planned for island wear, Saturday turnover pace, and off-season vacancy.',
    },
  ],
  faqs: [
    {
      question: 'Do Ocean City rental owners need a Mercantile License?',
      answer:
        'Yes. The City Licensing FAQ states that, under Volume I, Section 5-1, all residential rental properties must obtain a Mercantile License, also known as a Rental Registration. Confirm the current application with the Licensing Office before you host.',
    },
    {
      question: 'How often must Ocean City rentals register?',
      answer:
        'The official application requires annual Rental Registration. Renewals are invoiced at least 30 days before a June 30 due date. The application cites Municipal Ordinance 5-2.',
    },
    {
      question: 'What fees does the Ocean City rental registration application list?',
      answer:
        'The application lists $175 for one seasonal short-term rental unit and $350 for two seasonal short-term units. Year-round rentals of 175 days or more must register, with no fee listed for one- and two-unit year-round rentals. Confirm current amounts with the Licensing Office.',
    },
    {
      question: 'Where is the Ocean City Licensing Office?',
      answer:
        'The Licensing Office is at 115 12th Street, Ocean City, NJ 08226. The phone number is 609-399-6111 extension 9701, and the email is Licensing@ocnj.us.',
    },
    {
      question: 'What insurance filing does Ocean City require for rentals?',
      answer:
        'The official application states that all rentals must annually submit a certificate of liability insurance under N.J.S.A. 40A:10A, the insurance registration rule associated with P.L. 2022, c. 92. Confirm the current certificate requirements with the Licensing Office.',
    },
    {
      question: 'Do Ocean City one- and two-family rentals need smoke and CO certification?',
      answer:
        'Yes. The rental registration application states that residential rentals in one- and two-family dwellings require certification of smoke and carbon monoxide alarms. Confirm the current certification step before occupancy.',
    },
    {
      question: 'Is Ocean City a good fit for weekly family rentals?',
      answer:
        'Ocean City presents itself as America’s Greatest Family Resort, and many guests look for multi-generational weekly stays rather than nightlife weekends. Calendar strategy usually works best when it protects strong summer weeks and still fills leftover nights.',
    },
    {
      question: 'How does Suite Capacity help Ocean City owners?',
      answer:
        'Suite Capacity manages listing, pricing, guest communication, screening, turnovers, and local coordination for Ocean City vacation rentals, including annual rental registration support. Owners can request a free revenue audit and book a discovery call.',
    },
  ],
};

export const PHASE4_TOWN_HUBS: TownHubContent[] = [
  LONG_BEACH_ISLAND_HUB,
  BEACH_HAVEN_HUB,
  ASBURY_PARK_HUB,
  BELMAR_HUB,
  WILDWOOD_HUB,
  OCEAN_CITY_HUB,
];
