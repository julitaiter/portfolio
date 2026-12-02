import type { ReactNode } from 'react';
import { siteUrl } from '@/lib/seo';

export function DestinationLink({ href, children, newTabLabel, className, download }: {
  href: string;
  children: ReactNode;
  newTabLabel: string;
  className?: string;
  download?: boolean;
}) {
  const destination = new URL(href, siteUrl);
  const opensNewTab = (destination.protocol === 'https:' || destination.protocol === 'http:')
    && destination.origin !== siteUrl.origin;

  return (
    <a
      className={className}
      href={href}
      download={download}
      target={opensNewTab ? '_blank' : undefined}
      rel={opensNewTab ? 'noopener noreferrer' : undefined}
    >
      {children}
      {opensNewTab && <span className="sr-only">{` (${newTabLabel})`}</span>}
    </a>
  );
}
