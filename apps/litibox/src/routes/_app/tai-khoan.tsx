import { useState } from 'react';
import type { OrderView } from '../../lib/shop.server';
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useMutation, useQueryClient, useSuspenseQuery } from '@tanstack/react-query';
import { z } from 'zod';
import { toast } from 'sonner';
import { LogOut } from 'lucide-react';
import { logout } from 'zitejs/auth';
import { Button } from '@project/components/ui/button';
import { Input } from '@project/components/ui/input';
import { Label } from '@project/components/ui/label';
import { Textarea } from '@project/components/ui/textarea';
import { Skeleton } from '@project/components/ui/skeleton';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@project/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@project/components/ui/tabs';
import { consultationsQuery, ORDER_STATUSES, ordersQuery, profileQuery } from '../../lib/queries';
import { clearMyConsultations, getMyProfile, saveMyProfile } from '../../lib/shop.functions';
import { PRODUCTS, SEASONS, SEASON_INFO, getProduct, vnd, type Season } from '../../lib/products';

const TABS = ['info', 'color', 'payment', 'orders', 'history'] as const;

export const Route = createFileRoute('/_app/tai-khoan')({
  validateSearch: z.object({ tab: z.enum(TABS).catch('info').optional() }),
  loader: ({ context }) => Promise.all([context.queryClient.query(profileQuery), context.queryClient.query(ordersQuery), context.queryClient.query(consultationsQuery)]),
  head: () => ({ meta: [{ title: 'Tài khoản · Litibox' }] }),
  component: Account,
  pendingComponent: () => <div className="container mx-auto px-4 py-10"><Skeleton className="h-96" /></div>,
});

type Profile = NonNullable<Awaited<ReturnType<typeof getMyProfile>>>;

function useSave() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (d: Parameters<typeof saveMyProfile>[0]['data']) => saveMyProfile({ data: d }),
    onSuccess: () => { toast.success('Đã lưu'); return qc.invalidateQueries({ queryKey: ['customerProfiles'] }); },
    onError: e => toast.error(e.message),
  });
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="space-y-1.5"><Label>{label}</Label>{children}</div>;
}

function InfoTab({ p }: { p: Profile }) {
  const save = useSave();
  const [f, setF] = useState({ fullName: p.fullName, birthDate: p.birthDate, phone: p.phone, address: p.address });
  const [err, setErr] = useState('');
  const submit = () => {
    if (f.phone && !/^[0-9+ ]{9,15}$/.test(f.phone)) return setErr('Số điện thoại không hợp lệ');
    setErr(''); save.mutate(f);
  };
  return (
    <div className="grid sm:grid-cols-2 gap-4">
      <Field label="Tên"><Input value={f.fullName} onChange={e => setF({ ...f, fullName: e.target.value })} /></Field>
      <Field label="ID"><Input value={p.userId} readOnly className="bg-muted" /></Field>
      <Field label="Ngày sinh"><Input type="date" value={f.birthDate} onChange={e => setF({ ...f, birthDate: e.target.value })} /></Field>
      <Field label="Email"><Input value={p.email} readOnly className="bg-muted" /></Field>
      <Field label="Số điện thoại"><Input value={f.phone} onChange={e => setF({ ...f, phone: e.target.value })} />{err && <p className="text-xs text-destructive">{err}</p>}</Field>
      <Field label="Địa chỉ"><Textarea value={f.address} onChange={e => setF({ ...f, address: e.target.value })} /></Field>
      <div><Button disabled={save.isPending} onClick={submit}>Lưu thông tin</Button></div>
    </div>
  );
}

