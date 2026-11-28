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

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2 shrink-0">
      <GiftIcon />
      {!compact && <span className="font-display text-2xl font-bold tracking-tight text-primary">Litibox</span>}
    </Link>
  );
}
