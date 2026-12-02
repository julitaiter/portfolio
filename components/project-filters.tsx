'use client';

import { useState } from 'react';
import { filterProjects } from '@/lib/project-rules';
import type { CardProject } from '@/lib/projects';
import type { Dictionary, Locale } from '@/lib/schemas';
import { ProjectCard } from './project-card';

export function ProjectFilters({ projects, locale, t }: { projects: CardProject[]; locale: Locale; t: Dictionary }) {
  const [type, setType] = useState('');
  const [technology, setTechnology] = useState('');
  const types = [...new Set(projects.map((project) => project.type))].sort();
  const technologies = new Map(projects.flatMap((project) => project.technologies.map((id, index) => [id, project.labels[index]] as const)));
  const options = [...technologies].sort((a, b) => a[1].localeCompare(b[1], locale));
  const filtered = filterProjects(projects, type, technology);

  if (!projects.length) return <p className="panel text-muted">{t.emptyCatalog}</p>;

  return (
    <>
      <div className="panel flex flex-wrap items-end gap-4">
        <label className="filter-label">{t.type}
          <select value={type} onChange={(event) => setType(event.target.value)}>
            <option value="">{t.allTypes}</option>
            {types.map((type) => <option key={type} value={type}>{t.types[type]}</option>)}
          </select>
        </label>
        <label className="filter-label">{t.technology}
          <select value={technology} onChange={(event) => setTechnology(event.target.value)}>
            <option value="">{t.allTechnologies}</option>
            {options.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </label>
        <button className="button" type="button" onClick={() => { setType(''); setTechnology(''); }}>{t.reset}</button>
      </div>
      <p role="status" className="my-5 text-sm text-muted">{filtered.length ? `${t.count}: ${filtered.length}` : t.noMatches}</p>
      {filtered.length > 0 && (
        <ul role="list" className="grid gap-4 sm:grid-cols-2">
          {filtered.map((project) => <li key={project.slug}><ProjectCard project={project} locale={locale} t={t} heading="h2" /></li>)}
        </ul>
      )}
    </>
  );
}
