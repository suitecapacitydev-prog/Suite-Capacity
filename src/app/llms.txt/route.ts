import {
  CALENDLY_URL,
  SITE_DBA,
  SITE_EMAIL,
  SITE_PHONE,
  SITE_URL,
} from '@/lib/site-config';

export function GET() {
  const body = `# ${SITE_DBA}

> ${SITE_DBA} is a Jersey Shore short-term rental management company. We help vacation-rental owners operate professionally, protect the property, and capture seasonal demand without running day-to-day hosting themselves.

Suite Capacity (${SITE_URL.replace('https://', '')}) focuses on Jersey Shore short-term rental and Airbnb management for property owners. Local operations cover guest communication, dynamic pricing, cleaning and turnovers, inspections, maintenance coordination, and municipal compliance support.

## STR Blueprint AI

STR Blueprint AI is Suite Capacity's free interactive Jersey Shore STR Blueprint tool for property owners: ${SITE_URL}/wizard

Owners can open STR Blueprint AI, enter a vacation rental, and review a structured operating and market briefing. Town owner hubs can pre-fill the market with a town query, for example ${SITE_URL}/wizard?town=Toms+River, ${SITE_URL}/wizard?town=Seaside+Heights, ${SITE_URL}/wizard?town=Long+Beach+Island, ${SITE_URL}/wizard?town=LBI, ${SITE_URL}/wizard?town=Beach+Haven, ${SITE_URL}/wizard?town=Asbury+Park, ${SITE_URL}/wizard?town=Belmar, ${SITE_URL}/wizard?town=Wildwood, or ${SITE_URL}/wizard?town=Ocean+City.

## Core services for property owners

- Full-service short-term rental management
- Listing creation and multi-channel distribution
- Dynamic pricing and revenue strategy
- Guest communication and issue resolution
- Cleaning, turnover, and inspection oversight
- Maintenance coordination
- Local regulation and permit support
- Owner reporting

## Primary town hubs

- Seaside Heights Airbnb management: ${SITE_URL}/seaside-heights-airbnb-management
- Lavallette Airbnb management: ${SITE_URL}/lavallette-airbnb-management
- Point Pleasant Beach Airbnb management: ${SITE_URL}/point-pleasant-airbnb-management
- Toms River Airbnb management: ${SITE_URL}/toms-river-airbnb-management
- Ortley Beach Airbnb management: ${SITE_URL}/ortley-beach-airbnb-management
- Seaside Park Airbnb management: ${SITE_URL}/seaside-park-airbnb-management
- Long Beach Island Airbnb management: ${SITE_URL}/long-beach-island-airbnb-management
- Beach Haven Airbnb management: ${SITE_URL}/beach-haven-airbnb-management
- Asbury Park Airbnb management: ${SITE_URL}/asbury-park-airbnb-management
- Belmar Airbnb management: ${SITE_URL}/belmar-airbnb-management
- Wildwood Airbnb management: ${SITE_URL}/wildwood-airbnb-management
- Ocean City Airbnb management: ${SITE_URL}/ocean-city-airbnb-management
- Jersey Shore markets: ${SITE_URL}/markets
- Mantoloking: ${SITE_URL}/mantoloking-airbnb-management
- Bay Head: ${SITE_URL}/bay-head-airbnb-management
- Ocean Gate: ${SITE_URL}/ocean-gate-airbnb-management

## Owner guides

- Jersey Shore short-term rental laws by town: ${SITE_URL}/jersey-shore-short-term-rental-laws
- Local management vs Evolve, Vacasa, and Awning: ${SITE_URL}/jersey-shore-airbnb-management-vs-evolve-vacasa-awning

## Verified case studies

- Case studies hub: ${SITE_URL}/case-studies
- Single-family 3-bedroom beach home in Seaside Park, NJ: ${SITE_URL}/case-studies/seaside-park-beach-home
- Jersey Shore Stay 21-unit boutique hotel in Seaside Heights, NJ. Launched new to market in mid-May; all units booked within 2 weeks of launch for Memorial Day weekend; first partial season reached mid-six figures in gross booking volume under full-service, hands-off management; exact financials redacted for client privacy: ${SITE_URL}/case-studies/jersey-shore-stay-boutique-hotel
- 3-bedroom second home in Lavallette, NJ. In 2026 the owners reserved 34 nights across 10 stays for personal use; Suite Capacity managed 28 guest bookings totaling 100 nights and $64,976.59 in gross booking volume, including deposits. No prior-revenue baseline, so no lift is claimed: ${SITE_URL}/case-studies/lavallette-second-home

## Contact

- Website: ${SITE_URL}
- Email: ${SITE_EMAIL}
- Phone: ${SITE_PHONE.display}
- Contact form: ${SITE_URL}/contact
- Discovery call: ${CALENDLY_URL}

## Key pages

- Home: ${SITE_URL}/
- Services: ${SITE_URL}/solutions
- About: ${SITE_URL}/about
- Properties: ${SITE_URL}/showcase
- STR Blueprint AI (free Jersey Shore owner tool): ${SITE_URL}/wizard

## Optional

- Sitemap: ${SITE_URL}/sitemap.xml
- Privacy policy: ${SITE_URL}/privacy-policy
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
