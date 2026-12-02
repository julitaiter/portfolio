import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import profile from '../content/profile.json';
import experience from '../content/experience.json';
import education from '../content/education.json';
import es from '../content/translations/es.json';
import en from '../content/translations/en.json';
import { educationSchema, experienceSchema, profileSchema, translationsSchema } from '../lib/schemas';
import { profileLinks } from '../lib/profile-links';

test('validates bilingual professional content and rejects empty or invalid contact destinations', () => {
  assert.ok(profileSchema.safeParse(profile).success);
  assert.ok(experienceSchema.safeParse(experience).success);
  assert.ok(educationSchema.safeParse(education).success);
  assert.ok(translationsSchema.safeParse(es).success);
  assert.ok(translationsSchema.safeParse(en).success);
  assert.equal(profileSchema.safeParse({ ...profile, summary: { es: profile.summary.es } }).success, false);
  for (const links of [{ email: '' }, { email: 'invalid-email' }, { github: '' }, { linkedin: 'http://linkedin.com/in/fixture' }]) {
    assert.equal(profileSchema.safeParse({ ...profile, links }).success, false);
  }
  assert.equal(profileSchema.safeParse({ ...profile, cv: { es: '/cv/julian-taiter-en.pdf' } }).success, false);
});

test('renders only configured contacts and downloads for existing files in the selected language', (context) => {
  const publicDirectory = mkdtempSync(join(tmpdir(), 'portfolio-profile-'));
  context.after(() => rmSync(publicDirectory, { recursive: true }));
  const contacts = { email: 'fixture@example.com', github: 'https://github.com/fixture', linkedin: 'https://www.linkedin.com/in/fixture' };
  const profileData = profileSchema.parse({
    ...profile, links: contacts, cv: { es: '/cv/julian-taiter-es.pdf', en: '/cv/julian-taiter-en.pdf' },
  });
  assert.deepEqual(profileLinks({ links: {} }, 'es', es, publicDirectory), []);
  assert.deepEqual(profileLinks(profileData, 'es', es, publicDirectory), [
    { href: contacts.github, label: 'GitHub' },
    { href: contacts.linkedin, label: 'LinkedIn' },
    { href: 'mailto:fixture@example.com', label: es.email },
  ]);
  mkdirSync(join(publicDirectory, 'cv'));
  const spanish = join(publicDirectory, 'cv', 'julian-taiter-es.pdf');
  const english = join(publicDirectory, 'cv', 'julian-taiter-en.pdf');
  writeFileSync(spanish, '%PDF-1.7');
  mkdirSync(english);
  assert.deepEqual(profileLinks(profileData, 'es', es, publicDirectory).at(-1), {
    href: '/cv/julian-taiter-es.pdf', label: es.cv, download: true,
  });
  assert.ok(!profileLinks(profileData, 'en', en, publicDirectory).some((link) => link.download));
  rmSync(english, { recursive: true });
  writeFileSync(english, '');
  assert.ok(!profileLinks(profileData, 'en', en, publicDirectory).some((link) => link.download));
  writeFileSync(english, '%PDF-1.7');
  assert.deepEqual(profileLinks(profileData, 'en', en, publicDirectory).at(-1), {
    href: '/cv/julian-taiter-en.pdf', label: en.cv, download: true,
  });
});
