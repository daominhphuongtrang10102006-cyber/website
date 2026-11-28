import { createFileRoute, Link, notFound } from '@tanstack/react-router';
import { Mail, Palette, Phone, ShieldCheck, Truck } from 'lucide-react';
import { cn } from '@project/components/lib/utils';
import { CONTACT, getPolicy, POLICIES, type Block } from '../lib/policies';

export const Route = createFileRoute('/chinh-sach/$slug')({
  loader: ({ params }) => {
    const policy = getPolicy(params.slug);
    if (!policy) throw notFound();
    return policy;
  },
  head: ({ loaderData }) => ({ meta: [{ title: `${loaderData?.title ?? 'Chính sách'} · Litibox` }] }),
  component: PolicyPage,
  notFoundComponent: () => (
    <div className="container mx-auto px-4 py-20 text-center">
      <p className="text-muted-foreground">Không tìm thấy trang này.</p>
      <Link to="/" className="text-primary underline">Về trang chủ</Link>
    </div>
  ),
});

function BlockView({ block }: { block: Block }) {
  if (block.type === 'p') return <p className="leading-relaxed text-foreground/90">{block.text}</p>;
  if (block.type === 'features') {
    const icons = { palette: Palette, truck: Truck, shield: ShieldCheck };
    return (
      <section className="rounded-3xl bg-gradient-to-br from-primary/10 via-secondary/40 to-background border border-primary/15 p-5 sm:p-7">
        <h2 className="font-display text-xl sm:text-2xl font-bold text-center mb-5">{block.heading}</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {block.items.map(it => {
            const Icon = icons[it.icon];
            return (
              <div key={it.title} className="rounded-2xl bg-background/90 border border-border p-5 text-center shadow-sm">
                <span className="mx-auto mb-3 size-12 rounded-full bg-primary/10 text-primary grid place-items-center"><Icon className="size-6" /></span>
                <p className="font-semibold">{it.title}</p>
                <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{it.text}</p>
              </div>
            );
          })}
        </div>
      </section>
    );
  }
  if (block.type === 'steps') {
    return (
      <ol className="space-y-4">
        {block.items.map((s, i) => (
          <li key={s.title} className="flex gap-4">
            <span className="shrink-0 size-8 rounded-full bg-primary text-primary-foreground grid place-items-center text-sm font-bold">{i + 1}</span>
            <div><p className="font-semibold">{s.title}</p><p className="text-foreground/80 leading-relaxed">{s.text}</p></div>
          </li>
        ))}
      </ol>
    );
  }
  return (
    <ul className="space-y-3">
      {block.items.map((it, i) => (
        <li key={i} className="rounded-2xl border border-border bg-card p-4">
          {it.title && <p className="font-semibold text-primary mb-1">{it.title}</p>}
          <p className="text-foreground/85 leading-relaxed">{it.text}</p>
        </li>
      ))}
    </ul>
  );
}

function PolicyPage() {
  const policy = Route.useLoaderData();
  return (
    <div className="container mx-auto px-4 py-10 lg:py-14 grid gap-10 lg:grid-cols-[240px,1fr] max-w-5xl">
      <aside className="lg:sticky lg:top-40 self-start">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-3">Thông tin & Chính sách</p>
        <nav className="flex lg:flex-col gap-1 overflow-x-auto -mx-4 px-4 lg:mx-0 lg:px-0 pb-2">
          {POLICIES.map(p => (
            <Link key={p.slug} to="/chinh-sach/$slug" params={{ slug: p.slug }}
              className={cn('whitespace-nowrap rounded-full lg:rounded-xl px-3 py-2 text-sm hover:bg-muted',
                p.slug === policy.slug ? 'bg-primary/10 text-primary font-semibold' : 'text-muted-foreground')}>
              {p.label}
            </Link>
          ))}
        </nav>
      </aside>
      <article className="space-y-6 min-w-0">
        <header>
          <h1 className="font-display text-3xl sm:text-4xl font-bold">{policy.title}</h1>
          {policy.intro && <p className="mt-3 text-lg text-muted-foreground">{policy.intro}</p>}
        </header>
        {policy.blocks.map((b, i) => <BlockView key={i} block={b} />)}
        <div className="rounded-2xl bg-secondary/50 p-5 flex flex-col sm:flex-row sm:items-center gap-3 text-sm">
          <p className="font-semibold flex-1">Cần hỗ trợ thêm? ({CONTACT.hours})</p>
          <a href={`tel:${CONTACT.phone}`} className="flex items-center gap-2 text-primary font-medium"><Phone className="size-4" />{CONTACT.phone}</a>
          <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2 text-primary font-medium"><Mail className="size-4" />{CONTACT.email}</a>
        </div>
      </article>
    </div>
  );
}
