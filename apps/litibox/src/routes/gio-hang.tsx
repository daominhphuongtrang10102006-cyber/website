import { createFileRoute, Link, useNavigate, useRouteContext } from '@tanstack/react-router';
import { useMutation } from '@tanstack/react-query';
import { Gift, Minus, Plus, ShoppingBag, Trash2, Truck } from 'lucide-react';
import { toast } from 'sonner';
import { loginWithRedirect } from 'zitejs/auth';
import { Button } from '@project/components/ui/button';
import { Textarea } from '@project/components/ui/textarea';
import { Progress } from '@project/components/ui/progress';
import { SetVisual } from '../components/Product';
import { useCart } from '../lib/cart';
import { BRUSH_ID, FREESHIP_THRESHOLD, getProduct, includesBrush, priceCart, vnd } from '../lib/products';
import { createOrder } from '../lib/shop.functions';

export const Route = createFileRoute('/gio-hang')({
  head: () => ({ meta: [{ title: 'Giỏ hàng · Litibox' }] }),
  component: CartPage,
});

function Upsell() {
  const { items, add, giftMessage, setGiftMessage } = useCart();
  const price = priceCart(items);
  const hasGift = items.some(i => getProduct(i.productId)?.type === 'Quà tặng');
  const hasBrush = items.some(i => i.productId === BRUSH_ID);
  const hasIncludedBrush = items.some(i => { const p = getProduct(i.productId); return !!p && includesBrush(p); });
  return (
    <div className="space-y-4">
      <div className={`rounded-2xl p-4 ${price.freeship ? 'bg-secondary text-secondary-foreground' : 'bg-muted'}`}>
        <p className="flex items-center gap-2 text-sm font-semibold"><Truck className="size-4" />
          {price.freeship ? `Tuyệt! Đơn đã đạt Freeship từ ${vnd(FREESHIP_THRESHOLD)}` : `Còn thiếu ${vnd(price.missing)} để được Freeship (${vnd(FREESHIP_THRESHOLD)})`}
        </p>
        <Progress value={Math.min(100, (price.afterDiscount / FREESHIP_THRESHOLD) * 100)} className="mt-3 h-2" />
        {!price.freeship && (
          <div className="mt-3 flex flex-wrap gap-2 items-center text-sm">
            <span>Gợi ý:</span>
            {!hasBrush && !hasIncludedBrush && (
              <Button size="sm" variant="outline" onClick={() => add(BRUSH_ID)}><Plus className="size-3" />Thêm bộ cọ 29.000đ (cho Set Mini)</Button>
            )}
            <Button size="sm" variant="outline" asChild><Link to="/danh-muc" search={{ type: 'Tiêu chuẩn' }}>Gộp thêm set</Link></Button>
          </div>
        )}
      </div>
      {hasBrush && hasIncludedBrush && (
        <p className="rounded-2xl bg-muted p-4 text-sm flex items-start gap-2">
          <Gift className="size-4 text-primary shrink-0 mt-0.5" />
          <span>Set Tiêu chuẩn và Set Quà tặng đã <b>tặng kèm bộ cọ 13 món</b>. Bạn chỉ cần mua thêm cọ nếu muốn có bộ dự phòng nha.</span>
        </p>
      )}
      {hasGift && (
        <div className="rounded-2xl border border-primary/40 p-4 space-y-2">
          <label className="text-sm font-semibold flex items-center gap-2"><Gift className="size-4 text-primary" />Viết thông điệp của bạn</label>
          <Textarea value={giftMessage} maxLength={500} onChange={e => setGiftMessage(e.target.value)} placeholder="Lời chúc sẽ được viết tay lên thiệp trong Set Quà tặng…" />
        </div>
      )}
    </div>
  );
}

