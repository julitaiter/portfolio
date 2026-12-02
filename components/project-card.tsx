import Link from 'next/link';
import { projectPath } from '@/lib/project-rules';
import type { CardProject } from '@/lib/projects';
import type { Dictionary, Locale } from '@/lib/schemas';
import { Tags } from './ui';

export function ProjectCard({ project, locale, t, heading: Heading = 'h3' }: {
  project: CardProject;
  locale: Locale;
  t: Dictionary;
  heading?: 'h2' | 'h3';
}) {
  return (
    <article className="panel h-full space-y-3">
      <p className="text-sm text-muted">{t.types[project.type]}{project.status !== 'unknown' && ` · ${t.statuses[project.status]}`}</p>
      <Heading className="text-xl font-semibold"><Link className="text-link" href={projectPath(locale, project.slug)}>{project.name}</Link></Heading>
      <p className="text-muted">{project.summary}</p>
      <Tags items={project.labels} />
    </article>
  );
}
