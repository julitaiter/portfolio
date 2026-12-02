import { ProjectFilters } from '@/components/project-filters';
import { profile, translations } from '@/lib/content';
import { requireLocale, type LocalizedParams } from '@/lib/i18n';
import { projectCardData, projects } from '@/lib/projects';
import { localizedMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: LocalizedParams) {
  const locale = requireLocale((await params).locale);
  const t = translations[locale];
  return localizedMetadata(locale, '/projects', `${t.projects} · ${profile.name}`, t.catalogIntro);
}

export default async function Catalog({ params }: LocalizedParams) {
  const locale = requireLocale((await params).locale);
  const t = translations[locale];
  return (
    <main id="main" tabIndex={-1} className="shell page">
      <h1 className="hero-title">{t.projects}</h1>
      <p className="mb-7 mt-3 max-w-readable text-muted">{t.catalogIntro}</p>
      <ProjectFilters projects={projects.map((project) => projectCardData(project, locale))} locale={locale} t={t} />
    </main>
  );
}