function ColorTab({ p }: { p: Profile }) {
  const save = useSave();
  const [f, setF] = useState({ personalColor: p.personalColor, bestColors: p.bestColors, avoidColors: p.avoidColors });
  const pick = (s: Season) => setF({ personalColor: s, bestColors: SEASON_INFO[s].best, avoidColors: SEASON_INFO[s].avoid });
  return (
    <div className="space-y-4 max-w-xl">
      <Field label="Personal Color">
        <Select value={f.personalColor || undefined} onValueChange={v => pick(v as Season)}>
          <SelectTrigger><SelectValue placeholder="Chưa xác định" /></SelectTrigger>
          <SelectContent>{SEASONS.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
        </Select>
      </Field>
      <Field label="Best color"><Textarea value={f.bestColors} onChange={e => setF({ ...f, bestColors: e.target.value })} /></Field>
      <Field label="Avoid color"><Textarea value={f.avoidColors} onChange={e => setF({ ...f, avoidColors: e.target.value })} /></Field>
      <div className="flex gap-3">
        <Button disabled={save.isPending} onClick={() => save.mutate(f)}>Lưu hồ sơ màu</Button>
        <Button variant="outline" asChild><Link to="/quiz">Làm lại test</Link></Button>
      </div>
    </div>
  );
}

function PaymentTab({ p }: { p: Profile }) {
  const save = useSave();
  const [f, setF] = useState({ paymentMethod: p.paymentMethod || 'Tiền mặt', bankName: p.bankName, bankAccount: p.bankAccount });
  return (
    <div className="space-y-4 max-w-xl">
      <Field label="Phương thức mặc định">
        <Select value={f.paymentMethod} onValueChange={v => setF({ ...f, paymentMethod: v })}>
          <SelectTrigger><SelectValue /></SelectTrigger>
          <SelectContent><SelectItem value="Tiền mặt">Tiền mặt (COD)</SelectItem><SelectItem value="Thanh toán ngân hàng">Thanh toán ngân hàng</SelectItem></SelectContent>
        </Select>
      </Field>
      <Field label="Ngân hàng liên kết"><Input placeholder="vd: Vietcombank" value={f.bankName} onChange={e => setF({ ...f, bankName: e.target.value })} /></Field>
      <Field label="Số tài khoản"><Input value={f.bankAccount} onChange={e => setF({ ...f, bankAccount: e.target.value.replace(/[^0-9]/g, '') })} /></Field>
      <Button disabled={save.isPending} onClick={() => save.mutate(f)}>Lưu</Button>
    </div>
  );
}

function OrdersTab() {
  const { data: orders } = useSuspenseQuery(ordersQuery);
  const [status, setStatus] = useState<string>(ORDER_STATUSES[0]);
  const list = orders.filter(o => o.status === status);
  return (
    <div>
      <div className="flex gap-2 overflow-x-auto no-scrollbar mb-4">
        {ORDER_STATUSES.map(s => (
          <button key={s} onClick={() => setStatus(s)} className={`shrink-0 rounded-full px-3 py-1.5 text-sm border ${s === status ? 'bg-primary text-primary-foreground border-primary' : 'border-border'}`}>
            {s} ({orders.filter(o => o.status === s).length})
          </button>
        ))}
      </div>
      {list.length ? <OrderList orders={list} /> : <p className="text-center py-12 text-muted-foreground">Chưa có đơn nào.</p>}
    </div>
  );
}

function OrderList({ orders }: { orders: OrderView[] }) {
  return (
    <div className="space-y-3">
      {orders.map(o => (
        <Link key={o.id} to="/don-hang/$id" params={{ id: o.id }} className="block rounded-2xl border border-border p-4 hover:border-primary transition">
          <div className="flex justify-between text-sm"><b>{o.orderCode}</b><span className="text-primary">{o.status}</span></div>
          <p className="text-sm text-muted-foreground mt-1">{o.items.map(i => `${getProduct(i.productId)?.name} ×${i.qty}`).join(', ')}</p>
          <p className="text-sm font-semibold mt-1">{vnd(o.total)}</p>
        </Link>
      ))}
    </div>
  );
}

const pad = (n: number) => String(n).padStart(2, '0');
function fmtTime(iso: string) {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return '';
  return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())} ${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;
}

