import type { MetadataRoute } from 'next';
import { projects } from '@/lib/projects';
import { locales } from '@/lib/schemas';
import { siteUrl } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const suffixes = ['', '/projects', ...projects.map(({ slug }) => `/projects/${slug}`)];
  const url = (locale: string, suffix: string) => new URL(`/${locale}${suffix}`, siteUrl).href;
  return suffixes.flatMap((suffix) => {
    const languages = Object.fromEntries(locales.map((locale) => [locale, url(locale, suffix)]));
    return locales.map((locale) => ({ url: url(locale, suffix), alternates: { languages } }));
  });
}
