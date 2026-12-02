import { z } from 'zod';

const text = z.string().trim().min(1);
export const locales = ['es', 'en'] as const;
export type Locale = typeof locales[number];
const translated = <T extends z.ZodType>(schema: T) => z.strictObject({ es: schema, en: schema });
const https = z.url({ protocol: /^https$/ });
const key = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/);
const order = z.number().int().positive();
const unique = (schema: z.ZodType<string>) => z.array(schema)
  .refine((items) => new Set(items).size === items.length, 'Duplicate values');

export const profileSchema = z.strictObject({
  name: text,
  role: translated(text),
  focus: translated(text),
  location: translated(text),
  summary: translated(text),
  links: z.strictObject({ github: https.optional(), linkedin: https.optional(), email: z.email().optional() }),
  cv: z.strictObject({
    es: z.string().regex(/^\/cv\/[a-z0-9-]+-es\.pdf$/).optional(),
    en: z.string().regex(/^\/cv\/[a-z0-9-]+-en\.pdf$/).optional(),
  }).optional(),
});

export const experienceSchema = z.array(z.strictObject({
  company: text, role: translated(text), start: month, end: month.optional(),
  summary: translated(text), technologies: unique(key),
}).refine(({ start, end }) => !end || end >= start, { path: ['end'], message: 'End precedes start' }));

export const educationSchema = z.strictObject({
  studies: z.array(z.strictObject({ institution: text, title: translated(text), date: z.union([month, z.string().regex(/^\d{4}$/)]) })),
  languages: z.array(translated(text)),
});

export const skillsSchema = z.array(z.strictObject({
  title: translated(text), items: z.record(key, text),
}));

export const projectTypes = ['professional', 'personal', 'academic'] as const;
const statuses = ['in-development', 'mvp', 'active', 'completed', 'unknown'] as const;
const layers = ['backend', 'frontend', 'data', 'integrations', 'infrastructure'] as const;
export const projectLinkKinds = ['repository', 'demo', 'documentation'] as const;
const projectCopy = z.strictObject({
  name: text, subtitle: text, summary: text, description: text,
  audience: text.optional(), highlights: z.array(text).optional(),
  stack: z.partialRecord(z.enum(layers), unique(key)).optional(),
  architecture: text.optional(), challenges: z.array(text).optional(),
  results: z.array(text).optional(), limitations: z.array(text).optional(), note: text.optional(),
});

export const projectSchema = z.strictObject({
  id: key, slug: key, type: z.enum(projectTypes), status: z.enum(statuses),
  published: z.boolean(), featured: z.boolean(), featuredOrder: order.nullish(), catalogOrder: order,
  categories: unique(z.enum(['backend', 'fullstack', 'automation', 'ai', 'integrations', 'geospatial', 'desktop', 'frontend'])),
  technologies: unique(key), links: z.partialRecord(z.enum(projectLinkKinds), https).optional(),
  disclosure: z.enum(['public', 'internal-approved', 'pending-approval']),
  lastReviewed: z.iso.date().optional(), content: translated(projectCopy),
});
export type Project = z.infer<typeof projectSchema>;

export function projectsSchema(technologyIds: ReadonlySet<string>) {
  return z.array(projectSchema).superRefine((projects, ctx) => {
    const ids = new Set<string>();
    const slugs = new Set<string>();
    const orders = new Set<number>();

    for (const [index, project] of projects.entries()) {
      const report = (path: (string | number)[], message: string) =>
        ctx.addIssue({ code: 'custom', path: [index, ...path], message });

      if (ids.has(project.id)) report(['id'], 'Duplicate ID');
      if (slugs.has(project.slug)) report(['slug'], 'Duplicate slug');
      ids.add(project.id);
      slugs.add(project.slug);

      if (project.published && project.disclosure === 'pending-approval') {
        report(['published'], 'Editorial approval is required');
      }
      if (project.published && project.type === 'professional' && project.disclosure !== 'internal-approved') {
        report(['disclosure'], 'Professional projects require internal approval');
      }
      if (project.published && project.featured) {
        const order = project.featuredOrder;
        if (order == null || orders.has(order)) {
          report(['featuredOrder'], 'Published featured projects need a unique order');
        } else {
          orders.add(order);
        }
      }

      for (const id of project.technologies) {
        if (!technologyIds.has(id)) report(['technologies'], `Unknown technology: ${id}`);
      }
      for (const locale of locales) {
        for (const ids of Object.values(project.content[locale].stack ?? {})) {
          for (const id of ids) {
            if (!project.technologies.includes(id)) report(['content', locale, 'stack'], `Technology absent from project: ${id}`);
          }
        }
      }
    }
  });
}

export const translationsSchema = z.strictObject({
  home: text, projects: text, language: text, languageName: text, navigation: text, skip: text,
  experience: text, featured: text, viewAll: text, skills: text, education: text, languages: text,
  current: text, email: text, newTab: text, cv: text, catalogIntro: text, type: text, technology: text,
  allTypes: text, allTechnologies: text, reset: text, emptyCatalog: text, noMatches: text,
  count: text, back: text, overview: text, audience: text, highlights: text, stack: text,
  architecture: text, challenges: text, results: text, limitations: text, links: text,
  types: z.record(z.enum(projectTypes), text), statuses: z.record(z.enum(statuses), text),
  layers: z.record(z.enum(layers), text), linkLabels: z.record(z.enum(projectLinkKinds), text),
});
export type Dictionary = z.infer<typeof translationsSchema>;
