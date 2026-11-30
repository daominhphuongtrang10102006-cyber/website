import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import {
  AlertCircle, Banknote, Box, Building2, ChevronRight, Copyright, Database, Eye, FileText, Gift, Handshake, Info,
  Landmark, Lightbulb, Lock, Mail, Megaphone, PackageMinus, PackageX, Palette, Phone, RefreshCw, School, ShieldCheck,
  ShoppingCart, Sparkles, Tag, Target, TriangleAlert, Truck, UserRound, Wallet, type LucideIcon,
} from 'lucide-react';
import { cn } from '@project/components/lib/utils';
import { CONTACT, getPolicy, POLICIES, type Block, type IconName } from '../lib/policies';

const ICONS: Record<IconName, LucideIcon> = {
  info: Info, cart: ShoppingCart, wallet: Wallet, refresh: RefreshCw, lock: Lock, file: FileText, handshake: Handshake,
  sparkles: Sparkles, box: Box, gift: Gift, palette: Palette, truck: Truck, shield: ShieldCheck,
  banknote: Banknote, bank: Landmark, alert: AlertCircle, packageX: PackageX, packageMinus: PackageMinus, user: UserRound,
  tag: Tag, copyright: Copyright, database: Database, target: Target, eye: Eye, megaphone: Megaphone, building: Building2,
  school: School, phone: Phone, mail: Mail,
};

