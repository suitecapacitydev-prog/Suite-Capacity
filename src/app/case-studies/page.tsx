import type { Metadata } from 'next';
import Link from 'next/link';
import SiteShell from '@/components/layout/site-shell';
import { JsonLd } from '@/components/seo/json-ld';
import { RevenueAuditForm } from '@/components/seo/revenue-audit-form';
import { OwnerResourceLinks } from '@/components/seo/owner-resource-links';
import { StrBlueprintCallout } from '@/components/seo/str-blueprint-cta';
import { Button } from '@/components/ui/button';
import { CASE_STUDY_CARDS, CASE_STUDIES_PATH } from '@/data/case-studies';
import { breadcrumbJsonLd, collectionPageJsonLd } from '@/lib/schema';
import { SITE_PHONE, SITE_URL } from '@/lib/site-config';
import { ArrowRight, Phone, Sparkles, TrendingUp } from 'lucide-react';

const PAGE_TITLE =
  'Jersey Shore Vacation Rental and Boutique Hotel Management Case Studies | Suite Capacity';
const PAGE_DESCRIPTION =
  'Verified Suite Capacity case studies for Jersey Shore vacation rental and boutique hotel management, including a Seaside Park beach home, a 21-unit Seaside Heights hotel, and a Lavallette second home.';

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: {
    canonical: CASE_STUDIES_PATH,
  },
};

export default function CaseStudiesPage() {
  return (
    <SiteShell>
      <JsonLd
        data={[
          collectionPageJsonLd({
            name: 'Jersey Shore vacation rental and boutique hotel management case studies',
            description: PAGE_DESCRIPTION,
            path: CASE_STUDIES_PATH,
            items: CASE_STUDY_CARDS.map((study) => ({
              name: study.title,
              path: study.href,
              description: study.summary,
            })),
          }),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Case Studies', path: CASE_STUDIES_PATH },
          ]),
        ]}
      />

      <section className="pt-32 pb-20 bg-white">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <p className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 text-primary text-xs font-black uppercase tracking-[0.2em] mb-6 border border-primary/20">
            Verified owner results
          </p>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-8 leading-[1.1]">
            Jersey Shore vacation rental and{' '}
            <span className="text-primary">boutique hotel case studies</span>
          </h1>
          <p className="text-xl text-black/60 font-medium mb-10 leading-relaxed max-w-3xl mx-auto">
            Suite Capacity Property Management publishes only verified local results. These three case studies cover a single-family Seaside Park beach home, a 21-unit Seaside Heights boutique hotel, and a 3-bedroom Lavallette second home, with confirmed reservation figures and clearly labeled owner-reported baselines where they exist.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/wizard">
              <Button className="h-14 px-8 rounded-2xl bg-primary text-white font-black uppercase tracking-widest gap-2 shadow-xl shadow-primary/20 border-none">
                Get Your Free STR Blueprint AI <Sparkles className="w-5 h-5" />
              </Button>
            </Link>
            <a href="#revenue-audit">
              <Button variant="outline" className="h-14 px-8 rounded-2xl font-black uppercase tracking-widest gap-2 border-2">
                Free revenue audit <TrendingUp className="w-5 h-5" />
              </Button>
            </a>
          </div>
          <a href={SITE_PHONE.telHref} className="mt-8 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-black/50 hover:text-primary">
            <Phone className="w-4 h-4" /> {SITE_PHONE.display}
          </a>
        </div>
      </section>

      <StrBlueprintCallout />

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-4 text-center">
            Verified case studies
          </h2>
          <p className="text-lg text-black/60 font-medium leading-relaxed mb-12 text-center max-w-3xl mx-auto">
            Each card leads with the high-level result. Open the full case study or book a discovery call for deeper operating details.
          </p>
          <div className="grid md:grid-cols-2 gap-8">
            {CASE_STUDY_CARDS.map((study) => (
              <article key={study.href} className="rounded-3xl border border-black/10 bg-gray-50 overflow-hidden flex flex-col">
                <div className="aspect-[16/9] overflow-hidden bg-black/5">
                  <img src={study.image} alt={study.imageAlt} className="w-full h-full object-cover" />
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-widest">
                      {study.badge}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-white border border-black/10 text-black/60 text-xs font-black uppercase tracking-widest">
                      {study.town}
                    </span>
                  </div>
                  <p className="text-sm font-black uppercase tracking-widest text-primary mb-2">
                    {study.propertyName} · {study.town}
                  </p>
                  <h3 className="text-2xl md:text-3xl font-black tracking-tight mb-4">{study.title}</h3>
                  <p className="text-black/65 leading-relaxed mb-6 flex-grow">{study.summary}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
                    {study.metrics.map((metric) => (
                      <div key={metric.label} className="rounded-2xl bg-white border border-black/5 p-3">
                        <p className="font-black text-primary text-base">{metric.value}</p>
                        <p className="text-[11px] text-black/50 font-semibold leading-snug mt-1">{metric.label}</p>
                      </div>
                    ))}
                  </div>
                  <Link
                    href={study.href}
                    className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest text-primary hover:underline"
                  >
                    Read the full case study <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary/5 border-t border-b border-black/5">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl font-black tracking-tight mb-6 text-center">How these results are sourced</h2>
          <p className="text-lg text-black/70 font-medium leading-relaxed">
            2026 Seaside Park figures are verified Hostaway confirmed reservations as of December 26, 2026. The 2025 Seaside Park baseline is owner-reported self-management performance and is not independently verified in Hostaway. Jersey Shore Stay figures cover the first partial season from April through November 24, 2026, pulled from Hostaway on November 25, 2026. Exact Jersey Shore Stay dollar figures are redacted for client privacy. No prior-year hotel baseline exists, so no year-over-year lift is claimed. Lavallette second home figures are from Suite Capacity&apos;s confirmed reservation records as of December 30, 2026. Gross booking volume of $64,976.59 includes deposits. There is no prior-revenue baseline for that home, so no lift is claimed. Past results do not guarantee future earnings.
          </p>
        </div>
      </section>

      <section id="revenue-audit" className="py-20 bg-white border-t border-black/5">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-4">
              Free Jersey Shore revenue audit
            </h2>
            <p className="text-lg text-black/60 font-medium leading-relaxed">
              Share a few property details. We will open the discovery call calendar so you can review pricing, calendar strategy, and local operations with the Suite Capacity team.
            </p>
          </div>
          <div className="rounded-3xl border border-black/10 bg-gray-50 p-6 md:p-8 shadow-sm">
            <RevenueAuditForm town="Jersey Shore" />
          </div>
        </div>
      </section>

      <OwnerResourceLinks currentPath={CASE_STUDIES_PATH} />
    </SiteShell>
  );
}
