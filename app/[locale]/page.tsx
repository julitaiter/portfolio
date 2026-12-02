import { existsSync } from 'node:fs';
import { join } from 'node:path';
import Link from 'next/link';
import { Tags } from '@/components/ui';
import { ProjectCard } from '@/components/project-card';
import { education, experience, profile, skills, technologyLabel, translations } from '@/lib/content';
import { requireLocale, type LocalizedParams } from '@/lib/i18n';
import { projectPath } from '@/lib/project-rules';
import { featured, projectCardData } from '@/lib/projects';
import { localizedMetadata } from '@/lib/seo';

export async function generateMetadata({ params }: LocalizedParams) {
  const locale = requireLocale((await params).locale);
  return localizedMetadata(locale, '', `${profile.name} · ${profile.role[locale]}`, profile.summary[locale]);
}

export default async function Home({ params }: LocalizedParams) {
  const locale = requireLocale((await params).locale);
  const t = translations[locale];
  const format = new Intl.DateTimeFormat(locale === 'es' ? 'es-AR' : 'en', { year: 'numeric', month: 'short', timeZone: 'UTC' });
  const date = (value: string) => <time dateTime={value}>{value.length === 4 ? value : format.format(new Date(`${value}-01T00:00:00Z`))}</time>;
  const { github, linkedin, email } = profile.links;
  const cv = profile.cv?.[locale];

  return (
    <main id="main" tabIndex={-1} className="shell page">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] lg:gap-14 xl:gap-20">
        <div className="self-start border-b border-line pb-8 lg:sticky lg:top-10 lg:border-b-0 lg:pb-0">
          <h1 className="hero-title">{profile.name}</h1>
          <p className="mt-2 text-xl font-medium">{profile.role[locale]}</p>
          <p className="mt-3 font-medium text-accent">{profile.focus[locale]}</p>
          <p className="mt-4 max-w-readable text-muted">{profile.summary[locale]}</p>
          <p className="meta mt-4">{profile.location[locale]}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {github && <a className="button" href={github}>GitHub</a>}
            {linkedin && <a className="button" href={linkedin}>LinkedIn</a>}
            {email && <a className="button" href={`mailto:${email}`}>{t.email}</a>}
            {cv && existsSync(join(process.cwd(), 'public', cv.slice(1))) && <a className="button" href={cv} download>{t.cv}</a>}
          </div>
        </div>
        <div className="min-w-0 space-y-10 sm:space-y-12">
          <section aria-labelledby="experience">
            <h2 className="section-title" id="experience">{t.experience}</h2>
            <ol className="divide-y divide-line">
              {experience.map((job) => (
                <li key={`${job.company}-${job.start}`} className="grid gap-2 py-5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-5">
                  <p className="meta sm:pt-1">{date(job.start)} – {job.end ? date(job.end) : t.current}</p>
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold">{job.role[locale]}</h3>
                    <p className="text-sm font-medium text-accent">{job.company}</p>
                    <p className="max-w-readable text-muted">{job.summary[locale]}</p>
                    <Tags items={job.technologies.map(technologyLabel)} />
                  </div>
                </li>
              ))}
            </ol>
          </section>
          <section aria-labelledby="featured">
            <h2 className="section-title" id="featured">{t.featured}</h2>
            {featured.length > 0 && <ul role="list" className="mt-4 grid gap-3">
              {featured.map((project) => <li key={project.id}><ProjectCard project={projectCardData(project, locale)} locale={locale} t={t} /></li>)}
            </ul>}
            <Link className="button mt-4" href={projectPath(locale)}>{t.viewAll}</Link>
          </section>
          <section aria-labelledby="skills">
            <h2 className="section-title" id="skills">{t.skills}</h2>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              {skills.map(({ title, items }) => <div key={title.es}><h3 className="mb-2 font-medium">{title[locale]}</h3><Tags items={Object.values(items)} /></div>)}
            </div>
          </section>
          <section aria-labelledby="education">
            <h2 className="section-title" id="education">{t.education}</h2>
            <ul className="divide-y divide-line">
              {education.studies.map((study) => <li key={study.institution} className="py-4"><h3 className="font-semibold">{study.title[locale]}</h3><p className="text-muted">{study.institution} · {date(study.date)}</p></li>)}
            </ul>
            <h3 className="mb-2 mt-4 font-semibold">{t.languages}</h3>
            <Tags items={education.languages.map((language) => language[locale])} />
          </section>
        </div>
      </div>
    </main>
  );
}
