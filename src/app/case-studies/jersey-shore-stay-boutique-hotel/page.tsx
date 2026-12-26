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
  BOUTIQUE_HOTEL_CASE_STUDY_IMAGE,
  BOUTIQUE_HOTEL_CASE_STUDY_PATH,
  CASE_STUDIES_PATH,
  HOTEL_MONTHLY,
  SEASIDE_PARK_CASE_STUDY_PATH,
} from '@/data/case-studies';
import { articleJsonLd, breadcrumbJsonLd } from '@/lib/schema';
import { SITE_EMAIL, SITE_PHONE } from '@/lib/site-config';
import { Phone, Sparkles, TrendingUp } from 'lucide-react';

const HEADLINE =
  'Launching a 21-Unit Seaside Heights Boutique Hotel to $340,273 in Its First Partial Season';
const DESCRIPTION =
  'Verified first partial season results for Jersey Shore Stay, a 21-unit Seaside Heights boutique hotel: $340,273 gross booking revenue from April through November 24, 2026.';

export const metadata: Metadata = {
  title: `${HEADLINE} | Suite Capacity`,
  description: DESCRIPTION,
  alternates: {
    canonical: BOUTIQUE_HOTEL_CASE_STUDY_PATH,
  },
};

const METRICS = [
  { value: '$340,273', label: 'Gross booking revenue' },
  { value: '554', label: 'Confirmed bookings' },
  { value: '1,353', label: 'Room nights stayed' },
  { value: '$251', label: 'Gross ADR' },
  { value: '8.85 / 10', label: '272 published guest reviews' },
  { value: '20 of 21', label: 'Rooms occupied Memorial Day Saturday' },
] as const;

