import type { Metadata } from 'next';
import Link from 'next/link';
import SiteShell from '@/components/layout/site-shell';
import { JsonLd } from '@/components/seo/json-ld';
import { RevenueAuditForm } from '@/components/seo/revenue-audit-form';
import { OwnerResourceLinks } from '@/components/seo/owner-resource-links';
import { StrBlueprintCallout } from '@/components/seo/str-blueprint-cta';
import { Button } from '@/components/ui/button';
import { STR_LAW_FAQS, STR_LAW_TOWNS } from '@/data/str-laws';
import { STR_LAWS_PATH } from '@/data/owner-resources';
import { faqPageJsonLd } from '@/lib/schema';
import { SITE_PHONE, SITE_URL } from '@/lib/site-config';
import { Phone, Sparkles, TrendingUp } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Jersey Shore Short-Term Rental Laws and Permits by Town | Suite Capacity',
  description:
    'Verified short-term rental rules, minimum-stay windows, permit and inspection steps, and NJ P.L. 2022, c. 92 insurance notes for 12 Jersey Shore markets, including Long Beach Island, Beach Haven, Asbury Park, Belmar, Wildwood, and Ocean City.',
  alternates: {
    canonical: STR_LAWS_PATH,
  },
};

export default function StrLawsPage() {
  return (
    <SiteShell>
      <JsonLd data={faqPageJsonLd(STR_LAW_FAQS, `${SITE_URL}${STR_LAWS_PATH}`)} />

      <section className="pt-32 pb-20 bg-white">
        <div className="container mx-auto px-6 max-w-4xl text-center">
          <p className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 text-primary text-xs font-black uppercase tracking-[0.2em] mb-6 border border-primary/20">
            Ordinance and permit guide
          </p>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-8 leading-[1.1]">
            Jersey Shore short-term rental laws{' '}
            <span className="text-primary">by town</span>
          </h1>
          <p className="text-xl text-black/60 font-medium mb-10 leading-relaxed max-w-3xl mx-auto">
            A working owner guide to verified minimum-stay windows, permit and inspection steps, advertising rules, and the New Jersey P.L. 2022, c. 92 insurance mandate across 12 Jersey Shore markets. Confirm every requirement with the municipality before you advertise or host.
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

      <section className="py-16 bg-primary/5 border-t border-b border-black/5">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl font-black tracking-tight mb-6 text-center">Verification disclaimer</h2>
          <p className="text-lg text-black/70 font-medium leading-relaxed">
            This guide summarizes official municipal sources for Suite Capacity owner education. It is not legal advice. Ordinances, fees, inspection calendars, insurance portals, and enforcement practices can change. Ortley Beach is a Toms River Township neighborhood, not a separate borough. Long Beach Island spans six municipalities, and Wildwood Island spans four. Always verify current requirements with the town that governs the property before advertising or hosting.
          </p>
        </div>
      </section>

      <StrBlueprintCallout />

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-4xl space-y-6 text-lg text-black/70 font-medium leading-relaxed">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-black text-center mb-8">
            Statewide insurance rule: P.L. 2022, c. 92
          </h2>
          <p>
            New Jersey P.L. 2022, c. 92 requires owners of rental units to maintain liability insurance for negligent acts and omissions, generally in an amount of no less than $500,000 for combined property damage and bodily injury. Owner-occupied multifamily homes of four or fewer units are generally subject to a $300,000 minimum. Municipalities must keep a registration of the certificate of insurance. Point Pleasant Beach, Toms River, Seaside Park, Long Beach Township, Beach Haven, Asbury Park, and Ocean City publish local filing steps. Other towns may collect insurance proof with the rental application. Confirm the current portal and deadline with the municipality.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white border-t border-black/5">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-center mb-4">
            Town-by-town summary
          </h2>
          <p className="text-lg text-black/60 font-medium leading-relaxed mb-10 text-center max-w-3xl mx-auto">
            Twelve Jersey Shore markets, each with a dedicated owner hub. Use the table as a starting map, then read the detailed section and official sources for the town that governs the address.
          </p>
          <div className="overflow-x-auto rounded-3xl border border-black/5 bg-gray-50">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-white text-black/70 uppercase tracking-widest text-xs">
                <tr>
                  <th className="px-4 py-4 font-black">Town</th>
                  <th className="px-4 py-4 font-black">Jurisdiction</th>
                  <th className="px-4 py-4 font-black">Rental window</th>
                  <th className="px-4 py-4 font-black">Owner hub</th>
                </tr>
              </thead>
              <tbody>
                {STR_LAW_TOWNS.map((town) => (
                  <tr key={town.name} className="border-t border-black/5 align-top">
                    <td className="px-4 py-4 font-black text-black">{town.name}</td>
                    <td className="px-4 py-4 text-black/70">{town.jurisdiction}</td>
                    <td className="px-4 py-4 text-black/70">{town.minStay}</td>
                    <td className="px-4 py-4">
                      <Link href={town.href} className="text-primary font-bold hover:underline">
                        Open hub
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50 border-t border-black/5">
        <div className="container mx-auto px-6 max-w-5xl space-y-8">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-center mb-4">
            Town-by-town STR rules
          </h2>
          {STR_LAW_TOWNS.map((town) => (
            <article key={town.name} className="p-8 rounded-3xl bg-white border border-black/5 shadow-sm">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-6">
                <div>
                  <h3 className="text-2xl font-black">{town.name}</h3>
                  <p className="text-sm font-semibold uppercase tracking-widest text-black/45 mt-1">{town.jurisdiction}</p>
                </div>
                <Link href={town.href} className="text-primary font-bold hover:underline">
                  Open {town.name} owner hub
                </Link>
              </div>
              <div className="space-y-4 text-black/70 leading-relaxed">
                <p><span className="font-black text-black">Minimum stay / rental window: </span>{town.minStay}</p>
                <p><span className="font-black text-black">Permit and inspection: </span>{town.permit}</p>
                <p><span className="font-black text-black">Insurance: </span>{town.insurance}</p>
              </div>
              <ul className="mt-5 space-y-2 text-sm">
                {town.sources.map((source) => (
                  <li key={source.href}>
                    <a href={source.href} target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="py-20 bg-white border-t border-black/5">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-10 text-center">
            Ordinance guide FAQs
          </h2>
          <div className="space-y-4">
            {STR_LAW_FAQS.map((faq) => (
              <article key={faq.question} className="p-7 rounded-2xl bg-gray-50 border border-black/5">
                <h3 className="text-lg font-black mb-3">{faq.question}</h3>
                <p className="text-black/70 leading-relaxed">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="revenue-audit" className="py-20 bg-primary/5 border-t border-black/5">
        <div className="container mx-auto px-6 max-w-3xl">
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-4">
              Free Jersey Shore revenue audit
            </h2>
            <p className="text-lg text-black/60 font-medium leading-relaxed">
              Share a few property details. We will open the discovery call calendar so you can review the town rules, the calendar, and the local operating plan.
            </p>
          </div>
          <div className="rounded-3xl border border-black/10 bg-white p-6 md:p-8 shadow-sm">
            <RevenueAuditForm town="Jersey Shore" />
          </div>
        </div>
      </section>

      <OwnerResourceLinks currentPath={STR_LAWS_PATH} />
    </SiteShell>
  );
}
