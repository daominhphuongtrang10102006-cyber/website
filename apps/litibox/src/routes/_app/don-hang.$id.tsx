import { BankQR } from '../../components/BankQR';
import { useState, useEffect } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { createFileRoute, Link } from '@tanstack/react-router';
import { useMutation, useQueryClient, useSuspenseQuery } from '@tanstack/react-query';
import { ArrowLeft, Gift, Truck } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@project/components/ui/button';
import { Input } from '@project/components/ui/input';
import { Textarea } from '@project/components/ui/textarea';
import { Skeleton } from '@project/components/ui/skeleton';
import { RadioGroup, RadioGroupItem } from '@project/components/ui/radio-group';
import { Label } from '@project/components/ui/label';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@project/components/ui/alert-dialog';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@project/components/ui/dialog';
import { SetVisual } from '../../components/Product';
import { StatusTimeline } from '../../components/StatusTimeline';
import { orderQuery } from '../../lib/queries';
import { updateMyOrder } from '../../lib/shop.functions';
import { getProduct, includesBrush, vnd, SHIPPING_FEE } from '../../lib/products';
import type { OrderView } from '../../lib/shop.server';

export const Route = createFileRoute('/_app/don-hang/$id')({
  loader: ({ context, params }) => context.queryClient.query(orderQuery(params.id)),
  head: () => ({ meta: [{ title: 'Đơn hàng · Litibox' }] }),
  component: OrderPage,
  pendingComponent: () => <div className="container mx-auto px-4 py-10 space-y-4"><Skeleton className="h-10 w-64" /><Skeleton className="h-64" /></div>,
});

type Action = Parameters<typeof updateMyOrder>[0]['data'];
const REASONS = ['Sản phẩm không đúng mô tả', 'Sản phẩm bị hư hỏng', 'Thiếu hàng/Sai hàng', 'Đổi ý'] as const;

function Row({ l, v, bold }: { l: string; v: string; bold?: boolean }) {
  return <div className={`flex justify-between text-sm ${bold ? 'font-bold text-base text-primary' : ''}`}><span className={bold ? '' : 'text-muted-foreground'}>{l}</span><span>{v}</span></div>;
}

function useOrderAction(id: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (d: Omit<Action, 'id'>) => updateMyOrder({ data: { id, ...d } }),
    onSuccess: r => { toast.success(`Đơn chuyển sang: ${r.status}`); return qc.invalidateQueries({ queryKey: ['orders'] }); },
    onError: e => toast.error(e.message),
  });
}

function CancelButton({ id }: { id: string }) {
  const act = useOrderAction(id);
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild><Button variant="outline" disabled={act.isPending}>Hủy đơn</Button></AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader><AlertDialogTitle>Hủy đơn hàng này?</AlertDialogTitle><AlertDialogDescription>Đơn sẽ chuyển sang mục Đã huỷ và không thể khôi phục.</AlertDialogDescription></AlertDialogHeader>
        <AlertDialogFooter><AlertDialogCancel>Không</AlertDialogCancel><AlertDialogAction onClick={() => act.mutate({ action: 'cancel' })}>Hủy đơn</AlertDialogAction></AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

function ReturnButton({ id }: { id: string }) {
  const act = useOrderAction(id);
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild><Button variant="outline">Đổi trả</Button></DialogTrigger>
      <DialogContent>
        <DialogHeader><DialogTitle>Chọn lý do đổi trả</DialogTitle></DialogHeader>
        <div className="grid gap-2">
          {REASONS.map(r => <Button key={r} variant="outline" className="justify-start" disabled={act.isPending} onClick={() => act.mutate({ action: 'return', returnReason: r }, { onSuccess: () => setOpen(false) })}>{r}</Button>)}
        </div>
      </DialogContent>
    </Dialog>
  );
}

