import { getMarketBySlug, getSubMarketBySlug, toClientMarket } from '@/data/markets';
import { getTownHubBySlug } from '@/data/town-hubs';
import { MarketHubView } from '@/components/seo/market-hub-view';
import { LocalSubpageView } from '@/components/seo/local-subpage-view';
import { TownHubView } from '@/components/seo/town-hub-view';
import { JsonLd } from '@/components/seo/json-ld';
import { faqPageJsonLd } from '@/lib/schema';
import { SITE_URL } from '@/lib/site-config';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

interface LocationPageProps {
  params: Promise<{
    locationSlug: string;
  }>;
}

export async function generateMetadata({ params }: LocationPageProps): Promise<Metadata> {
  const { locationSlug } = await params;
  const hub = getTownHubBySlug(locationSlug);

  if (hub) {
    return {
      title: `${hub.name} Airbnb & Short-Term Rental Management | Suite Capacity`,
      description: hub.heroLead,
      alternates: {
        canonical: `/${locationSlug}`,
      },
    };
  }

  const market = getMarketBySlug(locationSlug);
  if (market) {
    return {
      title: `${market.name} Airbnb Management Service | Suite Capacity`,
      description: `Maximize your STR revenue in ${market.name} with our local operations and dynamic pricing. ${market.revenueContext}`,
      alternates: {
        canonical: `/${locationSlug}`,
      },
    };
  }

  const subMarketData = getSubMarketBySlug(locationSlug);
  if (subMarketData) {
    const { subMarket } = subMarketData;
    return {
      title: `${subMarket.name} Airbnb Management & Local Operations | Suite Capacity`,
      description: `Premium short-term rental management in ${subMarket.name}. We handle everything from pricing to local maintenance and guest support.`,
      alternates: {
        canonical: `/${locationSlug}`,
      },
    };
  }

  return {};
}

export default async function LocationPage({ params }: LocationPageProps) {
  const { locationSlug } = await params;
  const hub = getTownHubBySlug(locationSlug);

  if (hub) {
    const subMarketData = getSubMarketBySlug(locationSlug);
    if (!subMarketData) {
      notFound();
    }

    return (
      <>
        <JsonLd data={faqPageJsonLd(hub.faqs, `${SITE_URL}/${hub.slug}`)} />
        <TownHubView market={toClientMarket(subMarketData.market)} hub={hub} />
      </>
    );
  }

  const market = getMarketBySlug(locationSlug);
  if (market) {
    return <MarketHubView market={toClientMarket(market)} />;
  }

  const subMarketData = getSubMarketBySlug(locationSlug);
  if (subMarketData) {
    return (
      <LocalSubpageView
        market={toClientMarket(subMarketData.market)}
        subMarket={subMarketData.subMarket}
      />
    );
  }

  notFound();
}
