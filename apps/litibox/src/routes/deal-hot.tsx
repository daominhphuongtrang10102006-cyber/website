import { createFileRoute } from '@tanstack/react-router';
import { ProductGrid, SectionTitle } from '../components/Product';
import { PRODUCTS } from '../lib/products';

export const Route = createFileRoute('/deal-hot')({
  head: () => ({ meta: [{ title: 'Deal hot · Litibox' }] }),
  component: Deals,
});

function Deals() {
  const deals = [...PRODUCTS].filter(p => p.voucher > 0).sort((a, b) => b.voucher - a.voucher || a.price - b.price);
  return (
    <div className="container mx-auto px-4 py-10">
      <div className="rounded-3xl bg-primary text-primary-foreground p-8 mb-10">
        <p className="font-display text-3xl md:text-4xl font-bold">Giảm ngay đến 35.000đ theo gói</p>
        <p className="opacity-90 mt-2">Mỗi set áp dụng 1 voucher gói (không cộng dồn) · Đơn từ 340.000đ tự động freeship</p>
      </div>
      <SectionTitle title="Tất cả deal đang chạy" sub="Sắp xếp theo mức giảm nhiều nhất" />
      <ProductGrid products={deals} />
    </div>
  );
}
