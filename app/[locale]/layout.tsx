import Link from 'next/link';
import { profile, translations } from '@/lib/content';
import { locales } from '@/lib/schemas';
import { requireLocale, type LocalizedParams } from '@/lib/i18n';
import { projectPath } from '@/lib/project-rules';
import { siteUrl } from '@/lib/seo';
import '../globals.css';

export const metadata = { metadataBase: siteUrl };
export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function Layout({ children, params }: LocalizedParams & { children: React.ReactNode }) {
  const locale = requireLocale((await params).locale);
  const t = translations[locale];

  return (
    <html lang={locale}>
      <body>
        <a className="skip-link" href="#main">{t.skip}</a>
        <header className="border-b border-line">
          <nav aria-label={t.navigation} className="shell flex flex-wrap items-center justify-between gap-x-5 py-2">
            <Link className="brand" href={`/${locale}`}>{profile.name}</Link>
            <Link className="nav-link" href={projectPath(locale)}>{t.projects}</Link>
          </nav>
        </header>
        {children}
        <footer className="shell border-t border-line py-6 text-sm text-muted">{profile.name}</footer>
      </body>
    </html>
  );
}
