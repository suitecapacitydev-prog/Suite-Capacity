import { townHubRelatedLinks } from '@/data/owner-resources';
import { PHASE2_TOWN_HUBS } from '@/data/town-hubs-phase2';
import { PHASE4_TOWN_HUBS } from '@/data/town-hubs-phase4';

export interface TownFaq {
  question: string;
  answer: string;
}

export interface TownSource {
  label: string;
  href: string;
}

export interface TownRelatedLink {
  label: string;
  href: string;
}

export interface TownHubContent {
  slug: string;
  name: string;
  townValue: string;
  relatedLinks?: TownRelatedLink[];
  heroEyebrow: string;
  heroTitle: string;
  heroHighlight: string;
  heroLead: string;
  positioningTitle: string;
  positioning: string[];
  challengesTitle: string;
  challenges: { title: string; body: string }[];
  ordinanceTitle: string;
  ordinanceIntro: string;
  ordinanceFacts: { title: string; body: string }[];
  ordinanceDisclaimer: string;
  sources: TownSource[];
  seasonTitle: string;
  seasonIntro: string;
  seasons: { title: string; body: string }[];
  servicesTitle: string;
  services: { title: string; body: string }[];
  faqs: TownFaq[];
}

export const SEASIDE_HEIGHTS_HUB: TownHubContent = {
  slug: 'seaside-heights-airbnb-management',
  name: 'Seaside Heights',
  townValue: 'Seaside Heights',
  relatedLinks: townHubRelatedLinks('/seaside-heights-airbnb-management'),
  heroEyebrow: 'Seaside Heights Owner Hub',
  heroTitle: 'Short-term rental management built for',
  heroHighlight: 'Seaside Heights.',
  heroLead:
    'Seaside Heights is a boardwalk town with concentrated summer demand, active municipal enforcement, and guest rules that change across the calendar. Suite Capacity manages the listing, pricing, guest screening, turnovers, and local operating details so owners can rent with a clear plan.',
  positioningTitle: 'How the Seaside Heights rental market actually works',
  positioning: [
    'Seaside Heights sits on the barrier island with a boardwalk, beach, and summer crowd that pulls weekend and weekly demand from Memorial Day through Labor Day. Homes closer to the boardwalk and beach tend to attract shorter stays and higher turnover. Homes a few blocks inland or toward the bay often draw families who want beach access without sleeping on the loudest streets.',
    'That mix creates a specific owner problem. Peak weeks can fill quickly, but a poorly screened booking, an over-occupied house, or a missed license step can erase a season of work. The Borough treats short-term rentals as a regulated use, not a casual listing. Owners who advertise first and apply later are already out of sequence with local rules.',
    'Suite Capacity positions Seaside Heights homes for the guests this town actually receives: summer beach groups, family weeks, and shoulder-season weekend visitors. We do not treat the property like a generic inland Airbnb. Calendar rules, occupancy posting, age requirements, and inspection timing all sit inside the operating plan.',
  ],
  challengesTitle: 'Owner challenges unique to Seaside Heights',
  challenges: [
    {
      title: 'Boardwalk proximity cuts both ways',
      body: 'A walkable location can support stronger summer demand, and it also brings more noise, parking pressure, and neighbor complaints. House rules, occupancy limits, and guest messaging have to match the block, not a generic beach template.',
    },
    {
      title: 'High summer demand needs turnover discipline',
      body: 'July and August stays can stack tightly. Cleaning windows, linen, trash, and inspection-ready condition have to be planned before the first guest arrives, especially when Saturday turns are close together.',
    },
    {
      title: 'Guest vetting and age rules are not optional',
      body: 'From April 15 through June 30, the primary occupant must be 21 or older. From July 1 through April 14, the primary occupant must be 18 or older. Screening has to follow those dates, plus the owner’s own house rules.',
    },
    {
      title: 'Municipal enforcement is active',
      body: 'Seaside Heights requires a Borough short-term rental license before renting or advertising. Violations can carry daily fines. Owners need a local process for licensing, inspections, posted notices, and complaint response.',
    },
  ],
  ordinanceTitle: 'Seaside Heights STR permit and ordinance guide',
  ordinanceIntro:
    'The notes below summarize official Borough sources for owners. They are a working guide, not legal advice. Confirm current requirements with Seaside Heights before you advertise or host.',
  ordinanceFacts: [
    {
      title: 'What counts as a short-term rental',
      body: 'Borough Code Article II defines a short-term rental as occupancy for less than 30 consecutive days, up to a cumulative total not to exceed 180 days in a calendar year. Owners must obtain a Borough STR license before renting or advertising on any platform or MLS.',
    },
    {
      title: 'License fees listed in Article II',
      body: 'Article II lists a $200 initial application fee per unit, a $500 initial annual license fee per unit, and a $100 annual renewal fee per inspection per unit. Confirm current amounts with the Borough before you file.',
    },
    {
      title: 'Inspections and license timing',
      body: 'Code Enforcement and Housing handle inspections. Housing inspection blocks are Tuesday, Wednesday, and Thursday from 9:00 AM to 12:00 PM and 1:30 PM to 4:30 PM. After a completed application, fees, and inspection, the license is issued or denied in writing within 10 business days.',
    },
    {
      title: 'Penalties',
      body: 'Article II penalties, amended June 18, 2025 by Ordinance No. 2025-17, are $1,500 to $2,000 per violation, per day.',
    },
    {
      title: 'Age rules and door posting',
      body: 'Article VII rental rules require the primary occupant of a transient rental to be 21 or older from April 15 through June 30, and 18 or older from July 1 through April 14. Owners must post the required maximum occupancy and Code Enforcement notice on the back of each unit’s entry door.',
    },
  ],
  ordinanceDisclaimer:
    'Verify current Seaside Heights requirements with the Borough before advertising or hosting. Ordinances, fees, inspection calendars, and enforcement practices can change.',
  sources: [
    {
      label: 'Borough Code Article II: Short-Term Rentals',
      href: 'https://ecode360.com/33822505',
    },
    {
      label: 'Seaside Heights Code Enforcement / Housing',
      href: 'https://www.seaside-heightsnj.org/171/Code-EnforcementHousing',
    },
    {
      label: 'Borough Code Article VII: Rental Properties',
      href: 'https://ecode360.com/11351936',
    },
  ],
  seasonTitle: 'Peak summer, shoulder season, and winter care',
  seasonIntro:
    'Jersey Shore revenue is seasonal. The useful levers are calendar design, minimum stays, guest fit, and property readiness. We do not publish invented nightly rates or occupancy percentages for Seaside Heights.',
  seasons: [
    {
      title: 'Peak summer: Memorial Day to Labor Day',
      body: 'This is the core demand window. Dynamic pricing should move with weekends, holidays, weather, and remaining gaps, not sit on one summer rate. Minimum stays often need to be longer on peak weekends and more flexible midweek so the calendar does not fill with unusable one-night holes. Turnover quality matters as much as rate, because a late clean or missing beach gear shows up in reviews during the weeks that carry the year.',
    },
    {
      title: 'Shoulder seasons: May, June, September, and October',
      body: 'May and June still carry weekend and event demand, with the stricter 21-and-over primary occupant rule in force through June 30. September and October can support weekend stays after the school calendar shifts. Pricing and minimum stays should loosen compared with August, while screening and house rules stay firm. These months reward owners who keep the home guest-ready instead of closing it the day after Labor Day.',
    },
    {
      title: 'Off-season care and flexible mid-term stays',
      body: 'After the beach season, the priority is protecting the asset: winterization, heat, leak checks, storm prep, and a clean interior. Some owners also consider stays of 30 days or longer when those stays fit Borough rules and the owner’s goals. Mid-term use is a calendar choice, not a substitute for the summer license and operating plan.',
    },
  ],
  servicesTitle: 'What Suite Capacity handles in Seaside Heights',
  services: [
    {
      title: 'Licensing-aware launch',
      body: 'We help owners sequence listing work around the Borough license requirement so the home is not advertised before the local process is underway.',
    },
    {
      title: 'Guest screening that follows town dates',
      body: 'Inquiry handling, age checks, occupancy limits, and house-rule communication are built around Seaside Heights rental rules and the property’s posted maximum occupancy.',
    },
    {
      title: 'Local turns and property care',
      body: 'Cleaning, inspections, restocking, and maintenance coordination are planned for barrier-island wear, summer turnover pace, and off-season vacancy.',
    },
  ],
  faqs: [
    {
      question: 'Do I need a Seaside Heights short-term rental license before I advertise?',
      answer:
        'Yes. Seaside Heights Borough Code Article II requires owners to obtain a Borough STR license before renting or advertising on any platform or MLS. Confirm the current application steps with Code Enforcement and Housing before you list the property.',
    },
    {
      question: 'How does Seaside Heights define a short-term rental?',
      answer:
        'Article II defines a short-term rental as occupancy for less than 30 consecutive days, up to a cumulative total not to exceed 180 days in a calendar year. Always verify the current definition and any related rental rules with the Borough.',
    },
    {
      question: 'What STR license fees does Seaside Heights list?',
      answer:
        'Article II lists a $200 initial application fee per unit, a $500 initial annual license fee per unit, and a $100 annual renewal fee per inspection per unit. Fees can change, so confirm the current schedule with the Borough before you apply.',
    },
    {
      question: 'When are Seaside Heights housing inspections scheduled?',
      answer:
        'The Borough Code Enforcement and Housing page lists housing inspection blocks on Tuesday, Wednesday, and Thursday from 9:00 AM to 12:00 PM and 1:30 PM to 4:30 PM. After a completed application, fees, and inspection, the license is issued or denied in writing within 10 business days.',
    },
    {
      question: 'What are the Seaside Heights age rules for transient rentals?',
      answer:
        'Article VII requires the primary occupant to be 21 or older from April 15 through June 30, and 18 or older from July 1 through April 14. The primary occupant must actually occupy the unit during the rental. Owners should verify the current ordinance text before each season.',
    },
    {
      question: 'What notice has to be posted in a Seaside Heights rental?',
      answer:
        'Owners must post the required maximum occupancy and Code Enforcement notice on the back of each unit’s entry door. The posted occupancy should match the Borough’s determination for that unit.',
    },
    {
      question: 'What penalties apply to Seaside Heights STR violations?',
      answer:
        'Article II, as amended June 18, 2025 by Ordinance No. 2025-17, sets penalties of $1,500 to $2,000 per violation, per day. Owners should treat licensing, occupancy, and guest-conduct rules as operating requirements, not suggestions.',
    },
    {
      question: 'How does Suite Capacity help Seaside Heights owners?',
      answer:
        'Suite Capacity manages listing, pricing, guest communication, screening, turnovers, and local coordination for Seaside Heights vacation rentals. Owners can request a free revenue audit and book a discovery call to review the property, the calendar, and the local operating plan.',
    },
  ],
};