function ConfirmForm({ order }: { order: OrderView }) {
  const act = useOrderAction(order.id);
  const [f, setF] = useState({ recipientName: order.recipientName, recipientPhone: order.recipientPhone, recipientAddress: order.recipientAddress, giftMessage: order.giftMessage });
  const [pay, setPay] = useState<'Tiền mặt' | 'Thanh toán ngân hàng'>(order.paymentMethod === 'Thanh toán ngân hàng' ? 'Thanh toán ngân hàng' : 'Tiền mặt');
  const hasGift = order.items.some(i => getProduct(i.productId)?.type === 'Quà tặng');
  const [err, setErr] = useState('');
  const submit = () => {
    if (!f.recipientName.trim() || !/^[0-9+ ]{9,15}$/.test(f.recipientPhone.trim()) || !f.recipientAddress.trim()) { setErr('Vui lòng nhập tên, số điện thoại hợp lệ và địa chỉ.'); return; }
    setErr('');
    act.mutate({ action: 'confirm', paymentMethod: pay, ...f, giftMessage: hasGift ? f.giftMessage : undefined });
  };
  return (
    <div className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-3">
        <Input placeholder="Tên người nhận" value={f.recipientName} onChange={e => setF({ ...f, recipientName: e.target.value })} />
        <Input placeholder="Số điện thoại" value={f.recipientPhone} onChange={e => setF({ ...f, recipientPhone: e.target.value })} />
        <Input className="sm:col-span-2" placeholder="Địa chỉ nhận hàng" value={f.recipientAddress} onChange={e => setF({ ...f, recipientAddress: e.target.value })} />
      </div>
      {hasGift && <div className="space-y-1"><Label className="flex items-center gap-2"><Gift className="size-4 text-primary" />Viết thông điệp của bạn</Label><Textarea maxLength={500} value={f.giftMessage} onChange={e => setF({ ...f, giftMessage: e.target.value })} /></div>}
      <div><p className="text-sm font-semibold mb-2">Hình thức thanh toán</p>
        <RadioGroup value={pay} onValueChange={v => setPay(v as typeof pay)} className="flex gap-6">
          {(['Tiền mặt', 'Thanh toán ngân hàng'] as const).map(p => <Label key={p} className="flex items-center gap-2 font-normal"><RadioGroupItem value={p} />{p}</Label>)}
        </RadioGroup>
      </div>
      {pay === 'Thanh toán ngân hàng' && <div className="rounded-2xl bg-muted/50 p-4"><BankQR amount={order.total} orderCode={order.orderCode} /></div>}
      {err && <p className="text-sm text-destructive">{err}</p>}
      <div className="flex gap-3"><Button size="lg" className="rounded-full" disabled={act.isPending} onClick={submit}>{act.isPending ? 'Đang xác nhận…' : 'Xác nhận đặt hàng'}</Button><CancelButton id={order.id} /></div>
    </div>
  );
}

function Actions({ order }: { order: OrderView }) {
  const act = useOrderAction(order.id);
  if (order.status === 'Chờ xác nhận') return <ConfirmForm order={order} />;
  if (order.status === 'Đang đóng gói') return <CancelButton id={order.id} />;
  if (order.status === 'Đang giao') return <CancelButton id={order.id} />;
  if (order.status === 'Đã giao') return <ReturnButton id={order.id} />;
  if (order.status === 'Đổi trả') return <p className="text-sm">Lý do đổi trả: <b>{order.returnReason}</b>. Litibox sẽ liên hệ bạn trong 24h.</p>;
  return null;
}


