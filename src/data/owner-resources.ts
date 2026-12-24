export const STR_LAWS_PATH = '/jersey-shore-short-term-rental-laws';
export const COMPARISON_PATH = '/jersey-shore-airbnb-management-vs-evolve-vacasa-awning';

export const OWNER_RESOURCE_LINKS = [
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
  return [
    ...COVERED_TOWN_HUBS.filter((town) => town.href !== currentHref).map((town) => ({
      label: `${town.name} owner hub`,
      href: town.href,
    })),
    ...OWNER_RESOURCE_LINKS,
  ];
}
