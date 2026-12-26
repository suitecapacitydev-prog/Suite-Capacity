import type { Metadata } from 'next';
import Link from 'next/link';
import SiteShell from '@/components/layout/site-shell';
import { JsonLd } from '@/components/seo/json-ld';
import { MonthlyRevenueBars } from '@/components/seo/monthly-revenue-bars';
import { RevenueAuditForm } from '@/components/seo/revenue-audit-form';
import { OwnerResourceLinks } from '@/components/seo/owner-resource-links';
import { StrBlueprintCallout, wizardBlueprintHref } from '@/components/seo/str-blueprint-cta';
import { Button } from '@/components/ui/button';
import {
  BOUTIQUE_HOTEL_CASE_STUDY_PATH,
  CASE_STUDIES_PATH,
  SEASIDE_PARK_CASE_STUDY_IMAGE,
  SEASIDE_PARK_CASE_STUDY_PATH,
  SEASIDE_PARK_MONTHLY,
  SEASIDE_PARK_REVIEWS,
} from '@/data/case-studies';
import { articleJsonLd, breadcrumbJsonLd } from '@/lib/schema';
import { SITE_EMAIL, SITE_PHONE } from '@/lib/site-config';
import { Phone, Sparkles, TrendingUp } from 'lucide-react';

const HEADLINE =
  'From ~$15,000 Self-Managed to $78,953 Gross Booking Volume in Seaside Park';
const DESCRIPTION =
  'Verified 2026 Hostaway results for 1112 NE Central Ave in Seaside Park: $78,952.61 gross booking volume after an owner-reported ~$15,000 self-managed 2025 baseline.';

export const metadata: Metadata = {
  title: `${HEADLINE} | Suite Capacity`,
  description: DESCRIPTION,
  alternates: {
    canonical: SEASIDE_PARK_CASE_STUDY_PATH,
  },
};

const METRICS = [
  { value: '$78,952.61', label: 'Gross booking volume' },
  { value: '34', label: 'Confirmed bookings' },
  { value: '205', label: 'Nights booked' },
  { value: '57.5%', label: 'Calendar 2026 occupancy' },
  { value: '$398.75', label: 'Average gross nightly rate' },
  { value: '9.7 / 10', label: '20 published guest reviews' },
] as const;

