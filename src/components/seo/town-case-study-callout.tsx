import Link from 'next/link';
import { ArrowRight, BadgeCheck } from 'lucide-react';

interface TownCaseStudyCalloutProps {
  eyebrow?: string;
  title: string;
  body: string;
  href: string;
  cta: string;
  metrics: { value: string; label: string }[];
}

export function TownCaseStudyCallout({
  eyebrow = 'Verified local results',
  title,
  body,
  href,
  cta,
  metrics,
}: TownCaseStudyCalloutProps) {
  return (
    <section className="py-20 bg-white border-t border-black/5">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="rounded-3xl border border-primary/15 bg-primary/5 p-8 md:p-10">
          <p className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-primary text-xs font-black uppercase tracking-[0.2em] mb-6 border border-primary/20">
            <BadgeCheck className="w-4 h-4" /> {eyebrow}
          </p>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-4">{title}</h2>
          <p className="text-lg text-black/65 font-medium leading-relaxed mb-8">{body}</p>
          <div className="grid sm:grid-cols-3 gap-4 mb-8">
            {metrics.map((metric) => (
              <div key={metric.label} className="rounded-2xl bg-white border border-black/5 p-5">
                <p className="text-2xl font-black text-primary">{metric.value}</p>
                <p className="text-sm text-black/55 font-semibold mt-1">{metric.label}</p>
              </div>
            ))}
          </div>
          <Link
            href={href}
            className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest text-primary hover:underline"
          >
            {cta} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
