export const STR_LAWS_PATH = '/jersey-shore-short-term-rental-laws';
export const COMPARISON_PATH = '/jersey-shore-airbnb-management-vs-evolve-vacasa-awning';
export const CASE_STUDIES_PATH = '/case-studies';
export const SEASIDE_PARK_CASE_STUDY_PATH = '/case-studies/seaside-park-beach-home';
export const BOUTIQUE_HOTEL_CASE_STUDY_PATH = '/case-studies/jersey-shore-stay-boutique-hotel';
export const LAVALLETTE_CASE_STUDY_PATH = '/case-studies/lavallette-second-home';

export const OWNER_RESOURCE_LINKS = [
  {
    label: 'Verified owner case studies',
    href: CASE_STUDIES_PATH,
  },
  {
    label: 'Jersey Shore STR ordinance and permit guide',
    href: STR_LAWS_PATH,
  },
  {
    label: 'Local management vs Evolve, Vacasa, and Awning',
    href: COMPARISON_PATH,
  },
] as const;

export const COVERED_TOWN_HUBS = [
  { name: 'Seaside Heights', href: '/seaside-heights-airbnb-management' },
  { name: 'Lavallette', href: '/lavallette-airbnb-management' },
  { name: 'Point Pleasant Beach', href: '/point-pleasant-airbnb-management' },
  { name: 'Toms River', href: '/toms-river-airbnb-management' },
  { name: 'Ortley Beach', href: '/ortley-beach-airbnb-management' },
  { name: 'Seaside Park', href: '/seaside-park-airbnb-management' },
  { name: 'Long Beach Island', href: '/long-beach-island-airbnb-management' },
  { name: 'Beach Haven', href: '/beach-haven-airbnb-management' },
  { name: 'Asbury Park', href: '/asbury-park-airbnb-management' },
  { name: 'Belmar', href: '/belmar-airbnb-management' },
  { name: 'Wildwood', href: '/wildwood-airbnb-management' },
  { name: 'Ocean City', href: '/ocean-city-airbnb-management' },
] as const;

export function townHubRelatedLinks(currentHref: string) {
  const caseStudyLinks =
    currentHref === '/seaside-park-airbnb-management'
      ? [
          {
            label: 'Seaside Park case study: 3-bedroom beach home',
            href: SEASIDE_PARK_CASE_STUDY_PATH,
          },
        ]
      : currentHref === '/seaside-heights-airbnb-management'
        ? [
            {
              label: 'Jersey Shore Stay boutique hotel case study',
              href: BOUTIQUE_HOTEL_CASE_STUDY_PATH,
            },
          ]
        : currentHref === '/lavallette-airbnb-management'
          ? [
              {
                label: 'Lavallette case study: second home',
                href: LAVALLETTE_CASE_STUDY_PATH,
              },
            ]
          : [];

  return [
    ...caseStudyLinks,
    ...COVERED_TOWN_HUBS.filter((town) => town.href !== currentHref).map((town) => ({
      label: `${town.name} owner hub`,
      href: town.href,
    })),
    ...OWNER_RESOURCE_LINKS,
  ];
}
