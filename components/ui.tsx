import Link from 'next/link';
import type { Locale } from '@/lib/schemas';

export function LanguageSwitcher({ locale, suffix = '', label }: { locale: Locale; suffix?: string; label: string }) {
  const other = locale === 'es' ? 'en' : 'es';
  return (
    <nav aria-label={label} className="mb-8 flex justify-end gap-1">
      <span className="language current" aria-current="true">{locale.toUpperCase()}</span>
      <Link className="language" href={`/${other}${suffix}`} hrefLang={other} lang={other}>
        {other === 'es' ? 'Español' : 'English'}
      </Link>
    </nav>
  );
}

export function Tags({ items }: { items: string[] }) {
  if (!items.length) return null;
  return <ul className="flex flex-wrap gap-2" role="list">{items.map((item) => <li className="tag" key={item}>{item}</li>)}</ul>;
}