/** Một lượt tư vấn: giờ, yêu cầu của khách và danh sách set đã đề xuất (mỗi set một dòng, không lặp tên). */
function ConsultationCard({ log }: { log: { id: string; query: string; summary: string; createdAt: string } }) {
  const isChat = log.summary === 'Chat tư vấn';
  const request = isChat
    ? (log.query.split('\n').filter(x => x.startsWith('Khách: ')).pop() ?? '').replace('Khách: ', '') || 'Trò chuyện với Liti'
    : log.query;
  const picks = log.summary.startsWith('Gợi ý:')
    ? log.summary.replace('Gợi ý:', '').split(';').map(s => s.trim()).filter(Boolean).map(s => {
        const m = s.match(/^(.*?)\s*\(([^()]*)\)$/);
        const name = m ? m[1] : s;
        return { name, price: m?.[2], product: PRODUCTS.find(p => p.name === name) };
      })
    : [];
  return (
    <div className="rounded-2xl border border-border p-4">
      <p className="text-xs text-muted-foreground">{fmtTime(log.createdAt)}</p>
      {isChat
        ? <p className="mt-1 font-medium">Hỏi Liti: {request}</p>
        : <Link to="/tim-kiem" search={{ q: log.query }} className="mt-1 block font-medium hover:text-primary">Yêu cầu: {request}</Link>}
      {picks.length > 0 ? (
        <div className="mt-2">
          <p className="text-xs font-semibold text-muted-foreground">Đã đề xuất:</p>
          <ul className="mt-1 space-y-1 text-sm">
            {picks.map(p => (
              <li key={p.name} className="flex justify-between gap-3">
                {p.product
                  ? <Link to="/san-pham/$slug" params={{ slug: p.product.slug }} className="hover:text-primary">{p.name}</Link>
                  : <span>{p.name}</span>}
                {p.price && <span className="shrink-0 text-muted-foreground">{p.price}</span>}
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p className="mt-2 text-xs text-muted-foreground">{isChat ? 'Liti đã trả lời trong khung chat.' : 'Chưa có set phù hợp.'}</p>
      )}
    </div>
  );
}

function HistoryTab() {
  const { data: orders } = useSuspenseQuery(ordersQuery);
  const { data: logs } = useSuspenseQuery(consultationsQuery);
  const qc = useQueryClient();
  const clear = useMutation({
    mutationFn: () => clearMyConsultations(),
    onSuccess: () => { qc.invalidateQueries({ queryKey: ['aiConsultations', 'mine'] }); toast.success('Đã xoá lịch sử tư vấn AI'); },
    onError: e => toast.error(e.message),
  });
  const bought = orders.filter(o => o.status !== 'Đã huỷ' && o.status !== 'Chờ xác nhận');
  return (
    <div className="grid lg:grid-cols-2 gap-6">
      <section><h3 className="font-semibold mb-3">Lịch sử mua hàng</h3>{bought.length ? <OrderList orders={bought} /> : <p className="text-sm text-muted-foreground">Chưa có.</p>}</section>
      <section><h3 className="font-semibold mb-3">Lịch sử tư vấn AI</h3>
        {logs.length ? (
          <div className="space-y-3">
            {logs.map(l => <ConsultationCard key={l.id} log={l} />)}
            <Button variant="outline" className="rounded-full" disabled={clear.isPending} onClick={() => { if (window.confirm('Xoá toàn bộ lịch sử tư vấn AI?')) clear.mutate(); }}>
              {clear.isPending ? 'Đang xoá…' : 'Xóa lịch sử AI'}
            </Button>
          </div>
        ) : <p className="text-sm text-muted-foreground">Dùng thanh tìm kiếm thông minh để được tư vấn.</p>}
      </section>
    </div>
  );
}

function Account() {
  const { tab = 'info' } = Route.useSearch();
  const navigate = useNavigate();
  const { data: p } = useSuspenseQuery(profileQuery);
  if (!p) return null;
  return (
    <div className="container mx-auto px-4 py-10">
      <div className="flex justify-between items-center mb-6">
        <div><h1 className="font-display text-3xl font-bold">Hồ sơ của tôi</h1><p className="text-muted-foreground text-sm">{p.email}{p.personalColor && <> · <b className="text-primary">{p.personalColor}</b></>}</p></div>
        <Button variant="ghost" size="sm" onClick={() => logout()}><LogOut className="size-4" />Đăng xuất</Button>
      </div>
      <Tabs value={tab} onValueChange={v => navigate({ to: '/tai-khoan', search: { tab: v as (typeof TABS)[number] } })}>
        <TabsList className="flex-wrap h-auto mb-6">
          <TabsTrigger value="info">Thông tin & liên hệ</TabsTrigger>
          <TabsTrigger value="color">Hồ sơ màu sắc</TabsTrigger>
          <TabsTrigger value="payment">Thanh toán & ngân hàng</TabsTrigger>
          <TabsTrigger value="orders">Đơn hàng</TabsTrigger>
          <TabsTrigger value="history">Lịch sử</TabsTrigger>
        </TabsList>
        <div className="rounded-3xl border border-border bg-card p-6">
          <TabsContent value="info"><InfoTab p={p} /></TabsContent>
          <TabsContent value="color"><ColorTab key={p.personalColor} p={p} /></TabsContent>
          <TabsContent value="payment"><PaymentTab p={p} /></TabsContent>
          <TabsContent value="orders"><OrdersTab /></TabsContent>
          <TabsContent value="history"><HistoryTab /></TabsContent>
        </div>
      </Tabs>
    </div>
  );
}
