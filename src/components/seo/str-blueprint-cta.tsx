import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';

export function wizardBlueprintHref(town?: string): string {
  const trimmed = town?.trim();
  if (!trimmed) return '/wizard';
  return `/wizard?town=${encodeURIComponent(trimmed)}`;
}

interface StrBlueprintCalloutProps {
  town?: string;
}

export function StrBlueprintCallout({ town }: StrBlueprintCalloutProps) {
  const href = wizardBlueprintHref(town);
  const townLabel = town?.trim();

  return (
    <section className="py-20 bg-white border-t border-black/5">
      <div className="container mx-auto px-6 max-w-4xl">
        <div className="rounded-3xl border border-primary/15 bg-primary/5 p-8 md:p-12 text-center shadow-sm">
          <p className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-primary text-xs font-black uppercase tracking-[0.2em] mb-6 border border-primary/20">
            <Sparkles className="w-4 h-4" /> Free owner tool
          </p>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-4">
            Get Your Free STR Blueprint AI
          </h2>
          <p className="text-lg text-black/65 font-medium leading-relaxed mb-8 max-w-2xl mx-auto">
            {townLabel
              ? `Start Suite Capacity’s free Jersey Shore STR Blueprint AI with ${townLabel} already selected. Enter the full property address, review operations, and get a structured owner briefing.`
              : 'Start Suite Capacity’s free Jersey Shore STR Blueprint AI for your vacation rental. Enter the property address, review operations, and get a structured owner briefing.'}
          </p>
          <Link href={href}>
            <Button className="h-14 px-8 rounded-2xl bg-primary text-white font-black uppercase tracking-widest gap-2 shadow-xl shadow-primary/20 border-none">
              Get Your Free STR Blueprint AI <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
