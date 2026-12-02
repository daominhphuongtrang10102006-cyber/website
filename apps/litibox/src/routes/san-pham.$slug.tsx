import { useState } from 'react';
import { createFileRoute, notFound, useNavigate, useRouteContext } from '@tanstack/react-router';
import { useMutation } from '@tanstack/react-query';
import { Check, Gift, Minus, Plus, ShoppingBag, Zap } from 'lucide-react';
import { toast } from 'sonner';
import { loginWithRedirect } from 'zitejs/auth';
import { Button } from '@project/components/ui/button';
import { PhotoFrame, PriceTag, ProductGrid, SetVisual } from '../components/Product';
import { PRODUCT_GALLERY } from '../lib/siteImages';
import { useCart } from '../lib/cart';
import { PRODUCTS, getBySlug, includesBrush } from '../lib/products';
import { createOrder } from '../lib/shop.functions';

export const Route = createFileRoute('/san-pham/$slug')({
  loader: ({ params }) => { const p = getBySlug(params.slug); if (!p) throw notFound(); return p; },
  head: ({ loaderData }) => ({ meta: [{ title: `${loaderData?.name ?? 'Sản phẩm'} · Litibox` }] }),
  component: ProductPage,
  notFoundComponent: () => <p className="text-center py-20">Không tìm thấy sản phẩm.</p>,
});

function ProductPage() {
  const product = Route.useLoaderData();
  const [img, setImg] = useState(0);
  const gallery = PRODUCT_GALLERY[product.slug] ?? [];
  const [qty, setQty] = useState(1);
  const { add } = useCart();
  const { user } = useRouteContext({ from: '__root__' });
  const navigate = useNavigate();
  const buy = useMutation({
    mutationFn: () => createOrder({ data: { items: [{ productId: product.id, qty }] } }),
    onSuccess: r => navigate({ to: '/don-hang/$id', params: { id: r.id } }),
    onError: e => toast.error(e.message),
  });
  const related = PRODUCTS.filter(p => p.id !== product.id && (p.season === product.season || p.type === product.type)).slice(0, 4);
  return (
    <div className="container mx-auto px-4 py-10">
      <div className="grid md:grid-cols-2 gap-10">
        {gallery.length > 0 ? (
          <div className="space-y-3">
            <PhotoFrame src={gallery[Math.min(img, gallery.length - 1)]} alt={product.name} className="shadow-md" />
            <div className="grid grid-cols-4 gap-2">
              {gallery.map((src, i) => (
                <button key={src} onClick={() => setImg(i)} aria-label={`Ảnh ${i + 1}`} className={`rounded-2xl ring-2 ${img === i ? 'ring-primary' : 'ring-transparent'}`}><PhotoFrame src={src} alt="" small /></button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <SetVisual product={product} variant={img} className="shadow-md" />
            <div className="grid grid-cols-4 gap-2">
              {[0, 1, 2, 3].map(i => (
                <button key={i} onClick={() => setImg(i)} className={`rounded-xl ring-2 ${img === i ? 'ring-primary' : 'ring-transparent'}`}><SetVisual product={product} variant={i} /></button>
              ))}
            </div>
          </div>
        )}
        <div className="space-y-6">
          <div>
            <div className="flex gap-2 mb-2">
              <span className="text-xs font-semibold rounded-full bg-secondary text-secondary-foreground px-2 py-0.5">{product.type === 'Dụng cụ' ? 'Bán lẻ' : 'Set ' + product.type}</span>
              {product.season && <span className="text-xs font-semibold rounded-full bg-muted text-primary px-2 py-0.5">{product.season}</span>}
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold">{product.name}</h1>
          </div>
          <PriceTag product={product} large />
          <div className="rounded-2xl border border-border divide-y divide-border">
            {product.components.map((c, i) => (
              <div key={c.kind + c.name} className="p-4 flex gap-3 items-start">
                <span className="text-xs font-bold text-primary w-16 shrink-0 pt-0.5">{c.kind}</span>
                <div className="flex-1"><p className="font-medium text-sm">{c.name}</p>{c.shade && <p className="text-xs text-muted-foreground">Màu: {c.shade}</p>}</div>
                {gallery[i + 1] && (
                  <button onClick={() => setImg(i + 1)} aria-label={`Xem ảnh ${c.kind}`} className="size-12 shrink-0 rounded-lg overflow-hidden ring-1 ring-border hover:ring-primary">
                    <img src={gallery[i + 1]} alt={c.name} loading="lazy" className="size-full object-cover" />
                  </button>
                )}
              </div>
            ))}
          </div>
          <ul className="text-sm space-y-1.5">
            <li className="flex gap-2"><Check className="size-4 text-primary" />Tặng thẻ hướng dẫn phối màu theo Personal Color</li>
            {includesBrush(product) && <li className="flex gap-2"><Gift className="size-4 text-primary" />Tặng kèm bộ cọ trang điểm 6 món</li>}
            {product.type === 'Quà tặng' && <li className="flex gap-2"><Gift className="size-4 text-primary" />Thiệp viết tay theo lời chúc của bạn</li>}
          </ul>
          <div className="flex items-center gap-3">
            <span className="text-sm">Số lượng</span>
            <div className="flex items-center border border-border rounded-full">
              <button className="p-2" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Giảm"><Minus className="size-4" /></button>
              <span className="w-8 text-center font-semibold">{qty}</span>
              <button className="p-2" onClick={() => setQty(qty + 1)} aria-label="Tăng"><Plus className="size-4" /></button>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button size="lg" variant="outline" className="flex-1 rounded-full" onClick={() => { add(product.id, qty); toast.success('Đã bỏ vào giỏ hàng'); }}><ShoppingBag className="size-4" />Bỏ vào giỏ hàng</Button>
            <Button size="lg" className="flex-1 rounded-full" disabled={buy.isPending} onClick={() => (user ? buy.mutate() : loginWithRedirect())}><Zap className="size-4" />{buy.isPending ? 'Đang tạo đơn…' : 'Mua ngay'}</Button>
          </div>
        </div>
      </div>
      {related.length > 0 && <section className="mt-16"><h2 className="font-display text-2xl font-bold mb-4">Có thể bạn cũng thích</h2><ProductGrid products={related} /></section>}
    </div>
  );
}
