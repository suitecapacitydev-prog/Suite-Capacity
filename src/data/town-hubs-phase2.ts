import type { TownHubContent } from '@/data/town-hubs';
import { townHubRelatedLinks } from '@/data/owner-resources';

export const POINT_PLEASANT_BEACH_HUB: TownHubContent = {
  slug: 'point-pleasant-airbnb-management',
  name: 'Point Pleasant Beach',
  townValue: 'Point Pleasant Beach',
  relatedLinks: townHubRelatedLinks('/point-pleasant-airbnb-management'),
  heroEyebrow: 'Point Pleasant Beach Owner Hub',
  heroTitle: 'Short-term rental management built for',
  heroHighlight: 'Point Pleasant Beach.',
  heroLead:
    'Point Pleasant Beach is a Borough beach town with a boardwalk, inlet, and a rental calendar that changes on May 15 and October 1. Suite Capacity manages listing, pricing, guest screening, turnovers, and the local license sequence so owners can host inside Borough rules.',
  positioningTitle: 'How the Point Pleasant Beach rental market actually works',
  positioning: [
    'Point Pleasant Beach sits at the northern end of the Ocean County shore, with the Atlantic beach, a boardwalk, and the Manasquan Inlet. Summer guests often want a beach week, a boardwalk stay, or a house that can hold a family without putting everyone in a hotel. Shoulder demand is more weekend-shaped, and the Borough duration rules decide which of those stays can even be advertised.',
    'That calendar is the owner problem. From May 15 through September 30, a short-term rental can be seven days or longer. From October 1 through May 14, a stay shorter than one month is prohibited unless a narrow owner-occupied exception applies. A listing that still offers a three-night October weekend is already out of sequence with Borough rules, even if no guest has booked.',
    'Suite Capacity positions Point Pleasant Beach homes for the stays the Borough actually allows: weekly summer occupancy, longer off-season stays, and guest communication that matches a residential beach Borough. License timing, inspection access, parking diagrams, occupancy limits, and advertisement rules sit inside the operating plan.',
  ],
  challengesTitle: 'Owner challenges unique to Point Pleasant Beach',
  challenges: [
    {
      title: 'The minimum stay changes with the calendar',
      body: 'May 15 through September 30 allows seasonal short-term stays of seven days or more. October 1 through May 14 requires a stay of at least one month unless an owner-occupied multiunit exception applies. Calendar settings have to follow those dates.',
    },
    {
      title: 'Advertising is part of compliance',
      body: 'The Borough rental page states that owners must complete the application and obtain an inspection for a Rental License before occupancy or advertising. A live listing that offers a prohibited stay can itself be a violation.',
    },
    {
      title: 'Boardwalk and inlet demand still needs house rules',
      body: 'Walkable beach and boardwalk access can support summer demand, and it also brings parking pressure, trash, and neighbor complaints. Occupancy, parking diagrams, and guest messaging have to match the licensed unit.',
    },
    {
      title: 'Seasonal licenses expire on December 31',
      body: 'The Borough rental page states that every seasonal rental license expires on December 31 of the year it was issued. Owners who wait until spring to start paperwork can miss the inspection window before summer advertising.',
    },
  ],
  ordinanceTitle: 'Point Pleasant Beach STR permit and ordinance guide',
  ordinanceIntro:
    'The notes below summarize official Borough sources for owners. They are a working guide, not legal advice. Confirm current requirements with Point Pleasant Beach before you advertise or host.',
  ordinanceFacts: [
    {
      title: 'Duration rules after Ordinance 2024-32B',
      body: 'Ordinance 2024-32B, adopted December 18, 2024, defines a short-term rental as a stay of less than one month. No owner may operate a short-term rental for less than one week from May 15 through September 30, or for less than one month during all other periods. In practice, stays under one month are prohibited from October 1 through May 14, and seasonal stays of seven days or more are permitted from May 15 through September 30.',
    },
    {
      title: 'Owner-occupied multiunit exception',
      body: 'The duration limits do not apply if the owner personally resides in one unit of a multiunit dwelling during the entire time the short-term rental is extended from another unit. Confirm whether that exception fits the property before you advertise a shorter stay.',
    },
    {
      title: 'Certificate of occupancy, license, and inspection',
      body: 'The Borough rental page tells owners to apply online for a rental certificate of occupancy. After payment and review, the Borough schedules an inspection. Failure to complete the application and obtain an inspection for a Rental License for each dwelling unit prior to occupancy or advertising is punishable by a fine not to exceed $500. Chapter 13 also requires a rental permit and rental license, and no rental is permitted without the required certificate of occupancy and license prior to occupancy.',
    },
    {
      title: 'Seasonal license expiration',
      body: 'The Borough rental page states that all seasonal rental licenses expire on December 31 of the year issued. Annual rental licenses expire on December 31 of their third year or at a change of tenant, whichever comes first. Chapter 13 likewise states that seasonal licenses expire on December 31 of the year issued.',
    },
    {
      title: 'Advertising, occupancy, and posting',
      body: 'Chapter 13 prohibits print, electronic, or internet advertising of a rental that fails to comply with Borough rules, including duration rules, and names platforms such as Airbnb and Vrbo. Occupancy is tied to bedroom size. Licensees must post the license, permit, garbage schedule, and parking diagram, and must post the principal renter’s name and permanent address on the back of the front door.',
    },
    {
      title: 'P.L. 2022, c. 92 insurance registration',
      body: 'Ordinance 2024-08 requires the owner of a rental unit to maintain liability insurance of at least $500,000 for combined property damage and bodily injury. An owner-occupied multifamily home of four or fewer units must carry at least $300,000. Owners must register the certificate of insurance annually, and the current housing code requires that filing prior to February 1.',
    },
  ],
  ordinanceDisclaimer:
    'Verify current Point Pleasant Beach requirements with the Borough before advertising or hosting. Ordinances, fees, inspection calendars, and enforcement practices can change. This page is not legal advice.',
  sources: [
    {
      label: 'Point Pleasant Beach Rental Properties',
      href: 'https://www.pointpleasantbeach.org/168/Rental-Properties',
    },
    {
      label: 'Ordinance 2024-32B: Duration of Rentals, adopted December 18, 2024',
      href: 'https://www.pointpleasantbeach.org/DocumentCenter/View/519/Ordinance-2024-32B-Amending-Section-13-14-Duration-of-Rentals-Version-B---ADOPTED-121824',
    },
    {
      label: 'Ordinance 2024-08: P.L. 2022, c. 92 insurance registration',
      href: 'https://www.pointpleasantbeach.org/DocumentCenter/View/353/Ordinance-2024-08-Amend-Ch-5---Licenses-General-ADOPTED-5724',
    },
    {
      label: 'Borough Code Chapter 13: Housing',
      href: 'https://ecode360.com/34566284',
    },
  ],
  seasonTitle: 'Peak summer, shoulder season, and winter care',
  seasonIntro:
    'Point Pleasant Beach revenue follows both the shore calendar and the Borough duration rules. The useful levers are weekly summer stays, legal shoulder dates, and off-season stays of a month or longer. We do not publish invented nightly rates or occupancy percentages for Point Pleasant Beach.',
  seasons: [
    {
      title: 'Peak summer: May 15 through September 30',
      body: 'Seasonal short-term stays of seven days or more are permitted. Dynamic pricing should still move with weekends, holidays, weather, and remaining gaps, but the minimum stay cannot drop below one week. Turnover day needs enough time for a full clean and a house that still matches the licensed occupancy.',
    },
    {
      title: 'Shoulder edges: early May, early October, and late September',
      body: 'September 30 is the last day of the seven-day seasonal window. October 1 starts the one-month minimum. May 15 opens the seasonal week. A generic two-night minimum left on the listing through those dates creates an advertising problem.',
    },
    {
      title: 'Off-season care and stays of one month or longer',
      body: 'From October 1 through May 14, the operating plan is winterization, heat, leak checks, storm prep, and stays of at least one month unless an owner-occupied exception applies. Mid-term use can keep a house occupied, but it does not replace the rental license, insurance registration, or inspection. The home still has to stay guest-ready for the next legal season.',
    },
  ],
  servicesTitle: 'What Suite Capacity handles in Point Pleasant Beach',
  services: [
    {
      title: 'License-aware launch',
      body: 'We help owners sequence listing work around the Borough certificate of occupancy, rental license, and inspection so the home is not advertised before that local process is underway.',
    },
    {
      title: 'Calendar rules that follow May 15 and October 1',
      body: 'Minimum stays, inquiry handling, and listing copy are built around the seven-day summer rule and the one-month off-season rule.',
    },
    {
      title: 'Local turns and property care',
      body: 'Cleaning, inspections, restocking, and maintenance coordination are planned for shore wear, summer turnover pace, and off-season vacancy.',
    },
  ],
  faqs: [
    {
      question: 'Can I rent my Point Pleasant Beach house for less than a week in July?',
      answer:
        'Not under the standard seasonal rule. Ordinance 2024-32B permits short-term rentals of seven days or more from May 15 through September 30. A stay shorter than one week is not allowed in that window unless the owner-occupied multiunit exception applies. Confirm the current ordinance with the Borough before you advertise.',
    },
    {
      question: 'Are short-term rentals allowed in Point Pleasant Beach after September 30?',
      answer:
        'Stays under one month are prohibited from October 1 through May 14. The Borough rental page describes the same off-season rule, with a seasonal exception for stays of seven days or more from May 15 through September 30.',
    },
    {
      question: 'Do I need a Point Pleasant Beach rental license before I advertise?',
      answer:
        'Yes. The Borough rental page states that failure to complete the application and obtain an inspection for a Rental License prior to occupancy or advertising is punishable by a fine not to exceed $500.',
    },
    {
      question: 'When does a Point Pleasant Beach seasonal rental license expire?',
      answer:
        'The Borough rental page states that all seasonal rental licenses expire on December 31 of the year issued. Owners should calendar that date and start the next application and inspection early enough to advertise the following summer legally.',
    },
    {
      question: 'What insurance does Point Pleasant Beach require for rentals?',
      answer:
        'Ordinance 2024-08 implements P.L. 2022, c. 92. A rental-unit owner must maintain liability insurance of at least $500,000 for combined property damage and bodily injury. An owner-occupied multifamily home of four or fewer units must carry at least $300,000. The certificate of insurance must be registered with the Borough.',
    },
    {
      question: 'Can I advertise a non-compliant Point Pleasant Beach stay on Airbnb or Vrbo?',
      answer:
        'No. Chapter 13 prohibits print, electronic, or internet advertising of a rental that fails to comply with Borough rules, including duration rules, and specifically names platforms such as Airbnb and Vrbo. The listing itself has to match the legal minimum stay for those dates.',
    },
    {
      question: 'Is Point Pleasant Beach the same as Point Pleasant Borough for rental rules?',
      answer:
        'No. This owner hub covers Point Pleasant Beach, the Borough that publishes the rental-property page and Ordinances 2024-32B and 2024-08. Point Pleasant Borough is a separate municipality with its own rules. Confirm which town the property sits in before you apply.',
    },
    {
      question: 'How does Suite Capacity help Point Pleasant Beach owners?',
      answer:
        'Suite Capacity manages listing, pricing, guest communication, screening, turnovers, and local coordination for Point Pleasant Beach vacation rentals. Owners can request a free revenue audit and book a discovery call.',
    },
  ],
};

