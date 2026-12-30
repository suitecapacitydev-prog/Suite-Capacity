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
  LAVALLETTE_CASE_STUDY_IMAGE,
  LAVALLETTE_CASE_STUDY_PATH,
  LAVALLETTE_MONTHLY,
  LAVALLETTE_REVIEWS,
  SEASIDE_PARK_CASE_STUDY_PATH,
} from '@/data/case-studies';
import { articleJsonLd, breadcrumbJsonLd } from '@/lib/schema';
import { SITE_EMAIL, SITE_PHONE } from '@/lib/site-config';
import { Phone, Sparkles, TrendingUp } from 'lucide-react';

const HEADLINE =
  'Lavallette Second Home: Time for the Owners, Income When Guests Stay';
const DESCRIPTION =
  'Verified 2026 results for a 3-bedroom second home in Lavallette, NJ: $64,976.59 gross booking volume, including deposits, across 28 paid guest bookings and 100 guest nights, while the owners reserved 34 nights across 10 stays.';

export const metadata: Metadata = {
  title: `${HEADLINE} | Suite Capacity`,
  description: DESCRIPTION,
  alternates: {
    canonical: LAVALLETTE_CASE_STUDY_PATH,
  },
};

const METRICS = [
  { value: '$64,976.59', label: 'Gross booking volume, including deposits' },
  { value: '28', label: 'Confirmed paid bookings, 100 nights' },
  { value: '34', label: 'Owner nights across 10 stays' },
  { value: '27.4%', label: 'Calendar 2026 guest occupancy' },
  { value: '$649.77', label: 'Average nightly rate' },
  { value: '9.4 / 10', label: 'Average of 21 published reviews' },
] as const;

