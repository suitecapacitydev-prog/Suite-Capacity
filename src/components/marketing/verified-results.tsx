import Link from 'next/link';
import { ArrowRight, BadgeCheck } from 'lucide-react';
import { CASE_STUDY_CARDS, CASE_STUDIES_PATH } from '@/data/case-studies';

export function VerifiedResults() {
  return (
    <section className="py-20 bg-white border-t border-black/5">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="text-center mb-12">
          <p className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 text-primary text-xs font-black uppercase tracking-[0.2em] mb-6 border border-primary/20">
            <BadgeCheck className="w-4 h-4" /> Verified local results
          </p>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-4">
            Jersey Shore owner case studies
          </h2>
          <p className="text-lg text-black/60 font-medium leading-relaxed max-w-3xl mx-auto">
            See how Suite Capacity manages Jersey Shore homes and hotels. These case studies cover a Seaside Park beach home, a 21-unit Seaside Heights boutique hotel, and a Lavallette second home.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {CASE_STUDY_CARDS.map((study, index) => (
            <Link
              key={study.href}
              href={study.href}
              className={`group ${index === CASE_STUDY_CARDS.length - 1 ? 'md:col-span-2 md:w-[calc(50%-1rem)] md:justify-self-center' : ''}`}
            >
              <article className="h-full rounded-3xl border border-black/10 bg-gray-50 overflow-hidden hover:border-primary/20 hover:shadow-lg transition-all">
                <div className="aspect-[16/9] overflow-hidden bg-black/5">
                  <img
                    src={study.image}
                    alt={study.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-7">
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
                  <h3 className="text-2xl font-black tracking-tight mb-3">{study.title}</h3>
                  <p className="text-black/65 leading-relaxed mb-6">{study.summary}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                    {study.metrics.map((metric) => (
                      <div key={metric.label} className="rounded-2xl bg-white border border-black/5 p-3">
                        <p className="font-black text-primary text-base">{metric.value}</p>
                        <p className="text-[11px] text-black/50 font-semibold leading-snug mt-1">{metric.label}</p>
                      </div>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest text-primary">
                    Read the case study <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </article>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href={CASE_STUDIES_PATH}
            className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest text-primary hover:underline"
          >
            View all case studies <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
