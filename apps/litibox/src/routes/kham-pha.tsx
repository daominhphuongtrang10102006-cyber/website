import { createFileRoute, Link } from '@tanstack/react-router';
import { z } from 'zod';
import { ProductGrid, SectionTitle } from '../components/Product';
import { PRODUCTS, SEASONS, SEASON_INFO } from '../lib/products';

export const Route = createFileRoute('/kham-pha')({
  validateSearch: z.object({ season: z.enum(['Spring Warm', 'Autumn Warm', 'Summer Cool', 'Winter Cool']).optional() }),
  head: () => ({ meta: [{ title: 'Khám phá theo Personal Color · Litibox' }] }),
  component: Explore,
});

function Explore() {
  const { season = 'Spring Warm' } = Route.useSearch();
  const info = SEASON_INFO[season];
  return (
    <div className="container mx-auto px-4 py-10">
      <SectionTitle title="Khám phá theo Personal Color" sub="Chọn mùa của bạn để xem các set phối sẵn" />
      <div className="flex gap-2 overflow-x-auto no-scrollbar mb-8">
        {SEASONS.map(s => (
          <Link key={s} to="/kham-pha" search={{ season: s }} className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold border ${s === season ? 'bg-primary text-primary-foreground border-primary' : 'border-border hover:bg-muted'}`}>{s}</Link>
        ))}
      </div>
      <div className="rounded-3xl bg-gradient-to-r from-muted to-secondary p-6 mb-8 grid md:grid-cols-[auto,1fr] gap-6 items-center">
        <div className="flex gap-2">{info.swatches.map(c => <span key={c} className="size-10 rounded-full ring-4 ring-white shadow" style={{ background: c }} />)}</div>
        <div className="text-sm space-y-1"><p className="font-display text-2xl font-bold">{season} · {info.vi}</p><p><b>Nên dùng:</b> {info.best}</p><p><b>Tránh:</b> {info.avoid}</p></div>
      </div>
      <ProductGrid products={PRODUCTS.filter(p => p.season === season)} />
    </div>
  );
}
