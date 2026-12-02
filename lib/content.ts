import 'server-only';

import profileJson from '@/content/profile.json';
import experienceJson from '@/content/experience.json';
import educationJson from '@/content/education.json';
import skillsJson from '@/content/skills.json';
import es from '@/content/translations/es.json';
import en from '@/content/translations/en.json';
import { educationSchema, experienceSchema, profileSchema, skillsSchema, translationsSchema } from './schemas';

export const profile = profileSchema.parse(profileJson);
export const education = educationSchema.parse(educationJson);
export const skills = skillsSchema.parse(skillsJson);
export const experience = experienceSchema.parse(experienceJson).sort((a, b) => b.start.localeCompare(a.start));
export const translations = { es: translationsSchema.parse(es), en: translationsSchema.parse(en) };

const technologies = new Map<string, string>();
for (const { items } of skills) {
  for (const [id, label] of Object.entries(items)) {
    if (technologies.has(id)) throw new Error(`Duplicate technology ID: ${id}`);
    technologies.set(id, label);
  }
}

export const technologyIds = new Set(technologies.keys());

export function technologyLabel(id: string) {
  const label = technologies.get(id);
  if (!label) throw new Error(`Unknown technology ID: ${id}`);
  return label;
}

for (const entry of experience) entry.technologies.forEach(technologyLabel);
