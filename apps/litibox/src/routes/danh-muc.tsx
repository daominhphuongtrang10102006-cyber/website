import { createFileRoute, Link } from '@tanstack/react-router';
import { z } from 'zod';
import { ProductGrid, SectionTitle } from '../components/Product';
import { PRODUCTS, SEASONS, type Season, type SetType } from '../lib/products';

const TYPES = ['Mini', 'Tiêu chuẩn', 'Quà tặng', 'Dụng cụ'] as const;

export const Route = createFileRoute('/danh-muc')({
  validateSearch: z.object({
    type: z.enum(TYPES).optional(),
    season: z.enum(['Spring Warm', 'Autumn Warm', 'Summer Cool', 'Winter Cool']).optional(),
  }),
  head: () => ({ meta: [{ title: 'Danh mục sản phẩm · Litibox' }] }),
  component: Catalog,
});

function Chip({ active, children, search }: { active: boolean; children: string; search: { type?: SetType; season?: Season } }) {
  return <Link to="/danh-muc" search={search} className={`rounded-full px-4 py-1.5 text-sm font-medium border ${active ? 'bg-primary text-primary-foreground border-primary' : 'border-border hover:bg-muted'}`}>{children}</Link>;
}

function Catalog() {
  const { type, season } = Route.useSearch();
  const list = PRODUCTS.filter(p => (!type || p.type === type) && (!season || p.season === season));
  return (
    <div className="container mx-auto px-4 py-10">
      <SectionTitle title="Danh mục sản phẩm" sub="3 nhóm set · 4 nhóm Personal Color · bộ cọ mua kèm" />
      <div className="space-y-3 mb-8">
        <div className="flex flex-wrap gap-2 items-center"><span className="text-sm font-semibold w-24">Loại set</span>
          <Chip active={!type} search={{ season }}>Tất cả</Chip>
          {TYPES.map(t => <Chip key={t} active={type === t} search={{ type: t, season }}>{t === 'Dụng cụ' ? 'Bộ cọ' : 'Set ' + t}</Chip>)}
        </div>
        <div className="flex flex-wrap gap-2 items-center"><span className="text-sm font-semibold w-24">Personal Color</span>
          <Chip active={!season} search={{ type }}>Tất cả</Chip>
          {SEASONS.map(s => <Chip key={s} active={season === s} search={{ type, season: s }}>{s}</Chip>)}
        </div>
      </div>
      <p className="text-sm text-muted-foreground mb-4">{list.length} sản phẩm</p>
      {list.length ? <ProductGrid products={list} /> : <p className="text-center py-16 text-muted-foreground">Không có sản phẩm phù hợp.</p>}
    </div>
  );
}
