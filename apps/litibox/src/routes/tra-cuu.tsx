import { useState } from 'react';
import { createFileRoute } from '@tanstack/react-router';
import { useMutation } from '@tanstack/react-query';
import { PackageSearch } from 'lucide-react';
import { Button } from '@project/components/ui/button';
import { Input } from '@project/components/ui/input';
import { lookupOrder } from '../lib/shop.functions';
import { getProduct, vnd } from '../lib/products';
import { StatusTimeline } from '../components/StatusTimeline';

export const Route = createFileRoute('/tra-cuu')({
  head: () => ({ meta: [{ title: 'Tra cứu đơn hàng · Litibox' }] }),
  component: Lookup,
});

function Lookup() {
  const [code, setCode] = useState('');
  const [phone, setPhone] = useState('');
  const m = useMutation({ mutationFn: () => lookupOrder({ data: { code, phone } }) });
  return (
    <div className="container mx-auto px-4 py-12 max-w-2xl">
      <PackageSearch className="size-12 text-primary mb-3" />
      <h1 className="font-display text-3xl font-bold">Tra cứu đơn hàng</h1>
      <p className="text-muted-foreground mb-6">Nhập mã đơn (vd: LB1A2B3C45) và số điện thoại nhận hàng.</p>
      <form className="grid sm:grid-cols-[1fr,1fr,auto] gap-3" onSubmit={e => { e.preventDefault(); if (code.length >= 3 && phone.length >= 6) m.mutate(); }}>
        <Input value={code} onChange={e => setCode(e.target.value)} placeholder="Mã đơn hàng" />
        <Input value={phone} onChange={e => setPhone(e.target.value)} placeholder="Số điện thoại" />
        <Button disabled={m.isPending}>{m.isPending ? 'Đang tìm…' : 'Tra cứu'}</Button>
      </form>
      {m.isSuccess && !m.data && <div className="mt-6 rounded-2xl border border-destructive/30 bg-destructive/5 p-5"><p className="font-semibold text-destructive">Chưa tìm thấy đơn hàng!</p><p className="text-sm text-muted-foreground mt-1">Không tìm thấy đơn hàng phù hợp với thông tin bạn cung cấp. Vui lòng kiểm tra lại mã đơn hàng hoặc số điện thoại nhé!</p></div>}
      {m.isError && <p className="mt-6 text-destructive">{m.error.message}</p>}
      {m.data && (
        <div className="mt-8 rounded-3xl border border-border bg-card p-6 space-y-4">
          <div className="flex justify-between"><p className="font-semibold">Đơn {m.data.orderCode}</p><p className="text-primary font-semibold">{m.data.status}</p></div>
          <StatusTimeline status={m.data.status} />
          <ul className="text-sm divide-y divide-border">{m.data.items.map(i => { const p = getProduct(i.productId); return <li key={i.productId} className="flex justify-between py-1.5"><span>{p?.name} × {i.qty}</span>{p && <span>{vnd(p.price * i.qty)}</span>}</li>; })}</ul>
          <div className="grid sm:grid-cols-2 gap-2 text-sm"><p>Thanh toán: <b>{m.data.paid ? 'Đã thanh toán' : 'Chưa thanh toán'}</b> <span className="text-muted-foreground">({m.data.paymentMethod})</span></p><p>Tình trạng đơn: <b>{m.data.status}</b></p></div>
          <p className="text-sm text-muted-foreground">{m.data.shippingCarrier} · Dự kiến giao: {m.data.estimatedDelivery}</p>
          <p className="font-bold">Tổng thanh toán: {vnd(m.data.total)}</p>
        </div>
      )}
    </div>
  );
}
