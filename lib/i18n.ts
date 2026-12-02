import { notFound } from 'next/navigation';
import { locales, type Locale } from './schemas';

export type LocalizedParams = { params: Promise<{ locale: string }> };

export function requireLocale(value: string): Locale {
  const locale = locales.find((locale) => locale === value);
  if (!locale) notFound();
  return locale;
}
