import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { useDebounce } from 'use-debounce';
import { Search } from 'lucide-react';
import { Input } from '@project/components/ui/input';
import { Button } from '@project/components/ui/button';
import { Skeleton } from '@project/components/ui/skeleton';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@project/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@project/components/ui/table';
import { ORDER_STATUSES } from '../lib/admin.functions';
import { ordersQuery } from '../lib/queries';
import { fmtDate, StatusPill, vnd } from '../lib/format';
import { OrderSheet } from './OrderSheet';

export function OrdersPanel() {
  const [status, setStatus] = useState('all');
  const [q, setQ] = useState('');
  const [dq] = useDebounce(q, 300);
  const [page, setPage] = useState(1);
  const [openId, setOpenId] = useState<string | null>(null);
  const { data, isLoading } = useQuery(ordersQuery(status === 'all' ? '' : status, dq, page));
  const pages = data ? Math.max(1, Math.ceil(data.total / data.pageSize)) : 1;

  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" aria-hidden />
          <Input aria-label="Tìm đơn" placeholder="Tìm mã đơn, tên hoặc SĐT người nhận" className="pl-9" value={q} onChange={e => { setQ(e.target.value); setPage(1); }} />
        </div>
        <Select value={status} onValueChange={v => { setStatus(v); setPage(1); }}>
          <SelectTrigger className="sm:w-52" aria-label="Lọc trạng thái"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tất cả trạng thái</SelectItem>
            {ORDER_STATUSES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      <div className="rounded-xl border border-border bg-card overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Mã đơn</TableHead><TableHead>Ngày đặt</TableHead><TableHead>Người nhận</TableHead>
              <TableHead>Thanh toán</TableHead><TableHead className="text-right">Tổng</TableHead><TableHead>Trạng thái</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading && <TableRow><TableCell colSpan={6}><Skeleton className="h-24" /></TableCell></TableRow>}
            {data?.orders.length === 0 && <TableRow><TableCell colSpan={6} className="text-center text-muted-foreground py-10">Chưa có đơn nào phù hợp</TableCell></TableRow>}
            {data?.orders.map(o => (
              <TableRow key={o.id} className="cursor-pointer" onClick={() => setOpenId(o.id)}>
                <TableCell><button type="button" className="font-medium underline-offset-2 hover:underline" onClick={() => setOpenId(o.id)}>{o.orderCode}</button></TableCell>
                <TableCell className="whitespace-nowrap">{fmtDate(o.createdAt)}</TableCell>
                <TableCell><div>{o.recipientName || '—'}</div><div className="text-xs text-muted-foreground">{o.recipientPhone}</div></TableCell>
                <TableCell>{o.paymentMethod || '—'}</TableCell>
                <TableCell className="text-right tabular-nums">{vnd(o.total)}</TableCell>
                <TableCell><StatusPill status={o.status} /></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>{data?.total ?? 0} đơn</span>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage(p => p - 1)}>Trước</Button>
          <span>Trang {page}/{pages}</span>
          <Button variant="outline" size="sm" disabled={page >= pages} onClick={() => setPage(p => p + 1)}>Sau</Button>
        </div>
      </div>
      <OrderSheet id={openId} onClose={() => setOpenId(null)} />
    </div>
  );
}
