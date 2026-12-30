import SiteShell from '@/components/layout/site-shell';
import { ClientMarket } from '@/data/markets';
import { TownHubContent } from '@/data/town-hubs';
import { RevenueAuditForm } from '@/components/seo/revenue-audit-form';
import { StrBlueprintCallout, wizardBlueprintHref } from '@/components/seo/str-blueprint-cta';
import { TownCaseStudyCallout } from '@/components/seo/town-case-study-callout';
import {
  BOUTIQUE_HOTEL_CASE_STUDY_PATH,
  LAVALLETTE_CASE_STUDY_PATH,
  SEASIDE_PARK_CASE_STUDY_PATH,
} from '@/data/case-studies';
import { Button } from '@/components/ui/button';
import { SITE_PHONE } from '@/lib/site-config';
import Link from 'next/link';
import {
  ArrowLeft,
  Building2,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';

interface TownHubViewProps {
  market: ClientMarket;
  hub: TownHubContent;
}

export function TownHubView({ market, hub }: TownHubViewProps) {
  const nearbyTowns = market.subMarkets?.filter((sm) => sm.slug !== hub.slug) || [];

  return (
    <SiteShell>
      <section className="pt-32 pb-20 relative overflow-hidden bg-white">
        <div className="container mx-auto px-6 relative z-10 max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 text-primary text-xs font-black uppercase tracking-[0.2em] mb-6 border border-primary/20">
            <MapPin className="w-4 h-4" /> {hub.heroEyebrow}
          </div>

          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-8 leading-[1.1]">
            {hub.heroTitle} <span className="text-primary">{hub.heroHighlight}</span>
          </h1>

          <p className="text-xl text-black/60 font-medium mb-10 leading-relaxed max-w-3xl mx-auto">
            {hub.heroLead}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href={wizardBlueprintHref(hub.name)}>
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

          <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-black/50 text-sm font-semibold uppercase tracking-widest">
            <div className="flex items-center gap-2"><Building2 className="w-4 h-4" /> Local operations</div>
            <div className="flex items-center gap-2"><ShieldCheck className="w-4 h-4" /> Guest vetting</div>
            <a href={SITE_PHONE.telHref} className="flex items-center gap-2 hover:text-primary transition-colors">
              <Phone className="w-4 h-4" /> {SITE_PHONE.display}
            </a>
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary/5 border-t border-b border-black/5">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black mb-8 tracking-tight text-center">
            {hub.positioningTitle}
          </h2>
          <div className="space-y-6 text-lg text-black/70 font-medium leading-relaxed bg-white p-8 md:p-10 rounded-3xl shadow-xl shadow-black/5 border border-black/5">
            {hub.positioning.map((paragraph) => (
              <p key={paragraph.slice(0, 48)}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <StrBlueprintCallout town={hub.name} />

      {hub.slug === 'seaside-park-airbnb-management' && (
        <TownCaseStudyCallout
          title="Verified Seaside Park result: 3-bedroom beach home"
          body="A single-family 3-bedroom beach home in Seaside Park, NJ. The owner reported ~$15,000 in 2025 self-managed gross booking volume. Confirmed 2026 Hostaway arrivals produced $78,952.61 in gross booking volume across 34 bookings, with a 9.7 / 10 average across 20 published guest reviews."
          href={SEASIDE_PARK_CASE_STUDY_PATH}
          cta="Read the Seaside Park case study"
          metrics={[
            { value: '$78,952.61', label: '2026 gross booking volume' },
            { value: '34', label: 'Confirmed bookings' },
            { value: '9.7 / 10', label: '20 published reviews' },
          ]}
        />
      )}

      {hub.slug === 'seaside-heights-airbnb-management' && (
        <TownCaseStudyCallout
          title="Verified Seaside Heights result: Jersey Shore Stay"
          body="Jersey Shore Stay is a 21-unit boutique hotel in Seaside Heights, NJ. It launched new to market in mid-May, had all units booked within 2 weeks of launch for Memorial Day weekend, and reached mid-six figures in first partial-season booking volume under full-service, hands-off management. Exact financials redacted for client privacy."
          href={BOUTIQUE_HOTEL_CASE_STUDY_PATH}
          cta="Read the boutique hotel case study"
          metrics={[
            { value: '$XXX,XXX', label: 'First partial season gross (exact financials redacted for client privacy)' },
            { value: '2 weeks', label: 'All units booked for Memorial Day weekend' },
            { value: 'Hands-off', label: 'Full-service management' },
          ]}
        />
      )}

      {hub.slug === 'lavallette-airbnb-management' && (
        <TownCaseStudyCallout
          title="Verified Lavallette result: second home"
          body="A 3-bedroom second home in Lavallette, NJ. In 2026 the owners reserved 34 nights across 10 stays for their own use. Suite Capacity managed 28 guest bookings totaling 100 nights and $64,976.59 in gross booking volume, including deposits. Guest reviews averaged 9.4 / 10 across 21 published reviews. There is no prior-revenue baseline, so no lift is claimed."
          href={LAVALLETTE_CASE_STUDY_PATH}
          cta="Read the Lavallette case study"
          metrics={[
            { value: '$64,976.59', label: '2026 gross booking volume, including deposits' },
            { value: '28', label: 'Confirmed paid bookings, 100 nights' },
            { value: '9.4 / 10', label: '21 published reviews' },
          ]}
        />
      )}

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-10 text-center">
            {hub.challengesTitle}
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {hub.challenges.map((item) => (
              <div key={item.title} className="p-8 rounded-2xl bg-gray-50 border border-black/5">
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-black/60 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50 border-t border-black/5">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-6 text-center">
            {hub.ordinanceTitle}
          </h2>
          <p className="text-lg text-black/65 font-medium leading-relaxed mb-10 text-center">
            {hub.ordinanceIntro}
          </p>
          <div className="space-y-5">
            {hub.ordinanceFacts.map((fact) => (
              <div key={fact.title} className="p-7 rounded-2xl bg-white border border-black/5">
                <h3 className="text-lg font-black mb-2">{fact.title}</h3>
                <p className="text-black/65 leading-relaxed">{fact.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-sm text-black/55 leading-relaxed">{hub.ordinanceDisclaimer}</p>
          <ul className="mt-4 space-y-2 text-sm">
            {hub.sources.map((source) => (
              <li key={source.href}>
                <a
                  href={source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary font-semibold hover:underline"
                >
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-6 text-center">
            {hub.seasonTitle}
          </h2>
          <p className="text-lg text-black/65 font-medium leading-relaxed mb-10 text-center">
            {hub.seasonIntro}
          </p>
          <div className="space-y-6">
            {hub.seasons.map((season) => (
              <div key={season.title} className="p-8 rounded-2xl bg-primary/5 border border-primary/10">
                <h3 className="text-xl font-black mb-3">{season.title}</h3>
                <p className="text-black/70 leading-relaxed">{season.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white border-t border-black/5">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-4">{hub.servicesTitle}</h2>
            <p className="text-lg text-black/60 font-medium">Standardized excellence, executed locally.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {hub.services.map((service) => (
              <div key={service.title} className="p-8 rounded-2xl bg-gray-50 border border-black/5">
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-black/60 text-sm leading-relaxed">{service.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary/5 border-t border-black/5">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-10 text-center">
            {hub.name} owner FAQs
          </h2>
          <div className="space-y-4">
            {hub.faqs.map((faq) => (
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
              Free {hub.name} revenue audit
            </h2>
            <p className="text-lg text-black/60 font-medium leading-relaxed">
              Share a few property details. We will open the discovery call calendar so you can review pricing, calendar strategy, and local operations with the Suite Capacity team.
            </p>
          </div>
          <div className="rounded-3xl border border-black/10 bg-gray-50 p-6 md:p-8 shadow-sm">
            <RevenueAuditForm town={hub.townValue} />
          </div>
        </div>
      </section>

      {hub.relatedLinks && hub.relatedLinks.length > 0 && (
        <section className="py-20 bg-white border-t border-black/5">
          <div className="container mx-auto px-6 max-w-5xl">
            <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-4 text-center">
              Related owner resources
            </h2>
            <p className="text-lg text-black/60 font-medium leading-relaxed mb-10 text-center">
              Compare nearby Jersey Shore town rules, review the ordinance guide, and see how local full-service management differs from national platforms.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {hub.relatedLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <div className="p-5 rounded-2xl bg-gray-50 border border-black/5 hover:border-primary/20 hover:shadow-lg transition-all">
                    <span className="font-bold text-black/80">{link.label}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-20 border-t border-black/5 bg-gray-50">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
            <h3 className="text-2xl font-black">Explore nearby markets</h3>
            <Link href={`/${market.slug}`}>
              <Button variant="outline" className="gap-2 rounded-xl text-xs uppercase tracking-widest font-black">
                <ArrowLeft className="w-4 h-4" /> Back to {market.name} hub
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {nearbyTowns.map((sub) => (
              <Link key={sub.slug} href={`/${sub.slug}`}>
                <div className="p-6 rounded-2xl bg-white border border-black/5 hover:border-primary/20 hover:shadow-lg transition-all flex items-center justify-between group">
                  <span className="font-bold text-black/80 group-hover:text-primary transition-colors">{sub.name}</span>
                  <MapPin className="w-4 h-4 text-black/20 group-hover:text-primary transition-colors" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