export const LAVALLETTE_HUB: TownHubContent = {
  slug: 'lavallette-airbnb-management',
  name: 'Lavallette',
  townValue: 'Lavallette',
  relatedLinks: townHubRelatedLinks('/lavallette-airbnb-management'),
  heroEyebrow: 'Lavallette Owner Hub',
  heroTitle: 'Vacation rental management for',
  heroHighlight: 'Lavallette owners.',
  heroLead:
    'Lavallette is a family-oriented barrier island borough with weekly and seasonal demand, quiet neighborhood expectations, and landlord registration rules. Suite Capacity manages the home for repeat guests, clean turnovers, and local compliance.',
  positioningTitle: 'How the Lavallette rental market actually works',
  positioning: [
    'Lavallette sits on the barrier island between the ocean and Barnegat Bay. Demand is less about boardwalk nightlife and more about families who return for a week, a stretch of summer, or a familiar house near the beach. Many guests care about parking, quiet evenings, outdoor space, and a home that feels ready for children and grandparents in the same stay.',
    'That guest profile rewards consistency. Repeat families notice if the grill is dirty, the outdoor shower is broken, or check-in instructions change without warning. They also notice if a neighboring rental is loud. Owners who treat Lavallette like a high-turnover party market usually fight the town instead of working with it.',
    'Suite Capacity positions Lavallette homes for weekly summer stays, selected weekend demand, and the shoulder weeks that still draw families. The operating plan includes registration, insurance paperwork, smoke and carbon monoxide readiness, and guest communication that matches a residential beach borough.',
    'Owners who live off-island still need a local answer when a guest cannot find parking, a storm knocks out power, or a neighbor calls about noise. Lavallette stays work best when someone can respond the same day, reset the house between families, and keep the Borough paperwork current. That is the management job, not a once-a-summer check-in.',
  ],
  challengesTitle: 'Owner challenges unique to Lavallette',
  challenges: [
    {
      title: 'Family weekly and seasonal demand',
      body: 'Lavallette guests often want a full week or a longer summer stay. Calendar strategy has to protect those higher-value blocks while still filling leftover nights that would otherwise sit empty.',
    },
    {
      title: 'Quiet neighborhood expectations',
      body: 'This is a residential shore town. Noise, parking, trash, and occupancy issues become neighbor issues quickly. House rules and guest screening need to match that standard.',
    },
    {
      title: 'Repeat guests raise the bar',
      body: 'Returning families compare this year with last year. Maintenance, linens, outdoor furniture, and local recommendations have to stay consistent if the owner wants those weeks back.',
    },
    {
      title: 'Landlord compliance is part of hosting',
      body: 'Lavallette expects owners to complete Landlord / Business Owner Registration and submit a liability insurance certificate. Seasonal rental rules also address disorderly conduct and substantiated complaints.',
    },
    {
      title: 'Bay-to-beach homes need year-round care',
      body: 'Salt air, summer humidity, outdoor showers, decks, and winter vacancy all wear on a Lavallette house. Repeat guests notice deferred maintenance faster than first-time visitors, so inspections and vendor follow-up belong on the weekly operating list.',
    },
  ],
  ordinanceTitle: 'Lavallette seasonal rental and landlord guide',
  ordinanceIntro:
    'The notes below summarize official Borough sources for owners. They are a working guide, not legal advice. Confirm current requirements with Lavallette before you advertise or host.',
  ordinanceFacts: [
    {
      title: 'What counts as a seasonal rental',
      body: 'Borough Code Chapter 51 defines a seasonal rental as residential accommodations rented for less than one year, including any part of the period from May 15 to September 15.',
    },
    {
      title: 'Disorderly conduct and substantiated complaints',
      body: 'Chapter 51 enforces disorderly-conduct and substantiated-complaint rules under N.J.S.A. 40:48-2.12o. If substantiated complaints accumulate, the Borough process can include a bond requirement of $500 to $5,000 and lease injunctions.',
    },
    {
      title: 'Registration and insurance',
      body: 'The Borough forms page lists Landlord / Business Owner Registration and a Liability Insurance Certificate. Owners must complete that registration and submit the insurance certificate with the Borough.',
    },
    {
      title: 'Safety and property maintenance',
      body: 'Owners should keep the home in compliance with smoke and carbon monoxide detector requirements and property maintenance standards, including Borough Code Chapter 17 and Chapter 48A.',
    },
  ],
  ordinanceDisclaimer:
    'Verify current Lavallette requirements with the Borough before advertising or hosting. Registration forms, insurance filings, and enforcement practices can change.',
  sources: [
    {
      label: 'Borough Code Chapter 51: Seasonal Rentals',
      href: 'https://ecode360.com/6677693',
    },
    {
      label: 'Lavallette Borough forms, including landlord registration',
      href: 'https://lavallette.org/forms.html',
    },
    {
      label: 'Borough Code Chapter 17: Certificates of Occupancy',
      href: 'https://ecode360.com/6676180',
    },
    {
      label: 'Borough Code Chapter 48A: Property Maintenance',
      href: 'https://ecode360.com/13555736',
    },
  ],
  seasonTitle: 'Peak summer, shoulder season, and winter care',
  seasonIntro:
    'Lavallette revenue follows the shore calendar. The practical levers are week-long summer stays, leftover-night fill, shoulder weekends, and off-season property care. We do not publish invented nightly rates or occupancy percentages for Lavallette.',
  seasons: [
    {
      title: 'Peak summer: Memorial Day to Labor Day',
      body: 'Family weeks are the backbone of many Lavallette calendars. Dynamic pricing should still move with remaining inventory, holidays, and weather, but minimum stays often stay longer than in a boardwalk town. A Saturday-to-Saturday pattern can work well when demand supports it. Turnover day needs enough time for a full clean, outdoor reset, and inspection before the next family arrives.',
    },
    {
      title: 'Shoulder seasons: May, June, September, and October',
      body: 'May and June can mix early seasonal stays with weekend demand. September and October often shift toward shorter family or couple weekends after schools reopen. Pricing and minimum stays should follow that change. The home still needs to feel finished, not half-closed, because shoulder guests compare Lavallette with quieter weeks on the same island.',
    },
    {
      title: 'Off-season care and flexible mid-term stays',
      body: 'Winter work is about protecting a coastal house: heat, plumbing, storm readiness, exterior checks, and moisture control. Some owners consider mid-term stays when those stays fit Borough rules and the owner’s goals. Off-season use should never replace summer registration, insurance, and maintenance standards.',
    },
    {
      title: 'How pricing levers work without invented numbers',
      body: 'Useful Lavallette levers include protecting high-demand summer weeks, setting minimum stays that match family travel, filling orphan nights after a cancellation, and keeping the listing accurate on parking, beach gear, and sleeping layout. Rate changes should follow remaining demand and calendar gaps. They should not rely on published averages that this page cannot verify.',
    },
  ],
  servicesTitle: 'What Suite Capacity handles in Lavallette',
  services: [
    {
      title: 'Family-stay operations',
      body: 'We set house rules, check-in, and turnover standards for guests who often stay a week and expect a complete home, not a hotel room.',
    },
    {
      title: 'Neighborhood-aware screening',
      body: 'Guest communication covers occupancy, parking, quiet hours, and trash so the stay fits a residential Lavallette block.',
    },
    {
      title: 'Registration and property readiness',
      body: 'We help owners keep landlord registration, insurance paperwork, detector readiness, and maintenance items on the operating checklist.',
    },
    {
      title: 'Repeat-guest communication',
      body: 'Returning families get clear arrival notes, local beach and parking guidance, and a house that matches the listing. That consistency is how Lavallette owners keep the same weeks on the calendar.',
    },
  ],
  faqs: [
    {
      question: 'How does Lavallette define a seasonal rental?',
      answer:
        'Borough Code Chapter 51 defines a seasonal rental as residential accommodations rented for less than one year and including any part of the period from May 15 to September 15. Confirm the current definition with the Borough before you advertise.',
    },
    {
      question: 'Does Lavallette require landlord registration?',
      answer:
        'Yes. The Borough forms page lists Landlord / Business Owner Registration and a Liability Insurance Certificate. Owners must complete that registration and submit the insurance certificate with the Borough.',
    },
    {
      question: 'What happens if a Lavallette seasonal rental has substantiated complaints?',
      answer:
        'Chapter 51 addresses disorderly conduct and substantiated complaints under N.J.S.A. 40:48-2.12o. If substantiated complaints accumulate, the process can include a bond requirement of $500 to $5,000 and lease injunctions. Owners should review the current ordinance and keep guest conduct under control.',
    },
    {
      question: 'What safety and maintenance rules should Lavallette owners know?',
      answer:
        'Owners should keep the property in compliance with smoke and carbon monoxide detector requirements and property maintenance standards, including Borough Code Chapter 17 and Chapter 48A. Confirm current inspection and maintenance expectations with Lavallette.',
    },
    {
      question: 'Is Lavallette a good fit for weekly family rentals?',
      answer:
        'Lavallette is a family-oriented barrier island borough, and many guests look for weekly or seasonal stays rather than nightlife-driven weekends. Calendar strategy usually works best when it protects strong summer weeks and still fills leftover nights.',
    },
    {
      question: 'Why do quiet-hour and occupancy rules matter in Lavallette?',
      answer:
        'Lavallette is a residential beach borough. Noise, parking, trash, and overcrowding can become neighbor complaints quickly. Clear house rules, screening, and local response protect both the owner and the chance of repeat bookings.',
    },
    {
      question: 'How should owners handle shoulder season in Lavallette?',
      answer:
        'May, June, September, and October can still draw weekend and family demand after peak summer weeks. Owners usually do better by adjusting minimum stays and pricing to that demand while keeping the home fully guest-ready.',
    },
    {
      question: 'How does Suite Capacity help Lavallette owners?',
      answer:
        'Suite Capacity manages listing, pricing, guest communication, screening, turnovers, and local coordination for Lavallette vacation rentals. Owners can request a free revenue audit and book a discovery call to review the property, the calendar, and the local operating plan.',
    },
  ],
};

export const TOWN_HUBS: Record<string, TownHubContent> = {
  [SEASIDE_HEIGHTS_HUB.slug]: SEASIDE_HEIGHTS_HUB,
  [LAVALLETTE_HUB.slug]: LAVALLETTE_HUB,
  ...Object.fromEntries(PHASE2_TOWN_HUBS.map((hub) => [hub.slug, hub])),
  ...Object.fromEntries(PHASE4_TOWN_HUBS.map((hub) => [hub.slug, hub])),
};

export function getTownHubBySlug(slug: string): TownHubContent | undefined {
  return TOWN_HUBS[slug];
}

export function townHubPlainText(hub: TownHubContent): string {
  const parts = [
    hub.heroLead,
    ...hub.positioning,
    ...hub.challenges.flatMap((item) => [item.title, item.body]),
    hub.ordinanceIntro,
    ...hub.ordinanceFacts.flatMap((item) => [item.title, item.body]),
    hub.ordinanceDisclaimer,
    hub.seasonIntro,
    ...hub.seasons.flatMap((item) => [item.title, item.body]),
    ...hub.services.flatMap((item) => [item.title, item.body]),
    ...hub.faqs.flatMap((item) => [item.question, item.answer]),
  ];
  return parts.join(' ');
}
