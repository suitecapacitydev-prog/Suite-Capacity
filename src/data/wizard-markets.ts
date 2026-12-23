import { Waves, LucideIcon } from 'lucide-react';

export interface WizardMarket {
  id: string;
  name: string;
  desc: string;
  status: 'active' | 'coming-soon';
  icon: LucideIcon;
  towns: string[];
}

export const WIZARD_MARKETS: WizardMarket[] = [
  {
    id: 'seaside-heights-airbnb-management',
    name: 'Seaside Heights',
    desc: 'Boardwalk-driven summer demand hub on the barrier island.',
    status: 'active',
    icon: Waves,
    towns: ['seaside heights'],
  },
  {
    id: 'seaside-park-airbnb-management',
    name: 'Seaside Park',
    desc: 'Quieter barrier-island stretch favored by families and repeat guests.',
    status: 'active',
    icon: Waves,
    towns: ['seaside park'],
  },
  {
    id: 'lavallette-airbnb-management',
    name: 'Lavallette',
    desc: 'Family-oriented peninsula with strong weekly and seasonal demand.',
    status: 'active',
    icon: Waves,
    towns: ['lavallette'],
  },
  {
    id: 'ortley-beach-airbnb-management',
    name: 'Ortley Beach',
    desc: 'Intimate barrier-island community between Lavallette and Seaside Park.',
    status: 'active',
    icon: Waves,
    towns: ['ortley beach', 'ortley'],
  },
  {
    id: 'mantoloking-airbnb-management',
    name: 'Mantoloking',
    desc: 'Exclusive barrier island between the Atlantic and Barnegat Bay.',
    status: 'active',
    icon: Waves,
    towns: ['mantoloking'],
  },
  {
    id: 'bay-head-airbnb-management',
    name: 'Bay Head',
    desc: 'Prestigious north-shore village with Victorian charm and bay access.',
    status: 'active',
    icon: Waves,
    towns: ['bay head'],
  },
  {
    id: 'point-pleasant-airbnb-management',
    name: 'Point Pleasant Beach',
    desc: 'Boardwalk and Manasquan Inlet market with a seasonal summer window.',
    status: 'active',
    icon: Waves,
    towns: ['point pleasant beach', 'point pleasant'],
  },
  {
    id: 'toms-river-airbnb-management',
    name: 'Toms River',
    desc: 'Mainland 30-day rentals and barrier island seasonal stays.',
    status: 'active',
    icon: Waves,
    towns: ['toms river', 'normandy beach'],
  },
  {
    id: 'ocean-gate-airbnb-management',
    name: 'Ocean Gate',
    desc: 'Quiet bay-front borough with strong local appeal and easy Toms River access.',
    status: 'active',
    icon: Waves,
    towns: ['ocean gate'],
  },
  {
    id: 'belmar-airbnb-management',
    name: 'Belmar',
    desc: 'Monmouth County beach and marina town with summer and weekend demand.',
    status: 'active',
    icon: Waves,
    towns: ['belmar'],
  },
  {
    id: 'asbury-park-airbnb-management',
    name: 'Asbury Park',
    desc: 'Owner-occupied STR rules, with 31-day stays for non-owner-occupied homes.',
    status: 'active',
    icon: Waves,
    towns: ['asbury park'],
  },
  {
    id: 'wildwood-airbnb-management',
    name: 'Wildwood',
    desc: 'Boardwalk and free-beach family market on Wildwood Island.',
    status: 'active',
    icon: Waves,
    towns: ['wildwood', 'city of wildwood', 'north wildwood', 'wildwood crest', 'west wildwood'],
  },
  {
    id: 'long-beach-island-airbnb-management',
    name: 'Long Beach Island',
    desc: 'Eighteen-mile barrier island spanning six separate municipalities.',
    status: 'active',
    icon: Waves,
    towns: [
      'long beach island',
      'lbi',
      'barnegat light',
      'harvey cedars',
      'surf city',
      'ship bottom',
      'long beach township',
      'north beach haven',
      'south beach haven',
      'brant beach',
      'loveladies',
      'holgate',
    ],
  },
  {
    id: 'beach-haven-airbnb-management',
    name: 'Beach Haven',
    desc: 'Walkable historic Queen City district on Long Beach Island.',
    status: 'active',
    icon: Waves,
    towns: ['beach haven'],
  },
  {
    id: 'ocean-city-airbnb-management',
    name: 'Ocean City',
    desc: 'Family resort market with weekly summer and shoulder-season stays.',
    status: 'active',
    icon: Waves,
    towns: ['ocean city'],
  },
  {
    id: 'cape-may-airbnb-management',
    name: 'Cape May',
    desc: 'Coming Soon. Victorian Cape May market with a distinct seasonal calendar.',
    status: 'coming-soon',
    icon: Waves,
    towns: ['cape may'],
  },
];

export function getWizardMarketById(id: string): WizardMarket | undefined {
  return WIZARD_MARKETS.find((m) => m.id === id);
}

function normalizeTownQuery(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/[+_]+/g, ' ')
    .replace(/-/g, ' ')
    .replace(/\s+/g, ' ');
}

export function getWizardMarketByTownQuery(query: string): WizardMarket | undefined {
  const normalized = normalizeTownQuery(query);
  if (!normalized) return undefined;

  const exact = WIZARD_MARKETS.find((market) => {
    if (normalizeTownQuery(market.name) === normalized) return true;
    if (normalizeTownQuery(market.id.replace(/-airbnb-management$/, '')) === normalized) {
      return true;
    }
    return market.towns.some((town) => town === normalized);
  });
  if (exact) return exact;

  if (
    normalized === 'long beach island beach haven' ||
    normalized === 'lbi beach haven'
  ) {
    return WIZARD_MARKETS.find((market) => market.id === 'long-beach-island-airbnb-management');
  }

  if (normalized === 'wildwood cape may') {
    return WIZARD_MARKETS.find((market) => market.id === 'wildwood-airbnb-management');
  }

  return getWizardMarketByAddress(normalized);
}


export function getWizardMarketByAddress(address: string): WizardMarket | undefined {
  const addr = address.toLowerCase();
  const matches = WIZARD_MARKETS.flatMap((market) =>
    market.towns.map((town) => ({ town, market }))
  );
  matches.sort((a, b) => b.town.length - a.town.length);
  return matches.find(({ town }) => addr.includes(town))?.market;
}

export function getWizardMarketMultiplier(market?: WizardMarket): number {
  return market?.status === 'active' ? 1.35 : 1.15;
}

export function getWizardMarketStatusLabel(market?: WizardMarket): string {
  if (!market) return 'Active';
  return market.status === 'coming-soon' ? 'Coming Soon' : 'Active';
}
