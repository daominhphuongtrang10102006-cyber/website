import { Link } from '@tanstack/react-router';

export function GiftIcon({ className = 'size-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <rect x="6" y="20" width="36" height="22" rx="4" className="fill-secondary stroke-secondary-foreground/40" strokeWidth="1.5" />
      <rect x="4" y="14" width="40" height="9" rx="3" className="fill-accent stroke-secondary-foreground/40" strokeWidth="1.5" />
      <rect x="21" y="14" width="6" height="28" className="fill-primary" />
      <path d="M24 14c-4-8-13-8-12-2 1 4 8 3 12 2Zm0 0c4-8 13-8 12-2-1 4-8 3-12 2Z" className="fill-primary" />
    </svg>
  );
}

export const LOGO_URL = 'https://images.fillout.com/orgid-940056/flowpublicid-exvfjmeueh/widgetid-default/cJ1FKurLZJfcH15aAym4C7/pasted-image-1795882134328-xk4dpnvv.jpg';

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="flex items-center shrink-0" aria-label="Litibox">
      <img src="/logo.png" alt="Litibox" className={`${compact ? 'h-16' : 'h-11'} w-auto object-contain`} />
      {!compact && (
        <span className="ml-2 flex flex-col leading-tight">
          <span className="font-display text-xl font-bold text-primary">Litibox</span>
          <span className="text-[11px] font-medium text-secondary-foreground">Your Color, Your Set</span>
        </span>
      )}
    </Link>
  );
}