export const TOMS_RIVER_HUB: TownHubContent = {
  slug: 'toms-river-airbnb-management',
  name: 'Toms River',
  townValue: 'Toms River',
  relatedLinks: townHubRelatedLinks('/toms-river-airbnb-management'),
  heroEyebrow: 'Toms River Owner Hub',
  heroTitle: 'Rental management that starts with the',
  heroHighlight: 'mainland vs. barrier island rules.',
  heroLead:
    'Toms River is one township with two rental calendars. Mainland homes follow a 30-day minimum year-round. Barrier island neighborhoods such as Ortley Beach and Normandy Beach can take stays of two days or more from April 1 through November 30. Suite Capacity manages the listing around the rule that actually applies to the address.',
  positioningTitle: 'How the Toms River rental market actually works',
  positioning: [
    'Toms River Township covers mainland neighborhoods and barrier island sections between Barnegat Bay and the Atlantic Ocean. Those two geographies do not share a short-term rental calendar. Article VI of the Township Code prohibits rentals shorter than 30 days, then carves out a barrier island exception: minimum rentals of two days are permitted from April 1 through November 30 on the barrier island.',
    'That split is the first owner decision. A mainland house in Toms River is a mid-term or longer rental, not a weekend Airbnb. An Ortley Beach or Normandy Beach house can operate as a seasonal short-term rental inside the April 1 to November 30 window, then must return to stays of 30 days or more from December 1 through March 31. Using the island calendar on a mainland listing is a compliance failure, not a pricing tactic.',
    'Suite Capacity positions Toms River homes by address first. Barrier island homes are set up for family weeks, legal two-night stays, and shoulder dates inside the seasonal window. Mainland homes are set up for stays of 30 days or longer. Registration, inspection, insurance, and the rental registration number on every advertisement apply across the township.',
  ],
  challengesTitle: 'Owner challenges unique to Toms River',
  challenges: [
    {
      title: 'Mainland and island rules are not interchangeable',
      body: 'Mainland Toms River keeps a 30-day minimum year-round. Barrier island neighborhoods such as Ortley Beach and Normandy Beach may take stays of two days or more only from April 1 through November 30. The listing calendar has to follow the parcel, not the township name.',
    },
    {
      title: 'The island season has a hard close',
      body: 'The Township inspection packet states that seasonal and short-term rental certificates are valid April 1 through November 30 on the barrier island, and that those rentals are not permitted outside that period. December through March needs a 30-day minimum or blocked dates.',
    },
    {
      title: 'Registration comes before advertising',
      body: 'Article II requires rental units to be registered and certified before they are leased, rented, occupied, or advertised. The registration number must appear prominently in any advertisement.',
    },
    {
      title: 'Applications are online only',
      body: 'The Township Property Maintenance page states that all applications must be submitted through the online SDL Portal and that paper applications are no longer accepted.',
    },
  ],
  ordinanceTitle: 'Toms River rental permit and ordinance guide',
  ordinanceIntro:
    'The notes below summarize official Township sources for owners. They are a working guide, not legal advice. Confirm current requirements with Toms River before you advertise or host. Ortley Beach is part of Toms River Township, so the same Township sources apply there.',
  ordinanceFacts: [
    {
      title: 'Mainland 30-day rule and the barrier island exception',
      body: 'Township Code Article VI states that no dwelling, or segment thereof, may be rented or leased for a term of less than 30 days. Notwithstanding that restriction, minimum rentals of two days are permitted from April 1 through November 30 on the barrier island. The Code defines the barrier island as the area of the Township between Barnegat Bay and the Atlantic Ocean. From December 1 through March 31, barrier island stays must be 30 days or longer.',
    },
    {
      title: 'Seasonal short-term rental definition',
      body: 'Article II defines a seasonal or short-term rental as a rental of less than 30 days, but no shorter than two days, between April 1 and November 30 on the barrier island. Any other rental is treated as nonseasonal. That definition is why Ortley Beach and Normandy Beach can host seasonal stays while mainland Toms River cannot.',
    },
    {
      title: 'Registration, certificate, and advertising',
      body: 'All rental units must be registered with the Bureau of Property Maintenance and receive a certificate of occupancy. No rental unit may be leased, rented, occupied, or advertised without that registration and certification. Each registration receives a numeric designation that must appear prominently in any advertisement. Failure to display it is a violation.',
    },
    {
      title: 'Inspection timing and fees',
      body: 'Seasonal and short-term rentals must be inspected and certified annually on or before April 30, or upon a change of ownership. Article II lists a $150 registration and inspection fee, a $50 amended registration fee, and a $50 reinspection fee. The Rental Certificate of Inspection packet repeats those amounts and requires the SDL Portal.',
    },
    {
      title: 'Inspection notice and packet rules',
      body: 'The inspection packet requires at least five days’ notice to schedule an inspection, and at least 10 days’ notice between May 1 and July 15. Seasonal and short-term rental certificates are valid April 1 through November 30 on the barrier island. Registration numbers must be placed on all advertisements. Barrier island seasonal rentals are exempt from the heat-certificate requirement listed in the packet.',
    },
    {
      title: 'P.L. 2022, c. 92 insurance registration',
      body: 'The Township Property Maintenance page states that rental owners must annually register a certificate of insurance demonstrating compliance with P.L. 2022, c. 92. Rental-unit owners must maintain liability insurance of at least $500,000. The registration is due on or before January 1 each year and is filed through the SDL Portal. The Township states that this filing can affect the ability to obtain or maintain a Rental Certificate of Inspection.',
    },
  ],
  ordinanceDisclaimer:
    'Verify current Toms River Township requirements with the Township before advertising or hosting. Ordinances, fees, inspection calendars, and enforcement practices can change. This page is not legal advice.',
  sources: [
    {
      label: 'Township Code Article II: Rental Properties',
      href: 'https://ecode360.com/12009732',
    },
    {
      label: 'Township Code Article VI: Short-Term Rentals',
      href: 'https://ecode360.com/32714921',
    },
    {
      label: 'Toms River Property Maintenance / Rental Applications',
      href: 'https://www.tomsrivertownship.com/177',
    },
    {
      label: 'Rental Certificate of Inspection Packet',
      href: 'https://tomsrivertownship.com/DocumentCenter/View/10565/Rental-Inspection-Guidelines',
    },
  ],
  seasonTitle: 'Peak summer, shoulder season, and winter care',
  seasonIntro:
    'Toms River revenue depends on which side of the township line the house sits on. Barrier island homes follow a seasonal short-term calendar. Mainland homes follow a 30-day minimum all year. We do not publish invented nightly rates or occupancy percentages for Toms River.',
  seasons: [
    {
      title: 'Barrier island peak: Memorial Day through Labor Day, inside April 1 to November 30',
      body: 'Ortley Beach, Normandy Beach, and other Toms River barrier island neighborhoods can host stays of two days or more in this window. Many owners still protect weekly family blocks in July and August, then use shorter legal stays to fill gaps. Turnover quality matters because Saturday cleans stack tightly on a narrow island.',
    },
    {
      title: 'Barrier island shoulders: April, May, September, October, and November',
      body: 'April 1 opens the island exception, and November 30 closes it. September through November often shift toward shorter family stays, still at the two-day minimum. Registration, occupancy, and house rules stay firm after Labor Day.',
    },
    {
      title: 'December 1 through March 31: 30-day stays on the island, and all year on the mainland',
      body: 'Outside April 1 through November 30, the barrier island exception does not apply, so the township-wide 30-day minimum returns. Mainland Toms River never leaves that 30-day rule. Winter work is heat, plumbing, storm readiness, and a clean interior. A mid-term stay can be a calendar choice when it fits Township rules and the owner’s goals. It is not a substitute for registration, insurance, and inspection.',
    },
  ],
  servicesTitle: 'What Suite Capacity handles in Toms River',
  services: [
    {
      title: 'Address-level rule matching',
      body: 'We set the calendar, listing copy, and inquiry rules for mainland 30-day stays or barrier island seasonal stays, depending on where the property actually sits.',
    },
    {
      title: 'SDL Portal and inspection coordination',
      body: 'We help owners sequence registration, insurance filing, inspection notice, and advertising so the registration number is in place before the listing goes live.',
    },
    {
      title: 'Local turns on the barrier island',
      body: 'Cleaning, restocking, and maintenance coordination are planned for Ortley Beach, Normandy Beach, and other island homes that turn on a seasonal summer pace.',
    },
  ],
  faqs: [
    {
      question: 'Can I run a weekend Airbnb on mainland Toms River?',
      answer:
        'No. Township Code Article VI prohibits rentals shorter than 30 days. The two-day exception applies only on the barrier island from April 1 through November 30. A mainland Toms River home needs stays of 30 days or longer year-round.',
    },
    {
      question: 'What short-term rental rules apply in Ortley Beach and Normandy Beach?',
      answer:
        'Ortley Beach and Normandy Beach are Toms River barrier island neighborhoods. From April 1 through November 30, minimum rentals of two days are permitted. From December 1 through March 31, stays must be 30 days or longer. Confirm the current Township Code before you advertise.',
    },
    {
      question: 'Do I need a Toms River rental registration before I advertise?',
      answer:
        'Yes. Article II states that no rental unit may be leased, rented, occupied, or advertised without registration and a certificate of occupancy from the Bureau of Property Maintenance. The registration number must appear prominently in the advertisement.',
    },
    {
      question: 'How do I apply for a Toms River rental inspection?',
      answer:
        'The Township Property Maintenance page states that all applications must be submitted through the online SDL Portal and that paper applications are no longer accepted. After the application, the Township inspects the unit before issuing the rental certificate.',
    },
    {
      question: 'What are the Toms River rental inspection fees?',
      answer:
        'Article II and the Rental Certificate of Inspection packet list $150 for registration and inspection, $50 for a reinspection, and $50 for an amended registration. Confirm current amounts with the Township before you file.',
    },
    {
      question: 'How much notice does Toms River require for a rental inspection?',
      answer:
        'The Rental Certificate of Inspection packet requires a minimum of five days’ notice to schedule an inspection, and a minimum of 10 days’ notice between May 1 and July 15. Owners should schedule early enough to be certified before April 30 for seasonal island rentals.',
    },
    {
      question: 'What insurance registration does Toms River require?',
      answer:
        'The Township requires annual registration of liability insurance under P.L. 2022, c. 92. Rental-unit owners must maintain at least $500,000 in coverage and file the registration on or before January 1 through the SDL Portal.',
    },
    {
      question: 'How does Suite Capacity help Toms River owners?',
      answer:
        'Suite Capacity manages listing, pricing, guest communication, screening, turnovers, and local coordination for Toms River rentals, including Ortley Beach and Normandy Beach. Owners can request a free revenue audit and book a discovery call.',
    },
  ],
};

