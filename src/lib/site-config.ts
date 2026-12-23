/**
 * Suite Capacity site-wide public config.
 *
 * PRIMARY PHONE (single source of truth)
 * --------------------------------------
 * Default: (833) 458-8777 / +18334588777
 *
 * Billy: confirm this number before production. The live site currently
 * also shows (855) 303-4545 on the footer, invest page, contact/legal
 * pages, and guest-list placeholders. PR #1 updated the homepage hero
 * and lower homepage CTAs to 833-458-8777. Change SITE_PHONE below to
 * swap the display string, tel: href, and schema telephone everywhere.
 */

export const SITE_URL = 'https://suitecapacity.com';

export const SITE_NAME = 'Suite Capacity';
export const SITE_DBA = 'Suite Capacity Property Management';

export const SITE_EMAIL = 'info@suitecapacity.com';

export const CALENDLY_URL =
  'https://calendly.com/suitecapacity/consultation-and-discovery-call';

/**
 * Primary public phone number.
 * Swap `e164` and `display` together if the production number changes.
 */
export const SITE_PHONE = {
  /** Human-readable display, e.g. footer and contact copy */
  display: '(833) 458-8777',
  /** Display with country code */
  displayIntl: '+1 (833) 458-8777',
  /** E.164 value used in tel: links and JSON-LD */
  e164: '+18334588777',
  /** Ready-to-use href for click-to-call */
  telHref: 'tel:+18334588777',
} as const;

export const SITE_PHONE_ALT_CANDIDATE = {
  display: '(855) 303-4545',
  e164: '+18553034545',
  note: 'Previously used on footer, invest, contact, and legal pages. Confirm with Billy before switching.',
} as const;
