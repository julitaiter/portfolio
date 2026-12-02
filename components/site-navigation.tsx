'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { projectPath } from '@/lib/project-rules';
import type { Locale } from '@/lib/schemas';

export function SiteNavigation({ locale, name, labels, languageNames, projectSlugs }: {
  locale: Locale;
  name: string;
  labels: { navigation: string; projects: string; language: string };
  languageNames: Record<Locale, string>;
  projectSlugs: string[];
}) {
  const pathname = usePathname();
  const catalog = projectPath(locale);
  const inCatalog = pathname === catalog || pathname.startsWith(`${catalog}/`);
  const currentProject = projectSlugs.find((slug) => pathname === projectPath(locale, slug));
  const other = locale === 'es' ? 'en' : 'es';
  const alternate = inCatalog ? projectPath(other, currentProject) : `/${other}`;

  return (
    <header className="border-b border-line">
      <div className="shell flex flex-wrap items-center justify-between gap-x-3 py-2">
        <nav aria-label={labels.navigation} className="flex flex-wrap items-center gap-x-4 sm:gap-x-8">
          <Link className="brand" href={`/${locale}`} aria-current={pathname === `/${locale}` ? 'page' : undefined}>{name}</Link>
          <Link className="nav-link" href={catalog} aria-current={pathname === catalog ? 'page' : undefined}>{labels.projects}</Link>
        </nav>
        <nav aria-label={labels.language} className="ml-auto flex items-center gap-1">
          <span className="language current" aria-current="true">
            <span aria-hidden="true">{locale.toUpperCase()}</span>
            <span className="sr-only">{languageNames[locale]}</span>
          </span>
          <Link className="language" href={alternate} hrefLang={other} lang={other} aria-label={languageNames[other]}>
            {other.toUpperCase()}
          </Link>
        </nav>
      </div>
    </header>
  );
}
