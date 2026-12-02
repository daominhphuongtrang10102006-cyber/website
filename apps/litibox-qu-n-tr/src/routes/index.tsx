import { createFileRoute } from '@tanstack/react-router';
import { useSuspenseQuery } from '@tanstack/react-query';
import { Suspense } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@project/components/ui/tabs';
import { Skeleton } from '@project/components/ui/skeleton';
import { statsQuery } from '../lib/queries';
import { vnd } from '../lib/format';
import { OrdersPanel } from '../components/OrdersPanel';
import { SupportPanel } from '../components/SupportPanel';

export const Route = createFileRoute('/')({
  ssr: 'data-only',
  head: () => ({ meta: [{ title: 'Litibox · Quản lý đơn hàng' }] }),
  loader: ({ context }) => context.queryClient.query(statsQuery),
  component: Home,
});

function Home() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center gap-3">
          <div className="size-9 rounded-lg bg-primary text-primary-foreground grid place-items-center font-bold">L</div>
          <div>
            <h1 className="font-semibold leading-tight">Litibox Quản trị</h1>
            <p className="text-xs text-muted-foreground">Quản lý đơn hàng & hỗ trợ khách</p>
          </div>
        </div>
      </header>
      <main className="container mx-auto px-4 py-6 space-y-6">
        <Stats />
        <Tabs defaultValue="orders">
          <TabsList>
            <TabsTrigger value="orders">Đơn hàng</TabsTrigger>
            <TabsTrigger value="support">Khách cần liên hệ</TabsTrigger>
          </TabsList>
          <TabsContent value="orders"><OrdersPanel /></TabsContent>
          <TabsContent value="support">
            <Suspense fallback={<Skeleton className="h-64" />}><SupportPanel /></Suspense>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

function Stats() {
  const { data } = useSuspenseQuery(statsQuery);
  const cards = [
    { label: 'Chờ shop duyệt', value: String(data.counts['Chờ shop duyệt'] ?? 0), hint: 'khách đã xác nhận, cần kiểm tra' },
    { label: 'Đơn hôm nay', value: String(data.today), hint: 'đặt từ 0h hôm nay' },
    { label: 'Doanh thu tháng này', value: vnd(data.monthRevenue), hint: 'không tính đơn huỷ' },
    { label: 'Tổng doanh thu', value: vnd(data.revenue), hint: 'không tính đơn huỷ' },
  ];
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {cards.map(c => (
        <div key={c.label} className="rounded-xl border border-border bg-card p-4">
          <p className="text-sm text-muted-foreground">{c.label}</p>
          <p className="text-2xl font-semibold mt-1 tabular-nums">{c.value}</p>
          <p className="text-xs text-muted-foreground mt-1">{c.hint}</p>
        </div>
      ))}
    </div>
  );
}
