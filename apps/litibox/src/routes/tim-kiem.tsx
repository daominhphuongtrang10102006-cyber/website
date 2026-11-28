import { useEffect } from 'react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { z } from 'zod';
import { Sparkles } from 'lucide-react';
import { ProductGrid } from '../components/Product';
import { describeIntent, searchProducts } from '../lib/search';
import { finalPrice, vnd } from '../lib/products';
import { logConsultation } from '../lib/shop.functions';

export const Route = createFileRoute('/tim-kiem')({
  validateSearch: z.object({ q: z.string().catch('') }),
  head: () => ({ meta: [{ title: 'Tìm kiếm · Litibox' }] }),
  component: SearchPage,
});

const EXAMPLES = ['set makeup phù hợp daily, dưới 400k cho Spring Warm, má hồng dạng kem, son bóng', 'quà tặng Winter Cool', 'Mini Summer Cool dùng thử', 'cọ'];

function SearchPage() {
  const { q } = Route.useSearch();
  const { intent, results } = searchProducts(q);
  const tags = describeIntent(intent);
  useEffect(() => {
    if (!q) return;
    const summary = results.length ? `Gợi ý: ${results.slice(0, 3).map(p => `${p.name} (${vnd(finalPrice(p))})`).join('; ')}` : 'Không có kết quả phù hợp';
    logConsultation({ data: { query: q, summary } }).catch(() => {});
  }, [q]);
  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="font-display text-3xl font-bold mb-2">Kết quả cho “{q}”</h1>
      {tags.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 mb-6 text-sm">
          <Sparkles className="size-4 text-primary" /><span className="text-muted-foreground">Litibox hiểu bạn cần:</span>
          {tags.map(t => <span key={t} className="rounded-full bg-secondary text-secondary-foreground px-3 py-1 font-medium">{t}</span>)}
        </div>
      )}
      {results.length ? (
        <>
          <p className="text-sm text-muted-foreground mb-4">Khớp nhất: <b className="text-foreground">{results[0].name}</b></p>
          <ProductGrid products={results} />
        </>
      ) : (
        <div className="text-center py-16 space-y-4">
          <p className="text-muted-foreground">Chưa tìm thấy set phù hợp. Thử một trong các gợi ý:</p>
          <div className="flex flex-wrap justify-center gap-2">{EXAMPLES.map(e => <Link key={e} to="/tim-kiem" search={{ q: e }} className="rounded-full border border-border px-3 py-1 text-sm hover:bg-muted">{e}</Link>)}</div>
        </div>
      )}
    </div>
  );
}