export const Route = createFileRoute('/chinh-sach/$slug')({
  loader: ({ params }) => {
    const policy = getPolicy(params.slug);
    if (!policy) throw notFound();
    return policy;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.title ?? 'Chính sách'} · Litibox` },
      { name: 'description', content: loaderData?.summary ?? '' },
    ],
  }),
  component: PolicyPage,
  notFoundComponent: () => (
    <div className="container mx-auto px-4 py-20 text-center">
      <p className="text-muted-foreground">Không tìm thấy trang này.</p>
      <Link to="/" className="text-primary underline">Về trang chủ</Link>
    </div>
  ),
});

function IconBadge({ name, size = 'md' }: { name: IconName; size?: 'sm' | 'md' | 'lg' }) {
  const Icon = ICONS[name];
  const box = { sm: 'size-9', md: 'size-11', lg: 'size-14' }[size];
  const ico = { sm: 'size-4', md: 'size-5', lg: 'size-7' }[size];
  return <span className={cn('shrink-0 rounded-2xl bg-primary/10 text-primary grid place-items-center', box)}><Icon className={ico} /></span>;
}

const COLS = { 2: 'sm:grid-cols-2', 3: 'sm:grid-cols-3', 4: 'grid-cols-2 lg:grid-cols-4' } as const;

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case 'p':
      return <p className="text-[15px] leading-relaxed text-foreground/85">{block.text}</p>;

    case 'heading':
      return <h2 className="font-display text-xl sm:text-2xl font-bold pt-2">{block.text}</h2>;

    case 'cards': {
      const compact = block.items.every(it => !it.text && !it.bullets);
      return (
        <div className={cn('grid gap-3', COLS[block.cols ?? 2])}>
          {block.items.map(it => (
            <div key={it.title} className={cn('rounded-2xl border border-border bg-card p-4 sm:p-5', compact && 'flex flex-col items-center text-center gap-2')}>
              <div className={cn('flex gap-3', compact ? 'flex-col items-center' : 'items-start')}>
                {it.icon && <IconBadge name={it.icon} size="sm" />}
                <div className="min-w-0">
                  <p className={cn('font-semibold leading-snug', compact ? 'text-sm' : 'pt-1.5')}>{it.title}</p>
                  {it.text && <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{it.text}</p>}
                  {it.bullets && (
                    <ul className="mt-2 space-y-1.5 text-sm text-muted-foreground">
                      {it.bullets.map(b => <li key={b} className="flex gap-2"><span className="mt-2 size-1.5 rounded-full bg-primary shrink-0" />{b}</li>)}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      );
    }

    case 'steps':
      return (
        <ol className="relative space-y-5">
          {block.items.map((s, i) => (
            <li key={s.title} className="relative flex gap-4">
              {i < block.items.length - 1 && <span className="absolute left-[17px] top-10 bottom-[-20px] w-px bg-primary/25" aria-hidden />}
              <span className="relative shrink-0 size-9 rounded-full bg-primary text-primary-foreground grid place-items-center text-sm font-bold shadow-sm">{i + 1}</span>
              <div className="pt-1.5">
                <p className="font-semibold">{s.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      );

    case 'flow':
      return (
        <div className="rounded-2xl bg-muted/60 p-4 sm:p-5">
          {block.label && <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-3">{block.label}</p>}
          <div className="flex flex-wrap items-center gap-2">
            {block.items.map((s, i) => (
              <span key={s} className="flex items-center gap-2">
                <span className={cn('rounded-full px-3.5 py-1.5 text-sm font-medium border', i === block.items.length - 1 ? 'bg-primary text-primary-foreground border-primary' : 'bg-background border-border')}>{s}</span>
                {i < block.items.length - 1 && <ChevronRight className="size-4 text-muted-foreground" />}
              </span>
            ))}
          </div>
        </div>
      );

    case 'table':
      return (
        <div className="overflow-hidden rounded-2xl border border-border">
          <table className="w-full text-sm">
            <thead className="bg-muted/70">
              <tr>{block.head.map(h => <th key={h} className="px-4 py-3 text-left font-semibold">{h}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-border bg-card">
              {block.rows.map(([a, b]) => (
                <tr key={a}><td className="px-4 py-3">{a}</td><td className="px-4 py-3 font-semibold text-primary">{b}</td></tr>
              ))}
            </tbody>
          </table>
          {block.foot && <p className="flex items-center gap-2 border-t border-border bg-secondary/50 px-4 py-3 text-sm font-medium"><Truck className="size-4 text-primary shrink-0" />{block.foot}</p>}
        </div>
      );

    case 'note': {
      const warn = block.tone === 'warn';
      const Icon = warn ? TriangleAlert : Lightbulb;
      return (
        <div className={cn('rounded-2xl border p-4 sm:p-5', warn ? 'border-amber-300/70 bg-amber-50 dark:bg-amber-950/30' : 'border-primary/25 bg-primary/5')}>
          <p className={cn('flex items-center gap-2 font-semibold', warn ? 'text-amber-700 dark:text-amber-400' : 'text-primary')}><Icon className="size-4" />{block.title}</p>
          <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-foreground/85">
            {block.bullets.map(b => <li key={b} className="flex gap-2"><span className={cn('mt-2 size-1.5 rounded-full shrink-0', warn ? 'bg-amber-500' : 'bg-primary')} />{b}</li>)}
          </ul>
        </div>
      );
    }

    case 'features':
      return (
        <section className="rounded-3xl bg-gradient-to-br from-primary/10 via-secondary/40 to-background border border-primary/15 p-5 sm:p-7">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-center mb-5">{block.heading}</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {block.items.map(it => (
              <div key={it.title} className="rounded-2xl bg-background/90 border border-border p-5 text-center shadow-sm">
                <div className="flex justify-center mb-3"><IconBadge name={it.icon} /></div>
                <p className="font-semibold">{it.title}</p>
                <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{it.text}</p>
              </div>
            ))}
          </div>
        </section>
      );

    case 'image':
      return (
        <div className={cn('grid gap-5 items-center', block.side && 'sm:grid-cols-[1fr,1.2fr]')}>
          <figure>
            <img src={block.src} alt={block.alt} loading="lazy" className="w-full aspect-square object-cover rounded-3xl shadow-md" />
            {block.caption && <figcaption className="mt-2 text-xs text-muted-foreground text-center">{block.caption}</figcaption>}
          </figure>
          {block.side && (
            <div className="space-y-3">
              {block.side.split('\n\n').map(t => <p key={t} className="text-[15px] leading-relaxed text-foreground/85">{t}</p>)}
            </div>
          )}
        </div>
      );

    case 'contact':
      return (
        <div className="rounded-3xl bg-primary text-primary-foreground p-5 sm:p-7 space-y-4">
          <div>
            <p className="font-display text-xl font-bold">{block.title}</p>
            <p className="text-sm opacity-90 mt-1">{block.text}</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-2">
            <a href={`mailto:${CONTACT.email}?subject=${encodeURIComponent('[Hợp tác Litibox] ')}`} className="flex items-center justify-center gap-2 rounded-full bg-background text-foreground px-4 py-2.5 text-sm font-semibold hover:opacity-90"><Mail className="size-4" />{CONTACT.email}</a>
            <a href={`tel:${CONTACT.phone}`} className="flex items-center justify-center gap-2 rounded-full border border-white/40 px-4 py-2.5 text-sm font-semibold hover:bg-white/10"><Phone className="size-4" />{CONTACT.phone}</a>
          </div>
          <p className="text-xs opacity-80">Thời gian phản hồi: {CONTACT.hours}</p>
        </div>
      );
  }
}

function PolicyPage() {
  const policy = Route.useLoaderData();
  const hasContactBlock = policy.blocks.some(b => b.type === 'contact');
  return (
    <div className="container mx-auto px-4 py-8 lg:py-14 grid gap-8 lg:gap-12 lg:grid-cols-[260px,1fr] max-w-6xl">
      <aside className="lg:sticky lg:top-40 self-start min-w-0">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-3">Thông tin & Chính sách</p>
        <nav className="flex lg:flex-col gap-1.5 overflow-x-auto -mx-4 px-4 lg:mx-0 lg:px-0 pb-2 lg:pb-0">
          {POLICIES.map(p => {
            const Icon = ICONS[p.icon];
            const active = p.slug === policy.slug;
            return (
              <Link key={p.slug} to="/chinh-sach/$slug" params={{ slug: p.slug }}
                className={cn('flex items-center gap-2.5 whitespace-nowrap rounded-full lg:rounded-xl px-3 py-2 text-sm transition border',
                  active ? 'bg-primary/10 text-primary font-semibold border-primary/20' : 'text-muted-foreground border-transparent hover:bg-muted hover:text-foreground')}>
                <Icon className="size-4 shrink-0" />{p.label}
              </Link>
            );
          })}
        </nav>
      </aside>

      <article className="space-y-6 min-w-0">
        {policy.cover && (
          // Logo sits in the middle of the banner: crop the sides on phones so it stays large.
          <div className="overflow-hidden rounded-3xl shadow-md ring-1 ring-border">
            <img src={policy.cover} alt="Litibox" className="w-full aspect-[16/9] sm:aspect-[8/3] object-cover object-center" />
          </div>
        )}
        <header className="flex items-start gap-4 pb-2">
          <IconBadge name={policy.icon} size="lg" />
          <div className="min-w-0">
            <h1 className="font-display text-3xl sm:text-4xl font-bold leading-tight">{policy.title}</h1>
            {policy.intro && <p className="mt-2 text-base sm:text-lg text-muted-foreground">{policy.intro}</p>}
          </div>
        </header>

        {policy.blocks.map((b, i) => <BlockView key={i} block={b} />)}

        {!hasContactBlock && (
          <div className="rounded-2xl bg-secondary/50 p-5 flex flex-col sm:flex-row sm:items-center gap-3 text-sm mt-4">
            <div className="flex-1">
              <p className="font-semibold">Cần hỗ trợ thêm?</p>
              <p className="text-muted-foreground">CSKH Litibox · {CONTACT.hours}</p>
            </div>
            <a href={`tel:${CONTACT.phone}`} className="flex items-center gap-2 text-primary font-medium"><Phone className="size-4" />{CONTACT.phone}</a>
            <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2 text-primary font-medium"><Mail className="size-4" />{CONTACT.email}</a>
          </div>
        )}
      </article>
    </div>
  );
}
