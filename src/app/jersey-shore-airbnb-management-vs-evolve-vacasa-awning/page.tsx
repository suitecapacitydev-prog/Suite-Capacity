import type { Metadata } from 'next';
import Link from 'next/link';
import SiteShell from '@/components/layout/site-shell';
import { JsonLd } from '@/components/seo/json-ld';
import { RevenueAuditForm } from '@/components/seo/revenue-audit-form';
import { OwnerResourceLinks } from '@/components/seo/owner-resource-links';
import { StrBlueprintCallout } from '@/components/seo/str-blueprint-cta';
import { Button } from '@/components/ui/button';
import { COMPARISON_FAQS, COMPARISON_ROWS } from '@/data/comparison-page';
import { COMPARISON_PATH } from '@/data/owner-resources';
import { faqPageJsonLd } from '@/lib/schema';
import { SITE_PHONE, SITE_URL } from '@/lib/site-config';
import { Phone, Sparkles, TrendingUp } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Jersey Shore Airbnb Management vs Evolve, Vacasa, and Awning | Suite Capacity',
  description:
    'Compare local full-service Jersey Shore vacation rental management with Suite Capacity against national platforms Evolve, Vacasa, and Awning. Structural comparison only, with no invented fees or performance claims.',
  alternates: {
    canonical: COMPARISON_PATH,
  },
};

export default function ComparisonPage() {
  return (
    <SiteShell>
      <JsonLd data={faqPageJsonLd(COMPARISON_FAQS, `${SITE_URL}${COMPARISON_PATH}`)} />

      <section className="pt-32 pb-20 bg-white">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <p className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 text-primary text-xs font-black uppercase tracking-[0.2em] mb-6 border border-primary/20">
            Owner comparison
          </p>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-8 leading-[1.1]">
            Local Jersey Shore management vs.{' '}
            <span className="text-primary">Evolve, Vacasa, and Awning</span>
          </h1>
          <p className="text-xl text-black/60 font-medium mb-10 leading-relaxed max-w-3xl mx-auto">
            Suite Capacity is a local full-service manager for Jersey Shore vacation rentals. Evolve, Vacasa, and Awning are national platforms with different operating models. This page compares structure: who is on the ground, who tracks town permits, and who owns seasonal calendar rules. It does not invent competitor fees or performance metrics.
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

      <section className="py-20 bg-primary/5 border-t border-b border-black/5">
        <div className="container mx-auto px-6 max-w-4xl space-y-6 text-lg text-black/70 font-medium leading-relaxed">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-black text-center mb-8">
            Why the operating model matters on the Jersey Shore
          </h2>
          <p>
            Ocean County beach towns do not run on a generic national calendar. Point Pleasant Beach changes the minimum stay on May 15 and October 1. Toms River uses a 30-day mainland rule and a separate barrier island window for Ortley Beach and Normandy Beach. Seaside Heights, Lavallette, and Seaside Park each have their own registration, inspection, and posting rules. A manager who only markets the listing can leave the owner holding the local work.
          </p>
          <p>
            Suite Capacity’s model is local full-service management: listing and pricing, guest screening, turnovers, maintenance coordination, and municipal permit follow-through. National platforms can be a fit for some owners. Evolve’s public materials emphasize marketing, pricing, and guest communication, with cleaning and maintenance handled through local partners or the owner. Vacasa and Awning describe broader management plans, and owners still need to confirm who is local to the property and who handles the town process.
          </p>
          <p>
            This comparison stays structural on purpose. Fees, contract length, and service tiers change. Ask every company for a current written proposal. Then compare that proposal with the actual jobs a Jersey Shore house creates in July: a Saturday clean, a parking complaint, a failed detector, and a town inspection that has to happen before the next advertisement.
          </p>
        </div>
      </section>

      <StrBlueprintCallout />

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-4 text-center">
            Scannable comparison
          </h2>
          <p className="text-lg text-black/60 font-medium leading-relaxed mb-10 text-center max-w-3xl mx-auto">
            National-platform descriptions are based on each company’s public materials. Confirm current plans directly with Evolve, Vacasa, and Awning.
          </p>
          <p className="md:hidden text-sm text-black/50 font-semibold mb-3 text-center">
            Swipe sideways to compare Evolve, Vacasa, and Awning.
          </p>
          <div className="overflow-x-auto rounded-3xl border border-black/10 shadow-sm">
            <table className="min-w-[960px] w-full text-left text-sm">
              <thead className="bg-gray-50">
                <tr>
                  <th className="p-4 font-black">Factor</th>
                  <th className="p-4 font-black">Suite Capacity</th>
                  <th className="p-4 font-black">Evolve</th>
                  <th className="p-4 font-black">Vacasa</th>
                  <th className="p-4 font-black">Awning</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.factor} className="border-t border-black/5 align-top">
                    <th className="p-4 font-bold text-black/80">{row.factor}</th>
                    <td className="p-4 text-black/70">{row.suite}</td>
                    <td className="p-4 text-black/70">{row.evolve}</td>
                    <td className="p-4 text-black/70">{row.vacasa}</td>
                    <td className="p-4 text-black/70">{row.awning}</td>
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
            Comparison FAQs
          </h2>
          <div className="space-y-4">
            {COMPARISON_FAQS.map((faq) => (
              <article key={faq.question} className="p-7 rounded-2xl bg-white border border-black/5">
                <h3 className="text-lg font-black mb-3">{faq.question}</h3>
                <p className="text-black/70 leading-relaxed">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="revenue-audit" className="py-20 bg-white border-t border-black/5">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-4">
              Free Jersey Shore revenue audit
            </h2>
            <p className="text-lg text-black/60 font-medium leading-relaxed">
              Share a few property details. We will open the discovery call calendar so you can compare local full-service management with the model you use today.
            </p>
          </div>
          <div className="rounded-3xl border border-black/10 bg-gray-50 p-6 md:p-8 shadow-sm">
            <RevenueAuditForm town="Jersey Shore" />
          </div>
        </div>
      </section>

      <OwnerResourceLinks currentPath={COMPARISON_PATH} />
    </SiteShell>
  );
}
