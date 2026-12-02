import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { format, parseISO } from 'date-fns';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@project/components/ui/sheet';
import { Button } from '@project/components/ui/button';
import { Input } from '@project/components/ui/input';
import { Label } from '@project/components/ui/label';
import { Skeleton } from '@project/components/ui/skeleton';
import { DatePicker } from '@project/components/ui/date-picker';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@project/components/ui/select';
import { ORDER_STATUSES, updateOrder } from '../lib/admin.functions';
import { orderQuery } from '../lib/queries';
import { fmtDate, PRODUCT_NAMES, StatusPill, vnd } from '../lib/format';

export function OrderSheet({ id, onClose }: { id: string | null; onClose: () => void }) {
  return (
    <Sheet open={!!id} onOpenChange={o => !o && onClose()}>
      <SheetContent className="w-full sm:max-w-lg overflow-y-auto">
        {id && <Detail id={id} onDone={onClose} />}
      </SheetContent>
    </Sheet>
  );
}

type Status = (typeof ORDER_STATUSES)[number];

function Detail({ id, onDone }: { id: string; onDone: () => void }) {
  const { data: o } = useQuery(orderQuery(id));
  const qc = useQueryClient();
  const [status, setStatus] = useState<Status>('Chờ xác nhận');
  const [carrier, setCarrier] = useState('');
  const [eta, setEta] = useState<Date | undefined>();
  useEffect(() => {
    if (!o) return;
    setStatus(o.status as Status);
    setCarrier(o.shippingCarrier || 'Giao hàng nhanh - GHN');
    setEta(o.estimatedDelivery ? parseISO(o.estimatedDelivery) : undefined);
  }, [o]);
  const save = useMutation({
    mutationFn: () => updateOrder({ data: { id, status, shippingCarrier: carrier, estimatedDelivery: eta ? format(eta, 'yyyy-MM-dd') : null } }),
    onSuccess: async () => { await qc.invalidateQueries({ queryKey: ['orders'] }); toast.success('Đã cập nhật đơn'); onDone(); },
    onError: e => toast.error(e.message),
  });

  if (!o) return <div className="space-y-3 pt-8"><Skeleton className="h-8 w-40" /><Skeleton className="h-40" /></div>;
  return (
    <div className="space-y-5">
      <SheetHeader>
        <SheetTitle className="flex items-center gap-2">{o.orderCode} <StatusPill status={o.status} /></SheetTitle>
        <SheetDescription>Đặt lúc {fmtDate(o.createdAt)}</SheetDescription>
      </SheetHeader>
      <section className="space-y-1 text-sm">
        <h3 className="font-semibold">Người nhận</h3>
        <p>{o.recipientName || '—'} · {o.recipientPhone || '—'}</p>
        <p className="text-muted-foreground">{o.recipientAddress || 'Chưa có địa chỉ'}</p>
        {o.giftMessage && <p className="mt-2 rounded-lg bg-muted p-2">Thiệp: “{o.giftMessage}”</p>}
        {o.returnReason && <p className="mt-2 rounded-lg bg-muted p-2">Lý do đổi trả: {o.returnReason}</p>}
      </section>
      <section className="text-sm">
        <h3 className="font-semibold mb-1">Sản phẩm</h3>
        <ul className="divide-y divide-border rounded-lg border border-border">
          {o.items.map((i, k) => <li key={k} className="flex justify-between p-2"><span>{PRODUCT_NAMES[i.productId] ?? i.productId}</span><span>× {i.qty}</span></li>)}
        </ul>
        <dl className="mt-2 space-y-1">
          <Row l="Tổng tiền" v={vnd(o.subtotal)} /><Row l="Voucher" v={'-' + vnd(o.discount)} />
          <Row l="Phí vận chuyển" v={o.shippingFee ? vnd(o.shippingFee) : 'Miễn phí'} /><Row l="Thanh toán" v={vnd(o.total)} bold />
          <Row l="Phương thức" v={o.paymentMethod || '—'} />
        </dl>
      </section>
      <section className="space-y-3 border-t border-border pt-4">
        <h3 className="font-semibold text-sm">Xử lý đơn</h3>
        <div className="space-y-1.5">
          <Label htmlFor="st">Trạng thái</Label>
          <Select value={status} onValueChange={v => setStatus(v as Status)}>
            <SelectTrigger id="st"><SelectValue /></SelectTrigger>
            <SelectContent>{ORDER_STATUSES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5"><Label htmlFor="cr">Đơn vị vận chuyển</Label><Input id="cr" value={carrier} onChange={e => setCarrier(e.target.value)} /></div>
        <div className="space-y-1.5"><Label>Ngày giao dự kiến</Label><DatePicker value={eta} onChange={setEta} /></div>
        <Button className="w-full" disabled={save.isPending} onClick={() => save.mutate()}>{save.isPending ? 'Đang lưu…' : 'Lưu thay đổi'}</Button>
      </section>
    </div>
  );
}

function Row({ l, v, bold }: { l: string; v: string; bold?: boolean }) {
  return <div className={`flex justify-between ${bold ? 'font-semibold' : ''}`}><dt className="text-muted-foreground">{l}</dt><dd>{v}</dd></div>;
}
