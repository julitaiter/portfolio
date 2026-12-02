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
    <article className="panel flex h-full flex-col hover:border-line-strong focus-within:border-accent">
      <p className="meta mb-2">{t.types[project.type]}{project.status !== 'unknown' && ` · ${t.statuses[project.status]}`}</p>
      <Heading className="text-xl leading-snug font-semibold tracking-tight sm:text-2xl">
        <Link className="text-link" href={projectPath(locale, project.slug)}>{project.name}</Link>
      </Heading>
      <p className="mt-1 font-medium">{project.subtitle}</p>
      <p className="mt-2 mb-4 max-w-readable text-muted">{project.summary}</p>
      <div className="mt-auto"><Tags items={project.labels} /></div>
    </article>
  );
}
