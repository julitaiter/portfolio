import assert from 'node:assert/strict';
import { test } from 'node:test';
import source from '../content/projects.json';
import skills from '../content/skills.json';
import { featuredProjects, filterProjects, projectParams, projectPath, publishedProjects } from '../lib/project-rules';
import { locales, projectsSchema } from '../lib/schemas';

const schema = projectsSchema(new Set(skills.flatMap(({ items }) => Object.keys(items))));
const copy = { name: 'Fixture', subtitle: 'Fixture', summary: 'Fixture', description: 'Fixture' };
const fixture = {
  id: 'first', slug: 'first', type: 'personal', status: 'unknown', published: true,
  featured: true, featuredOrder: 1, catalogOrder: 1, categories: ['fullstack'],
  technologies: ['django', 'fastapi'], disclosure: 'public', content: { es: copy, en: copy },
};
const items = schema.parse([
  fixture,
  { ...fixture, id: 'second', slug: 'second', type: 'academic', featured: false, catalogOrder: 2, technologies: ['django'] },
]);

test('validates the source and rejects unsafe or inconsistent editorial data', () => {
  assert.ok(schema.safeParse(source).success);
  const [first] = items;
  assert.equal(schema.safeParse([{ ...first, disclosure: 'pending-approval' }]).success, false);
  assert.equal(schema.safeParse([{ ...first, type: 'professional' }]).success, false);
  assert.equal(schema.safeParse([{ ...first, featuredOrder: null }]).success, false);
  assert.equal(schema.safeParse([first, first]).success, false);
  assert.equal(schema.safeParse([{ ...first, slug: 'A/B' }]).success, false);
  assert.equal(schema.safeParse([{ ...first, content: { es: first.content.es } }]).success, false);
  assert.equal(schema.safeParse([{ ...first, links: { demo: 'http://example.com' } }]).success, false);
  assert.equal(schema.safeParse([{ ...first, technologies: ['unknown-technology'] }]).success, false);
  assert.equal(schema.safeParse([{ ...first, technologies: ['django', 'django'] }]).success, false);
});

test('only published projects produce catalog entries and locale detail routes', () => {
  const [first, second] = items;
  const draft = { ...first, id: 'draft', slug: 'draft', published: false } as const;
  const published = publishedProjects([second, draft, first]);
  assert.deepEqual(published.map(({ slug }) => slug), [first.slug, second.slug]);
  assert.deepEqual(featuredProjects(published).map(({ slug }) => slug), [first.slug]);
  assert.deepEqual(
    locales.flatMap((locale) => projectParams(published).map(({ slug }) => projectPath(locale, slug))),
    ['/es/projects/first', '/es/projects/second', '/en/projects/first', '/en/projects/second'],
  );
});

test('combines filters, supports clearing and preserves publication order', () => {
  const published = publishedProjects(items);
  assert.deepEqual(filterProjects(published, 'personal', 'fastapi').map(({ slug }) => slug), ['first']);
  assert.deepEqual(filterProjects(published, 'academic', 'fastapi'), []);
  assert.deepEqual(filterProjects(published, '', 'django'), published);
  assert.deepEqual(filterProjects(published, '', ''), published);
});

test('publishes the bilingual Bondiala MVP in the catalog, filters, and featured projects', () => {
  const catalog = schema.parse(source);
  const project = catalog.find(({ slug }) => slug === 'bondiala');
  assert.ok(project);
  assert.equal(project.published, true);
  assert.equal(project.disclosure, 'public');
  assert.equal(project.status, 'mvp');
  assert.equal(project.links, undefined);
  assert.match(project.content.es.limitations?.join(' ') ?? '', /MVP local con cobertura parcial/);
  assert.match(project.content.en.limitations?.join(' ') ?? '', /Local MVP with partial coverage/);

  const published = publishedProjects(catalog);
  assert.ok(featuredProjects(published).includes(project));
  assert.ok(filterProjects(published, 'personal', 'nextjs').includes(project));
  assert.ok(!filterProjects(published, 'academic', 'nextjs').includes(project));
  assert.ok(projectParams(published).some(({ slug }) => slug === project.slug));
});