export default function LavalletteCaseStudyPage() {
  return (
    <SiteShell>
      <JsonLd
        data={[
          articleJsonLd({
            headline: HEADLINE,
            description: DESCRIPTION,
            path: LAVALLETTE_CASE_STUDY_PATH,
            datePublished: '2026-12-30',
            dateModified: '2026-12-30',
            image: LAVALLETTE_CASE_STUDY_IMAGE,
          }),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Case Studies', path: CASE_STUDIES_PATH },
            { name: 'Lavallette Second Home', path: LAVALLETTE_CASE_STUDY_PATH },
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
            <span className="text-black/70">Lavallette second home</span>
          </nav>
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-widest">
              Second Home
            </span>
            <span className="px-3 py-1 rounded-full bg-gray-50 border border-black/10 text-black/60 text-xs font-black uppercase tracking-widest">
              Lavallette
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-8 leading-[1.1]">
            {HEADLINE}
          </h1>
          <p className="text-xl text-black/60 font-medium mb-10 leading-relaxed">
            The owners of this second home in Lavallette still spend time there themselves. In 2026, they reserved 34 nights across 10 stays for their own use, including stays throughout the spring and summer. Around those visits, Suite Capacity managed 28 guest bookings totaling 100 nights and $64,976.59 in gross booking volume.
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8">
            <Link href={wizardBlueprintHref('Lavallette')}>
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
              src={LAVALLETTE_CASE_STUDY_IMAGE}
              alt="Patio of a 3-bedroom second home in Lavallette, NJ"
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
            This case study covers a 3-bedroom second home in Lavallette, NJ. Suite Capacity began managing it in October 2025, and the first confirmed guest stay under its management started in March 2026. The results below cover January 1 through December 31, 2026.
          </p>
        </div>
      </section>

      <section className="py-20 bg-gray-50 border-t border-black/5">
        <div className="container mx-auto px-6 max-w-4xl space-y-6 text-lg text-black/70 font-medium leading-relaxed">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-black mb-4">
            Why it matters for second-home owners
          </h2>
          <p>
            Renting out a second home does not have to mean giving up personal time there. Here, the owners kept dates for themselves in the same spring-to-fall rental season as their guests, including 13 consecutive nights in August. Personal dates are requested in advance and recorded separately from guest reservations.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-4xl space-y-6 text-lg text-black/70 font-medium leading-relaxed">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-black mb-4">
            Sharing a second home with guests
          </h2>
          <p>
            A second home has two uses to coordinate: the owners&apos; personal stays and the stays of paying guests. Each requires attention to calendar planning so personal dates stay separate from guest reservations, marketing the home to guests during available rental dates, guest turnovers including cleaning and linens between bookings, and guest communication from booking through checkout.
          </p>
          <p>
            In 2026, guest stays and owner stays did not overlap. Other calendar blocks, mostly outside the main rental season, are counted separately and are not included in the 34 owner-stay nights.
          </p>
        </div>
      </section>

      <section className="py-20 bg-gray-50 border-t border-black/5">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-10 text-center">
            What Suite Capacity did
          </h2>
          <div className="space-y-5">
            <div className="p-7 rounded-2xl bg-white border border-black/5">
              <h3 className="text-lg font-black mb-2">Marketing and distribution</h3>
              <p className="text-black/70 leading-relaxed">
                Coordinated property photography during onboarding and brought in guest bookings through three major online travel channels.
              </p>
            </div>
            <div className="p-7 rounded-2xl bg-white border border-black/5">
              <h3 className="text-lg font-black mb-2">Calendar and owner time</h3>
              <p className="text-black/70 leading-relaxed">
                Recorded 10 separate owner stays, distinct from guest bookings, preserving personal use before, during, and after the summer season.
              </p>
            </div>
            <div className="p-7 rounded-2xl bg-white border border-black/5">
              <h3 className="text-lg font-black mb-2">Guest turnovers</h3>
              <p className="text-black/70 leading-relaxed">
                Coordinated cleaning and linen management between guest rentals under the property management agreement.
              </p>
            </div>
            <div className="p-7 rounded-2xl bg-white border border-black/5">
              <h3 className="text-lg font-black mb-2">Guest communication</h3>
              <p className="text-black/70 leading-relaxed">
                Handled guest messaging and support between booking and checkout.
              </p>
            </div>
          </div>
        </div>
      </section>

      <StrBlueprintCallout town="Lavallette" />

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-4 text-center">
            2026 results: January 1 through December 31, 2026
          </h2>
          <p className="text-lg text-black/60 font-medium leading-relaxed mb-10 text-center max-w-3xl mx-auto">
            Confirmed reservations with a 2026 arrival date, recorded as of December 30, 2026. Cancelled, declined, expired, inquiry, and pending reservations are excluded. Gross booking volume includes nightly rent, cleaning fees, taxes, adjustments, and the damage deposits shown below.
          </p>
          <div className="space-y-5 text-lg text-black/70 font-medium leading-relaxed">
            <div className="p-7 rounded-2xl bg-gray-50 border border-black/5">
              <h3 className="text-lg font-black mb-2 text-black">Gross booking volume</h3>
              <p>
                $64,976.59, the total price of confirmed guest reservations arriving in 2026, including deposits. Excluding $2,000 in damage deposits, gross booking volume is $62,976.59. Deposits were recorded on four reservations. Gross booking volume is not owner profit or payout.
              </p>
            </div>
            <div className="p-7 rounded-2xl bg-gray-50 border border-black/5">
              <h3 className="text-lg font-black mb-2 text-black">Where the $64,976.59 comes from</h3>
              <p>
                $51,605.84 nightly rent, $6,075.00 cleaning fees, $6,478.69 taxes, $40.00 insurance fee, −$1,222.94 booking adjustments, and $2,000.00 damage deposits.
              </p>
            </div>
            <div className="p-7 rounded-2xl bg-gray-50 border border-black/5">
              <h3 className="text-lg font-black mb-2 text-black">Bookings, nights, occupancy, and rate</h3>
              <p>
                28 confirmed bookings, all paid guest stays. 100 guest nights and 34 owner nights. Owner stays are excluded from bookings and revenue. Calendar 2026 guest occupancy was 27.4% (100 of 365 nights occupied by guests). Average nightly rate was $649.77, calculated as gross booking volume ÷ 100 paid nights.
              </p>
            </div>
            <div className="p-7 rounded-2xl bg-gray-50 border border-black/5">
              <h3 className="text-lg font-black mb-2 text-black">Guest reviews</h3>
              <p>9.4 / 10 average across 21 published guest reviews.</p>
            </div>
            <div className="p-7 rounded-2xl bg-gray-50 border border-black/5">
              <h3 className="text-lg font-black mb-2 text-black">Summer rental income</h3>
              <p>
                June through August brought in $48,085.16, or 74.0% of the year&apos;s gross booking volume. The owners also reserved 21 nights for themselves during those three months.
              </p>
            </div>
            <div className="p-7 rounded-2xl bg-gray-50 border border-black/5">
              <h3 className="text-lg font-black mb-2 text-black">Channel distribution</h3>
              <p>
                All 28 guest bookings were distributed across three online travel channels.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50 border-t border-black/5">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-4 text-center">
            Monthly gross booking volume
          </h2>
          <p className="text-lg text-black/60 font-medium leading-relaxed mb-10 text-center max-w-3xl mx-auto">
            Monthly figures are counted by nights stayed. Blocked nights are other unavailable calendar dates, not recorded owner stays. The remaining 122 nights were available.
          </p>
          <MonthlyRevenueBars
            rows={LAVALLETTE_MONTHLY}
            caption="Monthly gross booking volume by nights stayed, calendar year 2026. Guest nights, owner nights, and blocked nights are counted separately."
          />
          <div className="overflow-x-auto rounded-3xl border border-black/10 shadow-sm mt-8 bg-white">
            <table className="min-w-[720px] w-full text-left text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-4 font-black">Month</th>
                  <th className="p-4 font-black">Guest nights</th>
                  <th className="p-4 font-black">Owner nights</th>
                  <th className="p-4 font-black">Blocked nights</th>
                  <th className="p-4 font-black">Gross booking volume</th>
                </tr>
              </thead>
              <tbody>
                {LAVALLETTE_MONTHLY.map((row) => (
                  <tr key={row.month} className="border-t border-black/5">
                    <th className="p-4 font-bold text-black/80">{row.month}</th>
                    <td className="p-4 text-black/70">{row.guestNights}</td>
                    <td className="p-4 text-black/70">{row.ownerNights}</td>
                    <td className="p-4 text-black/70">{row.blockedNights}</td>
                    <td className="p-4 text-black/70">{row.revenue}</td>
                  </tr>
                ))}
                <tr className="border-t border-black/10 bg-gray-50">
                  <th className="p-4 font-black text-black">Total</th>
                  <td className="p-4 font-bold text-black/80">100</td>
                  <td className="p-4 font-bold text-black/80">34</td>
                  <td className="p-4 font-bold text-black/80">109</td>
                  <td className="p-4 font-bold text-black/80">$64,976.59</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-10 text-center">
            What guests said
          </h2>
          <div className="space-y-4">
            {LAVALLETTE_REVIEWS.map((review) => (
              <blockquote key={review.source} className="p-7 rounded-2xl bg-gray-50 border border-black/5">
                <p className="text-lg text-black/75 leading-relaxed mb-4">“{review.quote}”</p>
                <footer className="text-sm font-semibold text-black/50">{review.source}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50 border-t border-black/5">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl font-black tracking-tight mb-6 text-center">Source notes</h2>
          <p className="text-lg text-black/70 font-medium leading-relaxed">
            2026 figures are from Suite Capacity&apos;s confirmed reservation records as of December 30, 2026. Gross booking volume is not owner profit or payout. There is no prior-revenue baseline, so no lift or year-over-year comparison is claimed. Results vary by property, location, and season, and past results do not guarantee future earnings.
          </p>
        </div>
      </section>

      <section className="py-16 bg-primary/5 border-y border-black/5">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl font-black tracking-tight mb-6 text-center">Related pages</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Link href="/lavallette-airbnb-management" className="p-6 rounded-2xl bg-white border border-black/5 hover:border-primary/20 hover:shadow-lg transition-all">
              <span className="font-bold text-black/80">Lavallette Airbnb management</span>
            </Link>
            <Link href={SEASIDE_PARK_CASE_STUDY_PATH} className="p-6 rounded-2xl bg-white border border-black/5 hover:border-primary/20 hover:shadow-lg transition-all">
              <span className="font-bold text-black/80">Seaside Park beach home case study</span>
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
              Free Lavallette revenue audit
            </h2>
            <p className="text-lg text-black/60 font-medium leading-relaxed">
              Share a few property details. We will open the discovery call calendar so you can review pricing, calendar strategy, and local operations with the Suite Capacity team.
            </p>
          </div>
          <div className="rounded-3xl border border-black/10 bg-gray-50 p-6 md:p-8 shadow-sm">
            <RevenueAuditForm town="Lavallette" />
          </div>
        </div>
      </section>

      <OwnerResourceLinks currentPath={LAVALLETTE_CASE_STUDY_PATH} />
    </SiteShell>
  );
}
