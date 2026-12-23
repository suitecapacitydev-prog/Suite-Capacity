import type { Metadata } from 'next';
import { Suspense } from 'react';
import SiteShell from '@/components/layout/site-shell';
import { JsonLd } from '@/components/seo/json-ld';
import { RevenueIntelligenceWizard } from '@/components/wizard/intelligence-wizard';
import { wizardApplicationJsonLd } from '@/lib/schema';
import { SITE_DBA, SITE_URL } from '@/lib/site-config';

const WIZARD_PATH = '/wizard';
const WIZARD_URL = `${SITE_URL}${WIZARD_PATH}`;
const WIZARD_TITLE = 'Free Jersey Shore STR Blueprint AI | Suite Capacity';
const WIZARD_DESCRIPTION =
  'Use Suite Capacity Property Management’s free STR Blueprint AI to review a Jersey Shore vacation rental. Property owners can enter a home, inspect operations, and get a structured owner briefing.';

export const metadata: Metadata = {
  title: WIZARD_TITLE,
  description: WIZARD_DESCRIPTION,
  alternates: {
    canonical: WIZARD_URL,
  },
  openGraph: {
    title: WIZARD_TITLE,
    description: WIZARD_DESCRIPTION,
    url: WIZARD_URL,
    siteName: SITE_DBA,
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: WIZARD_TITLE,
    description: WIZARD_DESCRIPTION,
  },
};

export default function WizardPage() {
    return (
        <SiteShell>
            <JsonLd data={wizardApplicationJsonLd()} />
            <div className="min-h-screen pt-24 pb-12 bg-background/50">
                <div className="container mx-auto px-6 text-center space-y-4 mb-8">
                    <h1 className="text-4xl md:text-5xl font-bold tracking-tight">STR Blueprint AI</h1>
                    <p className="text-black opacity-70 text-lg">Free Jersey Shore analysis of your STR asset performance and growth potential.</p>
                </div>

                <Suspense fallback={null}>
                    <RevenueIntelligenceWizard />
                </Suspense>
            </div>
        </SiteShell>
    );
}
