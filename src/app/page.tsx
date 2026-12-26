import SiteShell from '@/components/layout/site-shell';
import { Hero } from '@/components/marketing/hero';
import { AsSeenIn } from '@/components/marketing/as-seen-in';
import { HomepageVideo } from '@/components/marketing/homepage-video';
import { HowItWorks } from '@/components/marketing/how-it-works';
import { WhatWeHandle } from '@/components/marketing/what-we-handle';
import { WhySuiteCapacity } from '@/components/marketing/why-suite-capacity';
import { PlatformSection } from '@/components/marketing/platform-section';
import { MarketsSection } from '@/components/marketing/markets-section';
import { STRBlueprint } from '@/components/marketing/str-blueprint';
import { VerifiedResults } from '@/components/marketing/verified-results';

export default function Home() {
  return (
    <SiteShell>
      <Hero />
      <VerifiedResults />
      <AsSeenIn />
      <HomepageVideo />
      <WhatWeHandle />
      <HowItWorks />
      <WhySuiteCapacity />
      <PlatformSection />
      <MarketsSection />
      <STRBlueprint />
    </SiteShell>
  );
}