export const ORTLEY_BEACH_HUB: TownHubContent = {
  slug: 'ortley-beach-airbnb-management',
  name: 'Ortley Beach',
  townValue: 'Ortley Beach',
  relatedLinks: townHubRelatedLinks('/ortley-beach-airbnb-management'),
  heroEyebrow: 'Ortley Beach Owner Hub',
  heroTitle: 'Barrier island rental management for',
  heroHighlight: 'Ortley Beach families.',
  heroLead:
    'Ortley Beach is a Toms River Township barrier island neighborhood between Lavallette and Seaside Heights. Family vacation demand sits inside the Township’s April 1 to November 30 seasonal short-term rental exception. Suite Capacity manages the home for that calendar, those guests, and the Township paperwork.',
  positioningTitle: 'How the Ortley Beach rental market actually works',
  positioning: [
    'Ortley Beach is not its own borough. It is a section of Toms River Township on the barrier island, with the ocean on one side and Barnegat Bay on the other. Guests usually come for a family beach week, a quieter alternative to the Seaside Heights boardwalk, or a house near Lavallette that still feels residential. Repeat families care about parking, outdoor showers, beach gear, and a home that is ready when they arrive.',
    'The legal calendar is the Toms River calendar. From April 1 through November 30, barrier island homes may take stays of two days or more. From December 1 through March 31, the township-wide 30-day minimum applies. Owners who copy a Seaside Heights or Lavallette listing template onto an Ortley Beach house can miss the Township registration number, the April 30 inspection deadline, or the November 30 season close.',
    'Suite Capacity positions Ortley Beach homes for weekly summer stays, legal shorter stays that fill leftover nights, and shoulder dates inside the Township window. The operating plan includes SDL Portal registration, the Rental Certificate of Inspection, P.L. 2022, c. 92 insurance, and guest communication that matches a family island block. Seaside Heights and Lavallette are neighboring boroughs with different ordinances, so Ortley Beach owners should not copy those checklists.',
  ],
  challengesTitle: 'Owner challenges unique to Ortley Beach',
  challenges: [
    {
      title: 'Family weeks are the core product',
      body: 'Ortley Beach guests often want a full week near the beach. Calendar strategy has to protect those blocks while still using legal shorter stays to fill leftover nights inside the April 1 to November 30 window.',
    },
    {
      title: 'The Township season closes on November 30',
      body: 'Seasonal short-term rentals are not permitted outside April 1 through November 30. December through March needs a 30-day minimum or blocked dates, even if a guest asks for a holiday weekend.',
    },
    {
      title: 'Quiet island blocks still generate neighbor issues',
      body: 'Noise, parking, trash, and occupancy become neighbor complaints quickly on a narrow barrier island street. House rules and screening need to match a family neighborhood.',
    },
    {
      title: 'Township paperwork is easy to mix up with neighboring boroughs',
      body: 'Ortley Beach follows Toms River registration, inspection, and advertising rules. Seaside Heights and Lavallette rules do not apply just because those towns are a short drive away.',
    },
  ],
  ordinanceTitle: 'Ortley Beach STR permit and ordinance guide',
  ordinanceIntro:
    'Ortley Beach rentals are regulated by Toms River Township. The notes below summarize official Township sources. They are a working guide, not legal advice. Confirm current requirements with Toms River before you advertise or host.',
  ordinanceFacts: [
    {
      title: 'Ortley Beach uses the Toms River barrier island exception',
      body: 'Township Code Article VI prohibits rentals shorter than 30 days, then allows minimum rentals of two days from April 1 through November 30 on the barrier island. The Code defines the barrier island as the area between Barnegat Bay and the Atlantic Ocean. Ortley Beach sits in that geography. From December 1 through March 31, stays must be 30 days or longer.',
    },
    {
      title: 'Seasonal definition and inspection deadline',
      body: 'Article II defines a seasonal or short-term rental as a stay of less than 30 days, but no shorter than two days, between April 1 and November 30 on the barrier island. Those rentals must be inspected and certified annually on or before April 30, or upon a change of ownership.',
    },
    {
      title: 'Registration before occupancy or advertising',
      body: 'No Toms River rental unit, including an Ortley Beach unit, may be leased, rented, occupied, or advertised without registration and a certificate of occupancy. The registration number must appear prominently in every advertisement.',
    },
    {
      title: 'Fees, SDL Portal, and inspection notice',
      body: 'Applications go through the online SDL Portal. The inspection packet lists $150 for registration and inspection, $50 for a reinspection, and $50 for an amended registration. Owners must give at least five days’ notice to schedule an inspection, and at least 10 days’ notice between May 1 and July 15.',
    },
    {
      title: 'Seasonal certificate window',
      body: 'The Township inspection packet states that seasonal and short-term rental certificates are valid April 1 through November 30 on the barrier island, and that those rentals are not permitted outside that period. Barrier island seasonal rentals are exempt from the packet’s heat-certificate requirement.',
    },
    {
      title: 'P.L. 2022, c. 92 insurance registration',
      body: 'Toms River requires annual registration of liability insurance under P.L. 2022, c. 92, with at least $500,000 in coverage for rental units, filed on or before January 1. The Township states that this filing can affect the Rental Certificate of Inspection.',
    },
  ],
  ordinanceDisclaimer:
    'Verify current Toms River Township requirements with the Township before advertising or hosting an Ortley Beach rental. Ordinances, fees, inspection calendars, and enforcement practices can change. This page is not legal advice.',
  sources: [
    {
      label: 'Township Code Article II: Rental Properties',
      href: 'https://ecode360.com/12009732',
    },
    {
      label: 'Township Code Article VI: Short-Term Rentals',
      href: 'https://ecode360.com/32714921',
    },
    {
      label: 'Toms River Property Maintenance / Rental Applications',
      href: 'https://www.tomsrivertownship.com/177',
    },
    {
      label: 'Rental Certificate of Inspection Packet',
      href: 'https://tomsrivertownship.com/DocumentCenter/View/10565/Rental-Inspection-Guidelines',
    },
  ],
  seasonTitle: 'Peak summer, shoulder season, and winter care',
  seasonIntro:
    'Ortley Beach revenue follows the barrier island family calendar and the Toms River seasonal window. The useful levers are weekly summer stays, legal gap-fill nights, shoulder dates through November 30, and winter property care. We do not publish invented nightly rates or occupancy percentages for Ortley Beach.',
  seasons: [
    {
      title: 'Peak summer: Memorial Day to Labor Day',
      body: 'Family weeks are the backbone of many Ortley Beach calendars. Minimum stays often stay longer than the two-day legal floor. Turnover day needs enough time for a full clean, outdoor reset, and a house that still matches the listing.',
    },
    {
      title: 'Shoulder seasons: April, May, June, September, October, and November',
      body: 'April 1 opens the seasonal window, and November 30 closes it. September through November often shift toward shorter stays after schools reopen, still at the two-day minimum. The home still needs to feel finished for those shoulder guests.',
    },
    {
      title: 'Off-season care from December 1 through March 31',
      body: 'After November 30, short-term stays are not permitted. Winter work is about protecting a coastal house: heat, plumbing, storm readiness, exterior checks, and moisture control. Some owners consider stays of 30 days or longer when those stays fit Township rules and the owner’s goals. Off-season use should never replace summer registration, insurance, and inspection.',
    },
  ],
  servicesTitle: 'What Suite Capacity handles in Ortley Beach',
  services: [
    {
      title: 'Family-stay operations',
      body: 'We set house rules, check-in, and turnover standards for guests who often stay a week and expect a complete beach house, not a hotel room.',
    },
    {
      title: 'Toms River compliance sequencing',
      body: 'We help owners keep SDL Portal registration, the April 30 inspection, insurance filing, and the registration number on every advertisement in the right order.',
    },
    {
      title: 'Neighborhood-aware screening',
      body: 'Guest communication covers occupancy, parking, quiet hours, and trash so the stay fits a residential Ortley Beach block.',
    },
  ],
  faqs: [
    {
      question: 'Is Ortley Beach its own town for short-term rental rules?',
      answer:
        'No. Ortley Beach is a barrier island neighborhood in Toms River Township. Toms River ordinances, registration, and inspections apply. Seaside Heights and Lavallette rules do not govern an Ortley Beach address.',
    },
    {
      question: 'What is the minimum stay for an Ortley Beach short-term rental?',
      answer:
        'From April 1 through November 30, Toms River allows minimum rentals of two days on the barrier island. From December 1 through March 31, stays must be 30 days or longer. Confirm the current Township Code before you advertise.',
    },
    {
      question: 'When must an Ortley Beach seasonal rental be inspected?',
      answer:
        'Toms River Article II requires seasonal and short-term rentals to be inspected and certified annually on or before April 30, or upon a change of ownership. The inspection packet also requires advance notice to schedule that inspection.',
    },
    {
      question: 'Does an Ortley Beach listing need a Toms River registration number?',
      answer:
        'Yes. Article II requires the registration’s numeric designation to appear prominently in any advertisement. The inspection packet likewise states that registration numbers must be placed on all advertisements.',
    },
    {
      question: 'How do Ortley Beach owners apply for a rental certificate?',
      answer:
        'Toms River requires applications through the online SDL Portal. Paper applications are no longer accepted. After registration, insurance filing, and inspection, the Township issues the rental certificate.',
    },
    {
      question: 'How is Ortley Beach different from Seaside Heights and Lavallette?',
      answer:
        'Ortley Beach sits between those towns geographically, but it follows Toms River rules. Seaside Heights has its own borough short-term rental license. Lavallette has its own seasonal rental and landlord registration rules. Guest demand can feel similar. The permit checklist does not.',
    },
    {
      question: 'What insurance does an Ortley Beach rental need?',
      answer:
        'Toms River requires annual registration of liability insurance under P.L. 2022, c. 92, with at least $500,000 in coverage for rental units, filed on or before January 1. Confirm current filing steps on the Township SDL Portal.',
    },
    {
      question: 'How does Suite Capacity help Ortley Beach owners?',
      answer:
        'Suite Capacity manages listing, pricing, guest communication, screening, turnovers, and local coordination for Ortley Beach vacation rentals under Toms River Township rules. Owners can request a free revenue audit and book a discovery call.',
    },
  ],
};

