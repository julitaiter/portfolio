import { Analytics } from '@vercel/analytics/next';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { SiteNavigation } from '@/components/site-navigation';
import { profile, translations } from '@/lib/content';
import { locales } from '@/lib/schemas';
import { requireLocale, type LocalizedParams } from '@/lib/i18n';
import { projects } from '@/lib/projects';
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
        <SiteNavigation
          locale={locale}
          name={profile.name}
          labels={{ navigation: t.navigation, projects: t.projects, language: t.language }}
          languageNames={{ es: translations.es.languageName, en: translations.en.languageName }}
          projectSlugs={projects.map(({ slug }) => slug)}
        />
        {children}
        <footer className="shell border-t border-line py-6 text-sm text-muted">{profile.name}</footer>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