function OrderPage() {
  const { id } = Route.useParams();

  // Tự kiểm tra trạng thái thanh toán mỗi 2 giây
  const { data: order } = useSuspenseQuery({
    ...orderQuery(id),
    refetchInterval: 2000,
  });

  const [showPaidSuccess, setShowPaidSuccess] = useState(false);

  // Khi SePay cập nhật đơn thành Đã thanh toán
  useEffect(() => {
    if (order.paymentStatus !== 'Đã thanh toán') return;

    setShowPaidSuccess(true);
    toast.success('Thanh toán thành công!');

    const timer = setTimeout(() => {
      setShowPaidSuccess(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, [order.paymentStatus]);

  return (
    <>
      {/* Thông báo thanh toán thành công */}
      {showPaidSuccess && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-2xl animate-in zoom-in duration-300">
            <div className="mx-auto mb-5 flex size-20 items-center justify-center rounded-full bg-green-100">
              <CheckCircle2 className="size-12 text-green-600" />
            </div>

            <h2 className="mb-3 text-2xl font-bold text-green-700">
              Thanh toán thành công!
            </h2>

            <p className="text-muted-foreground">
              Litibox đã nhận được thanh toán của bạn.
            </p>

            <p className="mt-3 text-sm font-semibold">
              Đơn hàng: {order.orderCode}
            </p>

            <p className="mt-5 text-xs text-muted-foreground">
              Đang cập nhật trang chi tiết đơn hàng...
            </p>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 py-10 max-w-4xl space-y-6">
        <Link
          to="/tai-khoan"
          search={{ tab: 'orders' }}
          className="text-sm text-muted-foreground flex items-center gap-1 hover:text-primary"
        >
          <ArrowLeft className="size-4" />
          Đơn hàng của tôi
        </Link>

        <div className="flex flex-wrap justify-between items-end gap-2">
          <h1 className="font-display text-3xl font-bold">
            Đơn {order.orderCode}
          </h1>
          <span className="rounded-full bg-primary text-primary-foreground px-3 py-1 text-sm font-semibold">
            {order.status}
          </span>
        </div>

        <StatusTimeline status={order.status} />

        <div className="rounded-3xl border border-border bg-card divide-y divide-border">
          {order.items.map(i => {
            const p = getProduct(i.productId);
            if (!p) return null;

            return (
              <div key={i.productId} className="p-4 flex gap-4 items-center">
                <div className="w-16">
                  <SetVisual product={p} />
                </div>
                <div className="flex-1">
                  <p className="font-semibold">{p.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {vnd(p.price)} × {i.qty}
                    {includesBrush(p) ? ' · Tặng cọ 6 món' : ''}
                  </p>
                </div>
              </div>
            );
          })}

          {order.items.some(i => {
            const t = getProduct(i.productId)?.type;
            return t && t !== 'Dụng cụ';
          }) && (
            <div className="p-4 text-sm text-muted-foreground">
              + Thẻ hướng dẫn phối màu theo Personal Color (quà tặng)
            </div>
          )}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-border bg-card p-5 space-y-2 text-sm">
            <p className="flex items-center gap-2 font-semibold">
              <Truck className="size-4 text-primary" />
              {order.shippingCarrier}
            </p>

            <p className="text-muted-foreground">
              Dự kiến giao:{' '}
              <b className="text-foreground">{order.estimatedDelivery}</b>
            </p>

            <p className="text-muted-foreground">
              Thanh toán:{' '}
              <b className="text-foreground">{order.paymentMethod}</b>
            </p>

            {order.paymentMethod === 'Thanh toán ngân hàng' && (
              <p className="font-semibold text-sm">
                Trạng thái thanh toán:{' '}
                <span className={
                  order.paymentStatus === 'Đã thanh toán'
                    ? 'text-green-600'
                    : 'text-orange-600'
                }>
                  {order.paymentStatus}
                </span>
              </p>
            )}

            {order.status !== 'Chờ xác nhận' && (
              <p className="text-muted-foreground">
                Người nhận: {order.recipientName} · {order.recipientPhone}
                <br />
                {order.recipientAddress}
              </p>
            )}

            {order.giftMessage && order.status !== 'Chờ xác nhận' && (
              <p className="italic">Thiệp: “{order.giftMessage}”</p>
            )}
          </div>

          <div className="rounded-3xl border border-border bg-card p-5 space-y-2">
            <Row l="Tổng tiền" v={vnd(order.subtotal)} />
            <Row l="Ưu đãi voucher" v={'-' + vnd(order.discount)} />
            <Row l="Phí vận chuyển" v={vnd(order.shippingFee || SHIPPING_FEE)} />
            {!order.shippingFee && (
              <Row l="Freeship (đơn từ 340.000đ)" v={'-' + vnd(SHIPPING_FEE)} />
            )}
            <div className="border-t border-border pt-2">
              <Row l="Thanh toán cuối cùng" v={vnd(order.total)} bold />
            </div>
          </div>
        </div>

        {order.paymentMethod === 'Thanh toán ngân hàng' &&
          order.paymentStatus !== 'Đã thanh toán' &&
          ['Chờ shop duyệt', 'Đang đóng gói'].includes(order.status) && (
            <div className="rounded-3xl border border-primary/30 bg-card p-5">
              <p className="font-semibold mb-3">Chuyển khoản thanh toán</p>
              <BankQR amount={order.total} orderCode={order.orderCode} />
              <p className="mt-3 text-sm text-muted-foreground">
                Trang sẽ tự kiểm tra và cập nhật khi shop nhận được tiền.
              </p>
            </div>
          )}

        <div className="rounded-3xl border border-border bg-card p-5">
          <Actions order={order} />
        </div>
      </div>
    </>
  );
}

