import 'server-only';

import projectsJson from '@/content/projects.json';
import { technologyIds, technologyLabel } from './content';
import { featuredProjects, publishedProjects } from './project-rules';
import { projectsSchema, type Locale, type Project } from './schemas';

export const projects = publishedProjects(projectsSchema(technologyIds).parse(projectsJson));
export const featured = featuredProjects(projects);

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function projectCardData(project: Project, locale: Locale) {
  const { slug, type, status, technologies } = project;
  const { name, subtitle, summary } = project.content[locale];
  return { slug, type, status, technologies, name, subtitle, summary, labels: technologies.map(technologyLabel) };
}
export type CardProject = ReturnType<typeof projectCardData>;
