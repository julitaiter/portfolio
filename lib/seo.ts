import type { Metadata } from 'next';
import { locales, type Locale } from './schemas';

export const siteUrl = new URL('https://juliantaiter.dev.ar');

export function localizedMetadata(locale: Locale, suffix: string, title: string, description: string): Metadata {
  const path = `/${locale}${suffix}`;
  return {
    title, description,
    alternates: {
      canonical: path,
      languages: Object.fromEntries(locales.map((language) => [language, `/${language}${suffix}`])),
    },
    openGraph: { title, description, url: path, type: 'website', locale: locale === 'es' ? 'es_AR' : 'en_US' },
  };
}
