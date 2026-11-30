import { createFileRoute, Link } from '@tanstack/react-router';
import { Gift, Palette, Sparkles, Star, Truck } from 'lucide-react';
import { Button } from '@project/components/ui/button';
import { ProductGrid, SectionTitle } from '../components/Product';
import { GiftIcon } from '../components/Logo';
import { PRODUCTS, SEASON_INFO } from '../lib/products';
import { useMyColor } from '../lib/useMyColor';
import { SEASON_IMAGES, SITE_IMAGES } from '../lib/siteImages';

export const Route = createFileRoute('/')({ component: Home });

function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-muted via-background to-secondary">
      <div className="container mx-auto px-4 py-14 md:py-20 grid md:grid-cols-2 gap-10 items-center">
        <div className="space-y-6">
          <span className="inline-flex items-center gap-2 rounded-full bg-background px-3 py-1 text-xs font-semibold text-primary shadow-sm"><Sparkles className="size-3" />Personal Color Makeup Box</span>
          <h1 className="font-display text-4xl md:text-6xl font-bold leading-tight">Makeup chuẩn tông màu — <span className="text-primary">sẵn sàng cho mọi dịp</span></h1>
          <p className="text-muted-foreground md:text-lg">Đúng tông – Đúng chất – Đúng là bạn. Một chiếc hộp, trọn vẹn sắc màu của riêng bạn.</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-full shadow-lg"><Link to="/quiz">Khám phá Personal Color qua 7 câu</Link></Button>
            <Button asChild size="lg" variant="outline" className="rounded-full"><Link to="/danh-muc">Xem 12 set có sẵn</Link></Button>
          </div>
          <p className="text-sm text-muted-foreground flex items-center gap-2"><Truck className="size-4 text-primary" />Tặng thẻ phối màu mọi đơn · Freeship từ 340.000đ</p>
        </div>
        <div className="relative">
          <img src={SITE_IMAGES.hero} alt="Hộp makeup Litibox theo 4 mùa Personal Color" className="w-full aspect-square object-cover rounded-[2rem] shadow-xl" />
          <GiftIcon className="absolute -top-8 -right-2 size-20 rotate-12" />
        </div>
      </div>
      <div className="container mx-auto px-4 pb-14 md:pb-20 grid grid-cols-2 lg:grid-cols-4 gap-4">
        {(Object.keys(SEASON_INFO) as (keyof typeof SEASON_INFO)[]).map(s => (
          <Link key={s} to="/kham-pha" search={{ season: s }} className="group rounded-3xl bg-card shadow-md hover:shadow-xl transition overflow-hidden">
            <div className="aspect-[4/3] overflow-hidden">
              <img src={SEASON_IMAGES[s]} alt={s} loading="lazy" className="size-full object-cover group-hover:scale-105 transition duration-500" />
            </div>
            <div className="p-4">
              <div className="flex gap-1 mb-2">{SEASON_INFO[s].swatches.map(c => <span key={c} className="size-5 rounded-full ring-2 ring-white" style={{ background: c }} />)}</div>
              <p className="font-display text-lg font-bold">{s}</p>
              <p className="text-xs text-muted-foreground">{SEASON_INFO[s].tagline}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function YourColor() {
  const color = useMyColor();
  if (!color) return (
    <div className="rounded-3xl bg-gradient-to-r from-secondary to-muted p-8 md:p-10 flex flex-col md:flex-row items-center gap-6">
      <Palette className="size-14 text-primary shrink-0" />
      <div className="flex-1 text-center md:text-left"><p className="font-display text-2xl font-bold">Bạn chưa có Personal Color</p><p className="text-muted-foreground">Làm bài test 7 câu ngay để nhận gợi ý set hợp tông nhất.</p></div>
      <Button asChild size="lg" className="rounded-full"><Link to="/quiz">Làm bài test ngay</Link></Button>
    </div>
  );
  return (
    <>
      <p className="mb-4 text-muted-foreground">Mùa của bạn: <b className="text-primary">{color}</b> · {SEASON_INFO[color].tagline}</p>
      <ProductGrid products={PRODUCTS.filter(p => p.season === color)} />
    </>
  );
}

// Thêm feedback thật của khách vào đây: { name, season, text }
const FEEDBACK: { name: string; season: string; text: string }[] = [];

function Home() {
  return (
    <>
      <Hero />
      <div className="container mx-auto px-4 space-y-16 mt-16">
        <section>
          <SectionTitle title="Litibox có gì hot?" sub="Best seller · Set Tiêu chuẩn kèm cọ 13 món, đạt freeship ngay" />
          <ProductGrid products={PRODUCTS.filter(p => p.bestSeller)} />
        </section>
        <section>
          <SectionTitle title="Set Mini" sub="Dùng thử nhỏ xinh · từ 229.000đ" />
          <ProductGrid products={PRODUCTS.filter(p => p.type === 'Mini')} />
        </section>
        <section>
          <SectionTitle title="Set Quà tặng" sub="Kèm cọ 13 món & thiệp viết tay theo lời chúc của bạn" />
          <div className="mb-6 grid md:grid-cols-[1fr,1.2fr] gap-6 items-center rounded-3xl bg-gradient-to-br from-muted via-background to-secondary p-4 md:p-6">
            <img src={SITE_IMAGES.giftBox} alt="Set Quà tặng Litibox" loading="lazy" className="w-full aspect-square object-cover rounded-2xl shadow-md" />
            <div className="space-y-3 px-2">
              <p className="font-display text-2xl md:text-3xl font-bold">Món quà đúng tông, đúng ý</p>
              <p className="text-muted-foreground">Hộp quà chỉn chu, bộ cọ 13 món và thiệp viết tay theo lời nhắn của bạn. Chỉ cần chọn mùa của người nhận, Litibox lo phần còn lại.</p>
              <p className="text-sm text-primary font-medium flex items-center gap-2"><Gift className="size-4" />Giảm 35.000đ · Freeship mọi Set Quà tặng</p>
            </div>
          </div>
          <ProductGrid products={PRODUCTS.filter(p => p.type === 'Quà tặng')} />
        </section>
        <section>
          <SectionTitle title="Mua kèm" sub="Bộ cọ 13 món · 29.000đ · dùng kèm Set Mini (Set Tiêu chuẩn & Quà tặng đã tặng sẵn)" />
          <ProductGrid products={PRODUCTS.filter(p => p.type === 'Dụng cụ')} />
        </section>
        <section>
          <SectionTitle title="Your Color, Your Set" sub="Gợi ý dành riêng theo Personal Color của bạn" />
          <YourColor />
        </section>
        {FEEDBACK.length > 0 && <section>
          <SectionTitle title="Góc feedback · Bestie nhà Liti" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FEEDBACK.map(f => (
              <figure key={f.name} className="rounded-3xl border border-border bg-card p-5 space-y-3">
                <div className="flex text-primary">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="size-4 fill-current" />)}</div>
                <blockquote className="text-sm">“{f.text}”</blockquote>
                <figcaption className="text-xs text-muted-foreground"><b className="text-foreground">{f.name}</b> · {f.season}</figcaption>
              </figure>
            ))}
          </div>
        </section>}
        <section className="grid sm:grid-cols-3 gap-4 text-center">
          {[[Truck, 'Freeship từ 340.000đ'], [Palette, 'Thẻ phối màu mọi đơn'], [Gift, 'Cọ 13 món & thiệp viết tay']].map(([Icon, t]) => {
            const I = Icon as typeof Truck;
            return <div key={t as string} className="rounded-3xl bg-muted p-6"><I className="mx-auto size-8 text-primary mb-2" /><p className="font-semibold">{t as string}</p></div>;
          })}
        </section>
      </div>
    </>
  );
}