function CartPage() {
  const { items, setQty, remove, giftMessage, clear } = useCart();
  const { user } = useRouteContext({ from: '__root__' });
  const navigate = useNavigate();
  const price = priceCart(items);
  const checkout = useMutation({
    mutationFn: () => createOrder({ data: { items, giftMessage } }),
    onSuccess: r => { clear(); navigate({ to: '/don-hang/$id', params: { id: r.id } }); },
    onError: e => toast.error(e.message),
  });
  if (!items.length) return (
    <div className="container mx-auto px-4 py-24 text-center space-y-4">
      <ShoppingBag className="mx-auto size-14 text-primary" />
      <p className="font-display text-2xl font-bold">Giỏ hàng đang trống</p>
      <Button asChild className="rounded-full"><Link to="/danh-muc">Mua sắm ngay</Link></Button>
    </div>
  );
  return (
    <div className="container mx-auto px-4 py-10 grid lg:grid-cols-[1fr,380px] gap-8">
      <div className="space-y-4">
        <h1 className="font-display text-3xl font-bold">Giỏ hàng ({items.length})</h1>
        <div className="rounded-3xl border border-border bg-card divide-y divide-border">
          {items.map(i => {
            const p = getProduct(i.productId);
            if (!p) return null;
            return (
              <div key={i.productId} className="p-4 flex gap-4 items-center">
                <Link to="/san-pham/$slug" params={{ slug: p.slug }} className="w-20 shrink-0"><SetVisual product={p} /></Link>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold truncate">{p.name}</p>
                  <p className="text-sm"><span className="text-primary font-semibold">{vnd(p.price - p.voucher)}</span> {p.voucher > 0 && <span className="line-through text-muted-foreground text-xs">{vnd(p.price)}</span>}</p>
                  {includesBrush(p) && <p className="text-xs text-primary flex items-center gap-1 mt-0.5"><Gift className="size-3" />Tặng kèm bộ cọ 13 món</p>}
                  <div className="flex items-center gap-2 mt-2">
                    <div className="flex items-center border border-border rounded-full">
                      <button className="p-1.5" onClick={() => setQty(p.id, i.qty - 1)} aria-label="Giảm"><Minus className="size-3" /></button>
                      <span className="w-7 text-center text-sm">{i.qty}</span>
                      <button className="p-1.5" onClick={() => setQty(p.id, i.qty + 1)} aria-label="Tăng"><Plus className="size-3" /></button>
                    </div>
                    <button onClick={() => remove(p.id)} className="text-muted-foreground hover:text-destructive p-1" aria-label="Xoá"><Trash2 className="size-4" /></button>
                  </div>
                </div>
                <p className="font-semibold hidden sm:block">{vnd((p.price - p.voucher) * i.qty)}</p>
              </div>
            );
          })}
        </div>
        <Upsell />
      </div>
      <aside className="rounded-3xl border border-border bg-card p-6 h-fit space-y-3 lg:sticky lg:top-40">
        <p className="font-semibold text-lg">Tóm tắt đơn</p>
        <Row l="Tổng tiền (giá niêm yết)" v={vnd(price.subtotal)} />
        <Row l="Voucher gói" v={'-' + vnd(price.discount)} />
        <Row l="Phí vận chuyển" v={price.freeship ? 'Miễn phí' : vnd(price.shippingFee)} />
        <div className="border-t border-border pt-3"><Row l="Thanh toán" v={vnd(price.total)} bold /></div>
        <Button size="lg" className="w-full rounded-full" disabled={checkout.isPending} onClick={() => (user ? checkout.mutate() : loginWithRedirect())}>
          {checkout.isPending ? 'Đang tạo đơn…' : user ? 'Đặt hàng' : 'Đăng nhập để đặt hàng'}
        </Button>
      </aside>
    </div>
  );
}

function Row({ l, v, bold }: { l: string; v: string; bold?: boolean }) {
  return <div className={`flex justify-between text-sm ${bold ? 'font-bold text-base text-primary' : ''}`}><span className={bold ? '' : 'text-muted-foreground'}>{l}</span><span>{v}</span></div>;
}
