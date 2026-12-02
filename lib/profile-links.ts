import { closeSync, openSync, readSync, statSync } from 'node:fs';
import { join } from 'node:path';
import type { z } from 'zod';
import type { Dictionary, Locale, profileSchema } from './schemas';

function isPdf(path: string) {
  if (!statSync(path, { throwIfNoEntry: false })?.isFile()) return false;

  const file = openSync(path, 'r');
  try {
    const signature = Buffer.alloc(5);
    return readSync(file, signature) === signature.length && signature.toString() === '%PDF-';
  } finally {
    closeSync(file);
  }
}

export function profileLinks(
  profile: Pick<z.infer<typeof profileSchema>, 'links' | 'cv'>,
  locale: Locale,
  labels: Pick<Dictionary, 'email' | 'cv'>,
  publicDirectory: string,
): { href: string; label: string; download?: boolean }[] {
  const { github, linkedin, email } = profile.links;
  const cv = profile.cv?.[locale];
  const download = cv && isPdf(join(publicDirectory, cv.slice(1)));

  return [
    ...(github ? [{ href: github, label: 'GitHub' }] : []),
    ...(linkedin ? [{ href: linkedin, label: 'LinkedIn' }] : []),
    ...(email ? [{ href: `mailto:${email}`, label: labels.email }] : []),
    ...(cv && download ? [{ href: cv, label: labels.cv, download: true }] : []),
  ];
}
