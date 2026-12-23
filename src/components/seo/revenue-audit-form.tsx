'use client';

import { useMemo, useState } from 'react';
import { CALENDLY_URL } from '@/lib/site-config';
import { Button } from '@/components/ui/button';
import { Loader2 } from 'lucide-react';

const BEDROOM_OPTIONS = ['1', '2', '3', '4', '5', '6+'] as const;

const inputClass =
  'w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm text-black placeholder:text-black/35 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/40';

interface RevenueAuditFormProps {
  town: string;
}

function buildCalendlyUrl(name: string, email: string) {
  const url = new URL(CALENDLY_URL);
  url.searchParams.set('name', name);
  url.searchParams.set('email', email);
  return url.toString();
}

export function RevenueAuditForm({ town }: RevenueAuditFormProps) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    address: '',
    town,
    bedrooms: '3',
    notes: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const calendlyFallback = useMemo(
    () => buildCalendlyUrl(form.name.trim() || 'Owner', form.email.trim()),
    [form.name, form.email],
  );

  const update = (key: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const address = form.address.trim();

    if (!name || !email || !address || !form.town.trim() || !form.bedrooms) {
      setError('Please complete your name, email, property address, town, and bedroom count.');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    const calendlyUrl = buildCalendlyUrl(name, email);

    try {
      await fetch('/api/revenue-audit/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          address,
          town: form.town.trim(),
          bedrooms: form.bedrooms,
          notes: form.notes.trim(),
        }),
      });
    } catch {
      // Lead capture is best-effort. Always send the owner to Calendly.
    }

    window.location.assign(calendlyUrl);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-black/70 mb-1.5" htmlFor="audit-name">
            Owner name
          </label>
          <input
            id="audit-name"
            className={inputClass}
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            autoComplete="name"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-black/70 mb-1.5" htmlFor="audit-email">
            Email
          </label>
          <input
            id="audit-email"
            type="email"
            className={inputClass}
            value={form.email}
            onChange={(e) => update('email', e.target.value)}
            autoComplete="email"
            required
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-black/70 mb-1.5" htmlFor="audit-address">
          Property address
        </label>
        <input
          id="audit-address"
          className={inputClass}
          value={form.address}
          onChange={(e) => update('address', e.target.value)}
          autoComplete="street-address"
          required
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold text-black/70 mb-1.5" htmlFor="audit-town">
            Town
          </label>
          <input
            id="audit-town"
            className={inputClass}
            value={form.town}
            onChange={(e) => update('town', e.target.value)}
            required
          />
        </div>
        <div>
          <label className="block text-sm font-semibold text-black/70 mb-1.5" htmlFor="audit-bedrooms">
            Bedrooms
          </label>
          <select
            id="audit-bedrooms"
            className={inputClass}
            value={form.bedrooms}
            onChange={(e) => update('bedrooms', e.target.value)}
            required
          >
            {BEDROOM_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-black/70 mb-1.5" htmlFor="audit-notes">
          Notes <span className="font-normal text-black/40">(optional)</span>
        </label>
        <textarea
          id="audit-notes"
          className={`${inputClass} min-h-[110px] resize-y`}
          value={form.notes}
          onChange={(e) => update('notes', e.target.value)}
          placeholder="Seasonal goals, current listing links, or questions for the discovery call."
        />
      </div>

      {error && <p className="text-sm text-red-600 font-medium">{error}</p>}

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full h-14 rounded-2xl bg-primary text-white font-black uppercase tracking-widest"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin mr-2" />
            Opening your discovery call
          </>
        ) : (
          'Request free revenue audit'
        )}
      </Button>

      <p className="text-xs text-black/50 leading-relaxed">
        After you submit, we open the Suite Capacity discovery call so you can pick a time.{' '}
        <a href={calendlyFallback} className="text-primary font-semibold hover:underline">
          Prefer to book directly?
        </a>
      </p>
    </form>
  );
}