export default function SeasideParkCaseStudyPage() {
  return (
    <SiteShell>
      <JsonLd
        data={[
          articleJsonLd({
            headline: HEADLINE,
            description: DESCRIPTION,
            path: SEASIDE_PARK_CASE_STUDY_PATH,
            datePublished: '2026-12-26',
            dateModified: '2026-12-26',
            image: SEASIDE_PARK_CASE_STUDY_IMAGE,
          }),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Case Studies', path: CASE_STUDIES_PATH },
            { name: '1112 NE Central, Seaside Park', path: SEASIDE_PARK_CASE_STUDY_PATH },
          ]),
        ]}
      />

      <section className="pt-32 pb-16 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <nav className="text-sm font-semibold text-black/45 mb-8">
            <Link href="/" className="hover:text-primary">Home</Link>
            <span className="mx-2">/</span>
            <Link href={CASE_STUDIES_PATH} className="hover:text-primary">Case Studies</Link>
            <span className="mx-2">/</span>
            <span className="text-black/70">Seaside Park beach home</span>
          </nav>
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-widest">
              Single-Family Beach Home
            </span>
            <span className="px-3 py-1 rounded-full bg-gray-50 border border-black/10 text-black/60 text-xs font-black uppercase tracking-widest">
              Seaside Park
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-8 leading-[1.1]">
            {HEADLINE}
          </h1>
          <p className="text-xl text-black/60 font-medium mb-10 leading-relaxed">
            1112 NE Central Ave, Seaside Park, NJ 08752 is a 3-bedroom, 2.5-bath beach home one block from the beach, with a deck, Peloton, off-street parking, and 6 beach passes. Suite Capacity took over full-service management at the beginning of 2026.
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8">
            <Link href={wizardBlueprintHref('Seaside Park')}>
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
          <a href={SITE_PHONE.telHref} className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-black/50 hover:text-primary">
            <Phone className="w-4 h-4" /> {SITE_PHONE.display}
          </a>
        </div>
      </section>

      <section className="pb-16 bg-white">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="aspect-[21/9] rounded-3xl overflow-hidden shadow-xl border border-black/5">
            <img
              src={SEASIDE_PARK_CASE_STUDY_IMAGE}
              alt="3-bedroom Seaside Park beach home at 1112 NE Central Ave"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-primary/5 border-y border-black/5">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {METRICS.map((metric) => (
              <div key={metric.label} className="rounded-2xl bg-white border border-black/5 p-6">
                <p className="text-3xl font-black text-primary mb-2">{metric.value}</p>
                <p className="text-sm font-semibold text-black/55">{metric.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-4xl space-y-6 text-lg text-black/70 font-medium leading-relaxed">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-black mb-4">The property</h2>
          <p>
            The home sits at 1112 NE Central Ave, Seaside Park, NJ 08752. It is a 3-bedroom, 2.5-bath beach house one block from the beach. Guest-facing features include a deck, a Peloton, off-street parking, and 6 beach passes.
          </p>
        </div>
      </section>

      <section className="py-20 bg-gray-50 border-t border-black/5">
        <div className="container mx-auto px-6 max-w-4xl space-y-6 text-lg text-black/70 font-medium leading-relaxed">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-black mb-4">
            2025 challenge: owner-reported self-management
          </h2>
          <p>
            The owner self-managed the home in 2025 and reported approximately $15,000 in gross booking volume. That 2025 baseline is owner-reported self-management performance. It is not independently verified in Hostaway.
          </p>
          <p>
            During that self-managed year, the owner ran into inefficiencies in marketing, dynamic pricing, linens, cleaning turnovers, and guest relationships.
          </p>
        </div>
      </section>

      <StrBlueprintCallout town="Seaside Park" />

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-4xl space-y-6 text-lg text-black/70 font-medium leading-relaxed">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-black mb-4">
            Suite Capacity takeover at the beginning of 2026
          </h2>
          <p>
            Beginning in 2026, Suite Capacity took over full-service, hands-off management across Airbnb, Vrbo, Booking.com, and Google. The operating plan included daily dynamic pricing, linen and supply management, managed turnovers with quality checks, 24/7 guest messaging and review management, and capturing off-season mid-term demand.
          </p>
        </div>
      </section>

      <section className="py-20 bg-gray-50 border-t border-black/5">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-4 text-center">
            Verified 2026 Hostaway results
          </h2>
          <p className="text-lg text-black/60 font-medium leading-relaxed mb-10 text-center max-w-3xl mx-auto">
            Confirmed arrivals in 2026, pulled December 26, 2026. Gross booking volume uses Hostaway total price.
          </p>
          <div className="space-y-5 text-lg text-black/70 font-medium leading-relaxed">
            <div className="p-7 rounded-2xl bg-white border border-black/5">
              <h3 className="text-lg font-black mb-2 text-black">Gross booking volume</h3>
              <p>
                $78,952.61, about 5.3× the owner-reported ~$15,000 2025 baseline, or +$63,952.61. Excluding a $600 refundable Vrbo damage deposit, gross booking volume is $78,352.61.
              </p>
            </div>
            <div className="p-7 rounded-2xl bg-white border border-black/5">
              <h3 className="text-lg font-black mb-2 text-black">Revenue breakdown</h3>
              <p>
                $63,007.45 nightly accommodation revenue, $7,175.00 cleaning fees, $7,990.16 lodging/sales taxes, $180.00 fees/adjustments, and $600.00 refundable damage deposit.
              </p>
            </div>
            <div className="p-7 rounded-2xl bg-white border border-black/5">
              <h3 className="text-lg font-black mb-2 text-black">Bookings, nights, occupancy, and rate</h3>
              <p>
                34 confirmed bookings (33 paid + 1 direct stay recorded at $0). 205 nights booked (198 paid). Calendar 2026 occupancy was 57.5% (210 of 365 nights, including 5 nights of a December 19, 2025 arrival). Average gross nightly rate was $398.75, calculated as gross booking volume ÷ 198 paid nights.
              </p>
            </div>
            <div className="p-7 rounded-2xl bg-white border border-black/5">
              <h3 className="text-lg font-black mb-2 text-black">Guest reviews</h3>
              <p>9.7 / 10 (4.85 / 5) across 20 published guest reviews.</p>
            </div>
            <div className="p-7 rounded-2xl bg-white border border-black/5">
              <h3 className="text-lg font-black mb-2 text-black">Channel breakdown</h3>
              <p>
                Airbnb: 30 bookings, $71,523.53 / 90.6%. Vrbo: 2 bookings, $6,429.08 / 8.1%. Direct: 2 bookings, $1,000.00 / 1.3%.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-4 text-center">
            Monthly gross booking volume
          </h2>
          <p className="text-lg text-black/60 font-medium leading-relaxed mb-10 text-center max-w-3xl mx-auto">
            Monthly figures are prorated by nights stayed. The calendar-year total of those monthly amounts is $80,046.22. December was driven by a 58-night November 1–December 29 stay at $19,026.48.
          </p>
          <MonthlyRevenueBars
            rows={SEASIDE_PARK_MONTHLY}
            caption="Prorated monthly gross booking volume by nights stayed, calendar year 2026."
          />
          <div className="overflow-x-auto rounded-3xl border border-black/10 shadow-sm mt-8">
            <table className="min-w-[640px] w-full text-left text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-4 font-black">Month</th>
                  <th className="p-4 font-black">Gross booking volume</th>
                  <th className="p-4 font-black">Nights</th>
                  <th className="p-4 font-black">Occupancy</th>
                </tr>
              </thead>
              <tbody>
                {SEASIDE_PARK_MONTHLY.map((row) => (
                  <tr key={row.month} className="border-t border-black/5">
                    <th className="p-4 font-bold text-black/80">{row.month}</th>
                    <td className="p-4 text-black/70">{row.revenue}</td>
                    <td className="p-4 text-black/70">{row.nights}</td>
                    <td className="p-4 text-black/70">{row.occupancy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50 border-t border-black/5">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-10 text-center">
            Verified guest review quotes
          </h2>
          <div className="space-y-4">
            {SEASIDE_PARK_REVIEWS.map((review) => (
              <blockquote key={review.source} className="p-7 rounded-2xl bg-white border border-black/5">
                <p className="text-lg text-black/75 leading-relaxed mb-4">“{review.quote}”</p>
                <footer className="text-sm font-semibold text-black/50">{review.source}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-t border-black/5">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl font-black tracking-tight mb-6 text-center">Source notes</h2>
          <p className="text-lg text-black/70 font-medium leading-relaxed">
            The 2025 baseline is owner-reported self-management performance and is not independently verified in Hostaway. 2026 figures are verified Hostaway confirmed reservations as of December 26, 2026. Past results do not guarantee future earnings.
          </p>
        </div>
      </section>

      <section className="py-16 bg-primary/5 border-y border-black/5">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl font-black tracking-tight mb-6 text-center">Related pages</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Link href="/seaside-park-airbnb-management" className="p-6 rounded-2xl bg-white border border-black/5 hover:border-primary/20 hover:shadow-lg transition-all">
              <span className="font-bold text-black/80">Seaside Park Airbnb management</span>
            </Link>
            <Link href={BOUTIQUE_HOTEL_CASE_STUDY_PATH} className="p-6 rounded-2xl bg-white border border-black/5 hover:border-primary/20 hover:shadow-lg transition-all">
              <span className="font-bold text-black/80">Jersey Shore Stay boutique hotel case study</span>
            </Link>
          </div>
          <p className="mt-8 text-sm text-black/55 text-center">
            Questions: {SITE_EMAIL} · {SITE_PHONE.display}
          </p>
        </div>
      </section>

      <section id="revenue-audit" className="py-20 bg-white border-t border-black/5">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-4">
              Free Seaside Park revenue audit
            </h2>
            <p className="text-lg text-black/60 font-medium leading-relaxed">
              Share a few property details. We will open the discovery call calendar so you can review pricing, calendar strategy, and local operations with the Suite Capacity team.
            </p>
          </div>
          <div className="rounded-3xl border border-black/10 bg-gray-50 p-6 md:p-8 shadow-sm">
            <RevenueAuditForm town="Seaside Park" />
          </div>
        </div>
      </section>

      <OwnerResourceLinks currentPath={SEASIDE_PARK_CASE_STUDY_PATH} />
    </SiteShell>
  );
}
