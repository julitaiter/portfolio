import type { Locale, Project } from './schemas';

export function publishedProjects(projects: readonly Project[]) {
  return projects.filter((project) => project.published && project.disclosure !== 'pending-approval')
    .sort((a, b) => a.catalogOrder - b.catalogOrder || a.slug.localeCompare(b.slug, 'en'));
}

export function featuredProjects(published: readonly Project[]) {
  return published.filter((project) => project.featured)
    .sort((a, b) => (a.featuredOrder ?? Infinity) - (b.featuredOrder ?? Infinity));
}

export function projectParams(published: readonly Project[]) {
  return published.map(({ slug }) => ({ slug }));
}

type FilterableProject = Pick<Project, 'type' | 'technologies'>;

export function filterProjects<T extends FilterableProject>(projects: readonly T[], type: string, technology: string) {
  return projects.filter((project) =>
    (!type || project.type === type) && (!technology || project.technologies.includes(technology)));
}

export function projectPath(locale: Locale, slug?: string) {
  return `/${locale}/projects${slug ? `/${slug}` : ''}`;
}
