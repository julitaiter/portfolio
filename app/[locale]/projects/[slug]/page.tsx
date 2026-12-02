import Link from 'next/link';
import { notFound } from 'next/navigation';
import { DestinationLink } from '@/components/destination-link';
import { Tags } from '@/components/ui';
import { profile, technologyLabel, translations } from '@/lib/content';
import { requireLocale } from '@/lib/i18n';
import { projectParams, projectPath } from '@/lib/project-rules';
import { getProject, projects } from '@/lib/projects';
import { projectLinkKinds } from '@/lib/schemas';
import { localizedMetadata } from '@/lib/seo';

type Props = { params: Promise<{ locale: string; slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return projectParams(projects);
}

async function projectPageData(params: Props['params']) {
  const { locale: value, slug } = await params;
  const locale = requireLocale(value);
  const project = getProject(slug);
  if (!project) notFound();
  return { locale, project, copy: project.content[locale], t: translations[locale], suffix: `/projects/${slug}` };
}

export async function generateMetadata({ params }: Props) {
  const { locale, copy, suffix } = await projectPageData(params);
  return localizedMetadata(locale, suffix, `${copy.name} · ${profile.name}`, copy.summary);
}

export default async function ProjectDetail({ params }: Props) {
  const { locale, project, copy, t } = await projectPageData(params);
  const sections = [
    [t.overview, copy.description], [t.audience, copy.audience], [t.highlights, copy.highlights],
    [t.architecture, copy.architecture], [t.challenges, copy.challenges], [t.results, copy.results],
    [t.limitations, copy.limitations],
  ] as const;
  const links = projectLinkKinds.flatMap((kind) => {
    const url = project.links?.[kind];
    return url ? [{ url, label: t.linkLabels[kind] }] : [];
  });

  return (
    <main id="main" tabIndex={-1} className="shell page">
      <article className="mx-auto max-w-3xl space-y-8">
        <header>
          <Link className="text-link mb-6 inline-block" href={projectPath(locale)}>{t.back}</Link>
          <p className="mb-2 text-sm text-accent">{t.types[project.type]}{project.status !== 'unknown' && ` · ${t.statuses[project.status]}`}</p>
          <h1 className="hero-title">{copy.name}</h1>
          <p className="mt-3 max-w-readable text-lg text-muted">{copy.subtitle}</p>
        </header>
        {sections.map(([label, value]) => {
          if (!value?.length) return null;
          return (
            <section key={label}>
              <h2 className="section-title mb-3">{label}</h2>
              {typeof value === 'string' ? <p className="max-w-readable text-muted">{value}</p> :
                <ul className="max-w-readable list-disc space-y-2 pl-5 text-muted">{value.map((item, index) => <li key={index}>{item}</li>)}</ul>}
            </section>
          );
        })}
        {project.technologies.length > 0 && (
          <section>
            <h2 className="section-title mb-3">{t.stack}</h2>
            {copy.stack && Object.values(copy.stack).some((items) => items.length > 0) ?
              <dl className="space-y-3">{Object.entries(copy.stack).map(([layer, items]) => items.length > 0 && (
                <div key={layer}><dt className="mb-2 font-medium">{t.layers[layer as keyof typeof t.layers]}</dt><dd><Tags items={items.map(technologyLabel)} /></dd></div>
              ))}</dl> : <Tags items={project.technologies.map(technologyLabel)} />}
          </section>
        )}
        {copy.note && <p className="panel text-muted">{copy.note}</p>}
        {links.length > 0 && (
          <section>
            <h2 className="section-title mb-3">{t.links}</h2>
            <ul role="list" className="flex flex-wrap gap-2">
              {links.map(({ url, label }) => (
                <li key={label}>
                  <DestinationLink className="button" href={url} newTabLabel={t.newTab}>{label}</DestinationLink>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </main>
  );
}