export default function BoutiqueHotelCaseStudyPage() {
  return (
    <SiteShell>
      <JsonLd
        data={[
          articleJsonLd({
            headline: HEADLINE,
            description: DESCRIPTION,
            path: BOUTIQUE_HOTEL_CASE_STUDY_PATH,
            datePublished: '2026-11-25',
            dateModified: '2026-12-26',
            image: BOUTIQUE_HOTEL_CASE_STUDY_IMAGE,
          }),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Case Studies', path: CASE_STUDIES_PATH },
            { name: 'Jersey Shore Stay boutique hotel', path: BOUTIQUE_HOTEL_CASE_STUDY_PATH },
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
            <span className="text-black/70">Jersey Shore Stay</span>
          </nav>
          <div className="flex flex-wrap gap-2 mb-6">
            <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-black uppercase tracking-widest">
              21-Unit Boutique Hotel
            </span>
            <span className="px-3 py-1 rounded-full bg-gray-50 border border-black/10 text-black/60 text-xs font-black uppercase tracking-widest">
              Seaside Heights
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-8 leading-[1.1]">
            {HEADLINE}
          </h1>
          <p className="text-xl text-black/60 font-medium mb-10 leading-relaxed">
            Jersey Shore Stay is a 21-unit boutique hotel at 135 Grant Ave and 134 Blaine Ave, Seaside Heights, NJ. The inventory includes 7 king rooms, 5 two-queen rooms, 3 penthouses, Unit 111, Unit 101, and 4 Blaine apartments.
          </p>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8">
            <Link href={wizardBlueprintHref('Seaside Heights')}>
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
              src={BOUTIQUE_HOTEL_CASE_STUDY_IMAGE}
              alt="Jersey Shore Stay 21-unit boutique hotel in Seaside Heights"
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
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-black mb-4">The challenge</h2>
          <p>
            Independent Jersey Shore hotels sit between national chains and single-home rentals. They need multi-unit short-term rental distribution, local on-site hospitality staffing, and rapid holiday-weekend launch execution without owners living at the front desk.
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
              <h3 className="text-lg font-black mb-2">Exclusive management</h3>
              <p className="text-black/70 leading-relaxed">
                Suite Capacity provided exclusive management covering dynamic pricing, minimum stays, promotions, and OTA distribution.
              </p>
            </div>
            <div className="p-7 rounded-2xl bg-white border border-black/5">
              <h3 className="text-lg font-black mb-2">Multi-listing distribution</h3>
              <p className="text-black/70 leading-relaxed">
                Identical room types were listed as multi-listings on Airbnb: 7 king rooms and 5 two-queen rooms. Penthouses, Unit 111, Unit 101, and the 4 Blaine apartments were listed individually across Airbnb, Vrbo, and Booking.com.
              </p>
            </div>
            <div className="p-7 rounded-2xl bg-white border border-black/5">
              <h3 className="text-lg font-black mb-2">On-site hospitality with central housekeeping</h3>
              <p className="text-black/70 leading-relaxed">
                Suite Capacity placed an on-site site manager backed by the company’s central housekeeping team for peak turnovers.
              </p>
            </div>
          </div>
        </div>
      </section>

      <StrBlueprintCallout town="Seaside Heights" />

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-4 text-center">
            Verified first partial season results
          </h2>
          <p className="text-lg text-black/60 font-medium leading-relaxed mb-10 text-center max-w-3xl mx-auto">
            April through November 24, 2026. Grant Ave launched mid-May, with the first guest on May 15, 2026. Hostaway pull dated November 25, 2026.
          </p>
          <div className="space-y-5 text-lg text-black/70 font-medium leading-relaxed">
            <div className="p-7 rounded-2xl bg-gray-50 border border-black/5">
              <h3 className="text-lg font-black mb-2 text-black">Gross booking revenue</h3>
              <p>
                $340,273, including $55,400 in cleaning fees. Excluding cleaning, gross booking revenue is $284,873.
              </p>
            </div>
            <div className="p-7 rounded-2xl bg-gray-50 border border-black/5">
              <h3 className="text-lg font-black mb-2 text-black">Bookings, room nights, and ADR</h3>
              <p>
                554 confirmed bookings and 1,353 room nights stayed. Gross ADR was $251, or $211 excluding cleaning fees.
              </p>
            </div>
            <div className="p-7 rounded-2xl bg-gray-50 border border-black/5">
              <h3 className="text-lg font-black mb-2 text-black">Memorial Day launch weekend</h3>
              <p>
                One week after the first Grant guest, 20 of 21 rooms were occupied on Saturday, May 23, at a $371 weekend gross ADR, versus $179 the prior week.
              </p>
            </div>
            <div className="p-7 rounded-2xl bg-gray-50 border border-black/5">
              <h3 className="text-lg font-black mb-2 text-black">Peak summer</h3>
              <p>
                July produced $118,572 at 65% occupancy, 426 nights, and $278 gross ADR. August produced $95,197 at 49% occupancy, 318 nights, and $299 gross ADR.
              </p>
            </div>
            <div className="p-7 rounded-2xl bg-gray-50 border border-black/5">
              <h3 className="text-lg font-black mb-2 text-black">High-occupancy nights</h3>
              <p>
                Five nights reached 20 occupied rooms: Memorial Day Saturday, July 24, July 25, August 1, and September 12. Twenty-one nights reached 18 or more rooms.
              </p>
            </div>
            <div className="p-7 rounded-2xl bg-gray-50 border border-black/5">
              <h3 className="text-lg font-black mb-2 text-black">Guest reviews</h3>
              <p>8.85 / 10 average across 272 published guest reviews.</p>
            </div>
            <div className="p-7 rounded-2xl bg-gray-50 border border-black/5">
              <h3 className="text-lg font-black mb-2 text-black">Channel mix</h3>
              <p>
                Across all 562 confirmed Hostaway reservations totaling $343,565, including post-November 24 arrivals: Airbnb 82.3%, Vrbo 12.7%, Booking.com 3.2%, partner channel 1.5%, and direct 0.4%.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50 border-t border-black/5">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-4 text-center">
            Monthly gross booking revenue
          </h2>
          <p className="text-lg text-black/60 font-medium leading-relaxed mb-10 text-center max-w-3xl mx-auto">
            April reflects Blaine-only inventory before the Grant Ave launch. November covers November 1–24.
          </p>
          <MonthlyRevenueBars
            rows={HOTEL_MONTHLY}
            caption="Monthly gross booking revenue for the first partial season, April through November 24, 2026."
          />
          <div className="overflow-x-auto rounded-3xl border border-black/10 shadow-sm mt-8 bg-white">
            <table className="min-w-[720px] w-full text-left text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-4 font-black">Month</th>
                  <th className="p-4 font-black">Gross booking revenue</th>
                  <th className="p-4 font-black">Nights</th>
                  <th className="p-4 font-black">Occupancy</th>
                  <th className="p-4 font-black">Gross ADR</th>
                </tr>
              </thead>
              <tbody>
                {HOTEL_MONTHLY.map((row) => (
                  <tr key={row.month} className="border-t border-black/5">
                    <th className="p-4 font-bold text-black/80">{row.month}</th>
                    <td className="p-4 text-black/70">{row.revenue}</td>
                    <td className="p-4 text-black/70">{row.nights}</td>
                    <td className="p-4 text-black/70">{row.occupancy}</td>
                    <td className="p-4 text-black/70">
                      {row.adr}
                      {row.note ? ` · ${row.note}` : ''}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-t border-black/5">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl font-black tracking-tight mb-6 text-center">Source notes</h2>
          <p className="text-lg text-black/70 font-medium leading-relaxed">
            These figures cover the first partial season from April through November 24, 2026, from Hostaway. No prior-year baseline exists, so no year-over-year lift is claimed. Past results do not guarantee future earnings.
          </p>
        </div>
      </section>

      <section className="py-16 bg-primary/5 border-y border-black/5">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl font-black tracking-tight mb-6 text-center">Related pages</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Link href="/seaside-heights-airbnb-management" className="p-6 rounded-2xl bg-white border border-black/5 hover:border-primary/20 hover:shadow-lg transition-all">
              <span className="font-bold text-black/80">Seaside Heights Airbnb management</span>
            </Link>
            <Link href={SEASIDE_PARK_CASE_STUDY_PATH} className="p-6 rounded-2xl bg-white border border-black/5 hover:border-primary/20 hover:shadow-lg transition-all">
              <span className="font-bold text-black/80">1112 NE Central Seaside Park case study</span>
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
              Free Seaside Heights revenue audit
            </h2>
            <p className="text-lg text-black/60 font-medium leading-relaxed">
              Share a few property details. We will open the discovery call calendar so you can review pricing, calendar strategy, and local operations with the Suite Capacity team.
            </p>
          </div>
          <div className="rounded-3xl border border-black/10 bg-gray-50 p-6 md:p-8 shadow-sm">
            <RevenueAuditForm town="Seaside Heights" />
          </div>
        </div>
      </section>

      <OwnerResourceLinks currentPath={BOUTIQUE_HOTEL_CASE_STUDY_PATH} />
    </SiteShell>
  );
}
