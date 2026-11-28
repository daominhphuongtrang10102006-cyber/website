import { useState } from 'react';
import { createFileRoute } from '@tanstack/react-router';
import { ProductGrid, SectionTitle } from '../components/Product';
import { PRODUCTS } from '../lib/products';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@project/components/ui/select';

export const Route = createFileRoute('/deal-hot')({
  head: () => ({ meta: [{ title: 'Deal hot · Litibox' }] }),
  component: Deals,
});

function Deals() {
  const [order, setOrder] = useState<'desc' | 'asc'>('desc');
  const deals = PRODUCTS.filter(p => p.voucher > 0).sort((a, b) =>
    (order === 'desc' ? b.voucher - a.voucher : a.voucher - b.voucher) || a.price - b.price,
  );
  return (
    <div className="container mx-auto px-4 py-10">
      <div className="rounded-3xl bg-primary text-primary-foreground p-8 mb-10">
        <p className="font-display text-3xl md:text-4xl font-bold">Giảm ngay đến 35.000đ theo gói</p>
        <p className="opacity-90 mt-2">Freeship đơn từ 340.000đ</p>
      </div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionTitle title="Tất cả deal" />
        <div className="mb-6">
          <Select value={order} onValueChange={v => setOrder(v as 'desc' | 'asc')}>
            <SelectTrigger className="w-[220px]"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="desc">Mức giảm: cao → thấp</SelectItem>
              <SelectItem value="asc">Mức giảm: thấp → cao</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <ProductGrid products={deals} />
    </div>
  );
}