export const SEASIDE_PARK_HUB: TownHubContent = {
  slug: 'seaside-park-airbnb-management',
  name: 'Seaside Park',
  townValue: 'Seaside Park',
  relatedLinks: townHubRelatedLinks('/seaside-park-airbnb-management'),
  heroEyebrow: 'Seaside Park Owner Hub',
  heroTitle: 'Vacation rental management for the',
  heroHighlight: 'Seaside Park family resort.',
  heroLead:
    'Seaside Park is a quieter barrier island borough that calls itself The Family Resort. Owners need a rental permit before occupancy, a summer seasonal or annual inspection path, and a house that can host returning families. Suite Capacity manages listing, pricing, turnovers, and the Borough permit sequence.',
  positioningTitle: 'How the Seaside Park rental market actually works',
  positioning: [
    'Seaside Park sits on the barrier island south of Seaside Heights, with a quieter beach, a residential street grid, and guests who often return for a family week. The Borough’s own rental materials use the line “The Family Resort,” and that is the right operating picture. Demand is less about boardwalk nightlife and more about a clean house, parking, beach access, and a stay that works for children and grandparents together.',
    'The permit system follows that seasonal town. Borough Code Chapter 364 requires a rental permit for dwelling units leased or rented for living or sleeping purposes, regardless of the term. Summer seasonal permits cover occupancy from April 15 to October 15. Annual permits cover other periods and expire December 31. No tenant may occupy the unit until the permit is issued.',
    'Suite Capacity positions Seaside Park homes for family weeks, selected shorter stays that still fit the owner’s house rules, and shoulder dates inside the seasonal permit window. The operating plan includes the correct permit type, inspection scheduling, posted occupancy, liability insurance paperwork, and guest communication that matches a residential family borough. Neighboring Seaside Heights has a different short-term rental license, so that checklist should not be copied onto a Seaside Park address.',
  ],
  challengesTitle: 'Owner challenges unique to Seaside Park',
  challenges: [
    {
      title: 'Family resort expectations raise the bar',
      body: 'Returning families notice a dirty grill, a broken outdoor shower, or check-in instructions that changed without warning. Maintenance and turnover quality are part of the product, not an extra.',
    },
    {
      title: 'The permit type has to match the occupancy period',
      body: 'Summer seasonal permits cover April 15 to October 15. Occupancy outside that window needs an annual permit. Using the wrong permit path can leave the house uncovered for the dates you actually rent.',
    },
    {
      title: 'Fees rise if the inspection is late',
      body: 'The Borough fee schedule is date-driven. Summer seasonal fees step up after May 1 and again after June 1. Annual fees step up after March 1 and again after April 1. Waiting costs more and can push the inspection into a crowded calendar.',
    },
    {
      title: 'Inspections need two weeks of lead time',
      body: 'The Borough rental application requires the property owner to schedule the inspection at least two weeks in advance and to arrange access. Peak spring weeks fill quickly.',
    },
  ],
  ordinanceTitle: 'Seaside Park rental permit and ordinance guide',
  ordinanceIntro:
    'The notes below summarize official Borough sources for owners. They are a working guide, not legal advice. Confirm current requirements with Seaside Park before you advertise or host.',
  ordinanceFacts: [
    {
      title: 'A rental permit is required regardless of term',
      body: 'Chapter 364 Article I requires a rental permit for dwelling units leased or rented for living or sleeping purposes, regardless of the term. Separate permits apply to summer seasonal occupancy from April 15 to October 15 and to occupancy outside that summer seasonal period. No tenant shall occupy the dwelling unit until a rental permit has been issued.',
    },
    {
      title: 'Summer seasonal permits and fees',
      body: 'Summer seasonal rental permits expire October 15. Ordinance 2025-04 and the Borough Code set the nonrefundable summer seasonal fee at $125 for properties inspected and approved on or before May 1, $175 after May 1, and $225 after June 1. The Borough application maps those steps as $125 on or before May 1, $175 from May 2 through May 31, and $225 after June 1.',
    },
    {
      title: 'Annual permits and fees',
      body: 'Annual rental permits expire December 31. The nonrefundable annual fee is $125 for properties inspected and approved on or before March 1, $175 after March 1, and $225 after April 1. The Borough application maps those steps as $125 on or before March 1, $175 from March 2 through March 31, and $225 after April 1.',
    },
    {
      title: 'Inspection, reinspection, and posting',
      body: 'The owner must schedule the required inspection at least two weeks in advance. A reinspection costs $50 per unit. If the premises conform and taxes and water/sewer charges are current, the Code Enforcement Officer posts the rental permit in a location visible from the exterior, including the maximum occupancy determined by the Borough.',
    },
    {
      title: 'Insurance paperwork',
      body: 'The Borough rental packet requires a copy of the liability insurance declaration page. Under P.L. 2022, c. 92, rental-unit owners must maintain liability insurance of at least $500,000 for combined property damage and bodily injury. An owner-occupied multifamily home of four or fewer units is subject to a $300,000 minimum.',
    },
    {
      title: 'Current-year application forms',
      body: 'The Borough Code Enforcement page posts the current rental permit application and letter packet. The current application keeps the same fee steps, the two-week scheduling rule, the $50 reinspection fee, and the liability insurance declaration-page requirement. Always use the current-year form and confirm amounts with Code Enforcement before you file.',
    },
  ],
  ordinanceDisclaimer:
    'Verify current Seaside Park requirements with the Borough before advertising or hosting. Ordinances, fees, inspection calendars, and enforcement practices can change. This page is not legal advice.',
  sources: [
    {
      label: 'Borough Code Chapter 364 Article I: Rental Permits',
      href: 'https://ecode360.com/15481482',
    },
    {
      label: 'Ordinance 2025-04: rental permit fee updates',
      href: 'https://ecode360.com/SE0265/laws/LF2302694.pdf',
    },
    {
      label: 'Seaside Park Code Enforcement',
      href: 'https://www.seasideparknj.org/departments/code_enforcement.php',
    },
    {
      label: '2027 Rental Permit Application',
      href: 'https://www.seasideparknj.org/Documents/Departments/Code%20Enforcement/RENTAL%20PERMIT%202027.pdf',
    },
    {
      label: '2027 Rental Permit Letter Packet',
      href: 'https://www.seasideparknj.org/Documents/Departments/Code%20Enforcement/Rent%20Letter%202027.pdf',
    },
  ],
  seasonTitle: 'Peak summer, shoulder season, and winter care',
  seasonIntro:
    'Seaside Park revenue follows the family-resort calendar and the Borough permit windows. The useful levers are weekly summer stays, leftover-night fill, shoulder dates inside the seasonal permit, and off-season property care. We do not publish invented nightly rates or occupancy percentages for Seaside Park.',
  seasons: [
    {
      title: 'Peak summer: Memorial Day to Labor Day',
      body: 'Family weeks are the backbone of many Seaside Park calendars. Dynamic pricing should still move with remaining inventory, holidays, and weather, but minimum stays often stay longer than in a boardwalk town. Turnover day needs enough time for a full clean and a house that still matches the posted occupancy.',
    },
    {
      title: 'Shoulder seasons: April 15 through June, and September through October 15',
      body: 'The summer seasonal permit window runs April 15 to October 15. September and early October often shift toward shorter family stays after schools reopen. Pricing and minimum stays should follow that change, and the home still needs to feel finished.',
    },
    {
      title: 'Off-season care and annual-permit stays',
      body: 'After October 15, a summer seasonal permit has expired. Occupancy outside the summer seasonal window needs an annual permit. Winter work is heat, plumbing, storm readiness, and a clean interior. Some owners consider longer stays when those stays fit Borough rules and the owner’s goals. Off-season use should never replace the correct permit, insurance paperwork, and inspection.',
    },
  ],
  servicesTitle: 'What Suite Capacity handles in Seaside Park',
  services: [
    {
      title: 'Family-stay operations',
      body: 'We set house rules, check-in, and turnover standards for guests who often stay a week and expect a complete home in a family resort borough.',
    },
    {
      title: 'Permit and inspection sequencing',
      body: 'We help owners choose the summer seasonal or annual path, schedule the inspection at least two weeks ahead, and keep taxes, utilities, and insurance paperwork on the checklist.',
    },
    {
      title: 'Neighborhood-aware screening',
      body: 'Guest communication covers occupancy, parking, quiet hours, and trash so the stay fits a residential Seaside Park block.',
    },
  ],
  faqs: [
    {
      question: 'Do I need a Seaside Park rental permit before a guest occupies the house?',
      answer:
        'Yes. Chapter 364 requires a rental permit for dwelling units leased or rented for living or sleeping purposes, regardless of the term. No tenant shall occupy the unit until a rental permit has been issued.',
    },
    {
      question: 'What is the difference between a Seaside Park summer seasonal permit and an annual permit?',
      answer:
        'A summer seasonal permit covers occupancy from April 15 to October 15 and expires October 15. An annual permit covers occupancy outside that summer seasonal period and expires December 31. Choose the permit that matches the dates you actually rent.',
    },
    {
      question: 'What summer seasonal rental fees does Seaside Park list?',
      answer:
        'The Borough Code, Ordinance 2025-04, and the rental application list $125 per unit on or before May 1, $175 from May 2 through May 31, and $225 after June 1. Confirm current amounts with Code Enforcement before you apply.',
    },
    {
      question: 'What annual rental fees does Seaside Park list?',
      answer:
        'The Borough Code and rental application list $125 per unit on or before March 1, $175 from March 2 through March 31, and $225 after April 1. A reinspection is $50 per unit.',
    },
    {
      question: 'How far in advance must I schedule a Seaside Park rental inspection?',
      answer:
        'The Borough rental application states that the property owner must schedule the required inspection at least two weeks in advance and arrange access. Inspections are confirmed by email or phone.',
    },
    {
      question: 'What insurance paperwork does Seaside Park require?',
      answer:
        'The Borough rental packet asks for a copy of the liability insurance declaration page. Under P.L. 2022, c. 92, rental-unit owners must maintain at least $500,000 in liability coverage. An owner-occupied multifamily home of four or fewer units is subject to a $300,000 minimum.',
    },
    {
      question: 'Is Seaside Park a good fit for weekly family rentals?',
      answer:
        'Seaside Park presents itself as The Family Resort, and many guests look for weekly stays rather than boardwalk nightlife. Calendar strategy usually works best when it protects strong summer weeks and still fills leftover nights.',
    },
    {
      question: 'How does Suite Capacity help Seaside Park owners?',
      answer:
        'Suite Capacity manages listing, pricing, guest communication, screening, turnovers, and local coordination for Seaside Park vacation rentals. Owners can request a free revenue audit and book a discovery call.',
    },
  ],
};

export const PHASE2_TOWN_HUBS: TownHubContent[] = [
  POINT_PLEASANT_BEACH_HUB,
  TOMS_RIVER_HUB,
  ORTLEY_BEACH_HUB,
  SEASIDE_PARK_HUB,
];
