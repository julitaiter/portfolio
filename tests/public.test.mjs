import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

const readJson = (file) => JSON.parse(readFileSync(file, 'utf8'));
const profile = readJson('content/profile.json');
const projects = readJson('content/projects.json');
const locales = ['es', 'en'];
const published = projects.filter(({ published, disclosure }) => published && disclosure !== 'pending-approval');
const excluded = projects.filter((project) => !published.includes(project));
const privateSlugs = [...new Set([
  ...excluded.map(({ slug }) => slug), 'pymes', 'notificate', 'saldos-iva', 'mua-reservas',
])];
const privateMarkers = [
  ...privateSlugs, 'saldos iva', 'mua reservas',
  ...excluded.flatMap(({ content }) => locales.flatMap((locale) =>
    [content[locale].name, content[locale].summary, content[locale].description])),
].map((value) => value.toLowerCase());
const escapeHtml = (value) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;');

function assertPublic(text, artifact) {
  const normalized = text.toLowerCase();
  assert.ok(privateMarkers.every((marker) => !normalized.includes(marker)), `Excluded project content in ${artifact}`);
}

test('production routes, contacts, CV, sitemap and client output follow editorial controls', { timeout: 30_000 }, async (context) => {
  const server = spawn(process.execPath, ['node_modules/next/dist/bin/next', 'start', '-H', '127.0.0.1', '-p', '0'], {
    stdio: ['ignore', 'pipe', 'inherit'],
  });
  context.after(() => server.kill());
  const base = await new Promise((resolve, reject) => {
    let log = '';
    const timer = setTimeout(() => reject(new Error('Next.js did not start')), 10_000);
    server.stdout.on('data', (chunk) => {
      log += chunk;
      const url = log.match(/http:\/\/127\.0\.0\.1:\d+/)?.[0];
      if (url && log.includes('Ready')) {
        clearTimeout(timer);
        resolve(url);
      }
    });
    server.once('error', (error) => { clearTimeout(timer); reject(error); });
    server.once('exit', (code) => { clearTimeout(timer); reject(new Error(`Next.js exited with code ${code}`)); });
  });

  const redirect = await fetch(base, { redirect: 'manual' });
  assert.equal(redirect.status, 307);
  assert.equal(redirect.headers.get('location'), '/es');
  assert.equal((await fetch(base + '/content/projects.json')).status, 404);

  const publicUrls = [];
  for (const locale of locales) {
    const alternate = locale === 'es' ? 'en' : 'es';
    const dictionary = readJson(`content/translations/${locale}.json`);
    for (const suffix of ['', '/projects', ...published.map(({ slug }) => `/projects/${slug}`)]) {
      const path = `/${locale}${suffix}`;
      publicUrls.push(`https://juliantaiter.dev.ar${path}`);
      const response = await fetch(base + path);
      assert.equal(response.status, 200, path);
      const html = await response.text();
      assertPublic(html, path);
      assert.ok(html.includes(`<html lang="${locale}"`));
      assert.ok(html.includes(`href="/${alternate}${suffix}"`));
      if (suffix === '' || suffix === '/projects') {
        assert.ok(html.includes(`href="/${locale}/projects/bondiala">Bondiala</a>`));
      }
      if (suffix === '/projects/bondiala') {
        assert.match(html, locale === 'es' ? /MVP local con cobertura parcial/ : /Local MVP with partial coverage/);
        assert.ok(!/<img\b/.test(html));
      }
      const anchors = [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)];
      for (const [, attributes, label] of anchors) {
        const href = attributes.match(/\bhref="([^"]+)"/)?.[1];
        assert.ok(href, `Missing link destination on ${path}`);
        const url = new URL(href, 'https://juliantaiter.dev.ar');
        const external = ['http:', 'https:'].includes(url.protocol) && url.origin !== 'https://juliantaiter.dev.ar';
        if (external) {
          assert.match(attributes, /\btarget="_blank"/);
          assert.match(attributes, /\brel="noopener noreferrer"/);
          assert.ok(label.includes(`<span class="sr-only"> (${dictionary.newTab})</span>`));
        } else {
          assert.doesNotMatch(attributes, /\btarget=/);
          assert.ok(!label.includes(dictionary.newTab));
        }
      }
      const project = published.find(({ slug }) => suffix === `/projects/${slug}`);
      for (const url of Object.values(project?.links ?? {})) {
        assert.ok(anchors.some(([, attributes]) => attributes.includes(`href="${escapeHtml(url)}"`)));
      }
      if (suffix) continue;

      const contactUrls = [profile.links.github, profile.links.linkedin, profile.links.email && `mailto:${profile.links.email}`].filter(Boolean);
      const cv = profile.cv?.[locale];
      const cvExists = cv && statSync(join('public', cv.slice(1)), { throwIfNoEntry: false })?.isFile();
      const buttons = [...html.matchAll(/<a class="button" href="([^"]*)"/g)].map((match) => match[1]);
      assert.deepEqual(buttons, [...contactUrls.map(escapeHtml), ...(cvExists ? [cv] : [])]);
      if (cvExists) {
        assert.ok(html.includes(`href="${cv}" download="">${dictionary.cv}`));
        const download = await fetch(base + cv);
        assert.equal(download.status, 200);
        assert.match(download.headers.get('content-type') ?? '', /^application\/pdf\b/);
        assert.equal((await download.text()).slice(0, 5), '%PDF-');
      }
    }
    for (const slug of privateSlugs) {
      const response = await fetch(`${base}/${locale}/projects/${slug}`);
      assert.equal(response.status, 404);
    }
  }

  const sitemap = await fetch(base + '/sitemap.xml');
  assert.equal(sitemap.status, 200);
  const xml = await sitemap.text();
  assertPublic(xml, 'sitemap');
  assert.deepEqual([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]).sort(), publicUrls.sort());

  for (const [directory, extension] of [
    ['.next/static', /\.(js|css|json)$/], ['.next/server/app', /\.(html|rsc|body|txt)$/],
    ['public', /\.(html|js|css|json|txt)$/],
  ]) {
    if (!statSync(directory, { throwIfNoEntry: false })?.isDirectory()) continue;
    for (const file of readdirSync(directory, { recursive: true }).filter((name) => extension.test(name))) {
      assertPublic(readFileSync(join(directory, file), 'utf8'), 'production build output');
    }
  }
});
