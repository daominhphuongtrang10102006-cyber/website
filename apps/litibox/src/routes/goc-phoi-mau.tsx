import { createFileRoute, Link } from '@tanstack/react-router';
import { Ban, Brush, Check, Gift, Palette, Sparkles, Truck, X } from 'lucide-react';
import { Button } from '@project/components/ui/button';
import { SectionTitle } from '../components/Product';
import { SEASONS, SEASON_INFO, finalPrice, getBySlug, vnd, type Season } from '../lib/products';
import { COLOR_GUIDE, type Layout, type Shade, type Swatch } from '../lib/colorCorner';
import { SEASON_IMAGES } from '../lib/siteImages';

export const Route = createFileRoute('/goc-phoi-mau')({
  head: () => ({
    meta: [
      { title: 'Góc phối màu 4 mùa Personal Color · Litibox' },
      { name: 'description', content: 'Đặc điểm làn da, bảng màu hợp, màu nên tránh và công thức layout makeup chuẩn từng set Litibox theo 4 mùa Personal Color.' },
    ],
  }),
  component: ColorCorner,
});

const SET_NOTE: Record<Layout['set'], string | null> = {
  Mini: null,
  'Tiêu chuẩn': 'Kèm cọ 13 món',
  'Quà tặng': 'Kèm cọ & thiệp',
};

/** Light swatches need dark text/borders to stay visible. */
const isLight = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  return 0.299 * r + 0.587 * g + 0.114 * b > 200;
};

function SwatchDot({ s, avoid = false }: { s: Swatch; avoid?: boolean }) {
  return (
    <div className="flex flex-col items-center gap-1.5 w-[68px] text-center">
      <span
        className={`relative size-12 rounded-full shadow-sm ring-4 ring-background ${isLight(s.hex) ? 'outline outline-1 outline-border' : ''} ${avoid ? 'opacity-60' : ''}`}
        style={{ background: s.hex }}
      >
        {avoid && (
          <span className="absolute -top-1 -right-1 size-5 rounded-full bg-background grid place-items-center shadow">
            <X className="size-3 text-destructive" strokeWidth={3} />
          </span>
        )}
      </span>
      <span className="text-[11px] leading-tight text-muted-foreground">{s.name}</span>
    </div>
  );
}

function ShadeRow({ s }: { s: Shade }) {
  return (
    <li className="flex items-center gap-3">
      <span className={`size-8 shrink-0 rounded-full shadow-inner ${isLight(s.hex) ? 'ring-1 ring-border' : ''}`} style={{ background: s.hex }} />
      <div className="min-w-0 text-sm leading-tight">
        <p><span className="inline-block w-9 text-xs font-semibold uppercase text-primary">{s.kind}</span><b>{s.shade}</b></p>
        <p className="pl-9 text-xs text-muted-foreground truncate">{s.product}</p>
      </div>
    </li>
  );
}

function LayoutCard({ l }: { l: Layout }) {
  const product = getBySlug(l.productSlug);
  const note = SET_NOTE[l.set];
  return (
    <div className="flex flex-col rounded-2xl border border-border bg-background p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-2 mb-3">
        <span className="rounded-full bg-primary text-primary-foreground px-3 py-1 text-xs font-semibold">Set {l.set}</span>
        {product && <span className="text-sm font-bold text-primary">{vnd(finalPrice(product))}</span>}
        {note && <span className="flex items-center gap-1 text-[11px] text-muted-foreground">{l.set === 'Quà tặng' ? <Gift className="size-3" /> : <Brush className="size-3" />}{note}</span>}
      </div>

      {/* Mini palette preview: the three shades side by side */}
      <div className="flex h-3 rounded-full overflow-hidden mb-3">
        {l.shades.map(s => <span key={s.shade} className="flex-1" style={{ background: s.hex }} />)}
      </div>

      <h4 className="font-display text-lg font-bold leading-tight">{l.name}</h4>
      <p className="text-xs text-muted-foreground mb-3">{l.occasion}</p>

      <ul className="space-y-2.5 mb-3">{l.shades.map(s => <ShadeRow key={s.kind + s.shade} s={s} />)}</ul>

      <p className="text-sm text-foreground/80 leading-relaxed flex-1">{l.recipe}</p>

      {product && (
        <Button asChild variant="secondary" size="sm" className="mt-4 rounded-full">
          <Link to="/san-pham/$slug" params={{ slug: product.slug }}>Xem set này</Link>
        </Button>
      )}
    </div>
  );
}

function SeasonSection({ season, index }: { season: Season; index: number }) {
  const g = COLOR_GUIDE[season];
  const info = SEASON_INFO[season];
  return (
    <article id={info.slug} className="scroll-mt-40 rounded-3xl border border-border bg-card overflow-hidden">
      {/* Season header with gradient built from the best colors */}
      <div className="p-6 sm:p-8 text-white relative" style={{ background: `linear-gradient(120deg, ${g.best[0].hex}, ${g.best[Math.floor(g.best.length / 2)].hex}, ${g.best[g.best.length - 1].hex})` }}>
        <div className="absolute inset-0 bg-black/15" aria-hidden />
        <div className="relative flex items-center gap-5">
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold opacity-90">{index + 1}. {g.vi.toUpperCase()}</p>
            <h3 className="font-display text-3xl sm:text-4xl font-bold drop-shadow-sm">{season}</h3>
            <p className="mt-1 text-sm opacity-95">{info.tagline}</p>
          </div>
          <img src={SEASON_IMAGES[season]} alt={`Bảng màu ${season}`} loading="lazy" className="size-24 sm:size-36 shrink-0 rounded-2xl object-cover ring-4 ring-white/70 shadow-lg" />
        </div>
      </div>

      <div className="p-5 sm:p-8 space-y-7">
        <div className="rounded-2xl bg-muted/60 p-4 sm:p-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1.5 flex items-center gap-1.5"><Sparkles className="size-3.5" />Đặc điểm làn da</p>
          <p className="text-[15px] leading-relaxed">{g.skin}</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.6fr,1fr]">
          <div>
            <p className="font-semibold mb-3 flex items-center gap-2"><span className="size-6 rounded-full bg-emerald-100 text-emerald-700 grid place-items-center dark:bg-emerald-950 dark:text-emerald-400"><Check className="size-3.5" strokeWidth={3} /></span>Bảng màu hợp <span className="text-xs font-normal text-muted-foreground">(Best Color)</span></p>
            <div className="flex flex-wrap gap-x-2 gap-y-4">{g.best.map(s => <SwatchDot key={s.name} s={s} />)}</div>
          </div>
          <div>
            <p className="font-semibold mb-3 flex items-center gap-2"><span className="size-6 rounded-full bg-red-100 text-red-600 grid place-items-center dark:bg-red-950 dark:text-red-400"><Ban className="size-3.5" /></span>Màu nên tránh <span className="text-xs font-normal text-muted-foreground">(Avoid Color)</span></p>
            <div className="flex flex-wrap gap-x-2 gap-y-4">{g.avoid.map(s => <SwatchDot key={s.name} s={s} avoid />)}</div>
            <p className="mt-3 text-sm text-muted-foreground">{g.avoidNote}</p>
          </div>
        </div>

        <div>
          <p className="font-display text-xl font-bold mb-4 flex items-center gap-2"><Palette className="size-5 text-primary" />Gợi ý layout makeup theo từng set</p>
          <div className="grid gap-4 md:grid-cols-3">{g.layouts.map(l => <LayoutCard key={l.set} l={l} />)}</div>
        </div>
      </div>
    </article>
  );
}

function ColorCorner() {
  return (
    <div className="container mx-auto px-4 py-10 space-y-8">
      <SectionTitle title="Góc phối màu" sub="Đặc điểm làn da · Bảng màu hợp · Màu nên tránh · Công thức layout makeup chuẩn từng set" />

      {/* Intro */}
      <div className="rounded-3xl bg-gradient-to-br from-muted via-background to-secondary p-6 sm:p-8 grid gap-6 md:grid-cols-[1fr,auto] items-center">
        <div className="space-y-3">
          <h2 className="font-display text-2xl sm:text-3xl font-bold">Chọn đúng sắc độ — Trang điểm tự nhiên không cần thử sai</h2>
          <p className="text-[15px] leading-relaxed text-foreground/85">
            Mỗi làn da sở hữu một sắc độ nền (undertone) và độ tương phản tự nhiên khác nhau. Khi chọn đúng nhóm màu thuộc mùa Personal Color của mình, lớp trang điểm sẽ tiệp vào da, giúp gương mặt rạng rỡ và hài hòa ngay cả khi chỉ đánh nhẹ.
          </p>
          <p className="text-sm text-muted-foreground">
            Khám phá 4 mùa dưới đây để xem bảng màu gợi ý và công thức phối nhanh theo từng set của Litibox, hoặc{' '}
            <Link to="/quiz" className="text-primary font-semibold underline underline-offset-2">làm Quiz 7 câu trong 60 giây</Link> nếu bạn chưa xác định được tông màu cá nhân.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2 justify-self-center">
          {SEASONS.map(s => (
            <a key={s} href={`#${SEASON_INFO[s].slug}`} className="rounded-2xl bg-card p-3 shadow-sm hover:shadow-md transition w-36">
              <div className="flex -space-x-1.5 mb-2">{COLOR_GUIDE[s].best.slice(0, 5).map(c => <span key={c.name} className="size-5 rounded-full ring-2 ring-card" style={{ background: c.hex }} />)}</div>
              <p className="text-sm font-bold leading-tight">{s}</p>
              <p className="text-xs text-muted-foreground">{COLOR_GUIDE[s].vi}</p>
            </a>
          ))}
        </div>
      </div>

      {/* Season jump bar */}
      <nav className="-mx-4 px-4 flex gap-2 overflow-x-auto no-scrollbar">
        {SEASONS.map(s => (
          <a key={s} href={`#${SEASON_INFO[s].slug}`} className="shrink-0 flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold hover:bg-muted">
            <span className="size-3 rounded-full" style={{ background: COLOR_GUIDE[s].best[0].hex }} />{s}
          </a>
        ))}
      </nav>

      <div className="space-y-8">
        {SEASONS.map((s, i) => <SeasonSection key={s} season={s} index={i} />)}
      </div>

      {/* CTA */}
      <section className="rounded-3xl bg-primary text-primary-foreground p-6 sm:p-10 text-center space-y-5">
        <div className="grid gap-4 sm:grid-cols-2 max-w-3xl mx-auto">
          <div className="rounded-2xl bg-white/10 p-5 space-y-3">
            <p className="font-semibold">Chưa chắc mình thuộc mùa nào?</p>
            <Button asChild size="lg" variant="secondary" className="rounded-full w-full"><Link to="/quiz">Làm Quiz 7 câu tìm Personal Color</Link></Button>
          </div>
          <div className="rounded-2xl bg-white/10 p-5 space-y-3">
            <p className="font-semibold">Đã biết tông màu của bạn?</p>
            <Button asChild size="lg" variant="outline" className="rounded-full w-full bg-transparent border-white/60 text-primary-foreground hover:bg-white/15 hover:text-primary-foreground"><Link to="/kham-pha">Xem set makeup đúng mùa</Link></Button>
          </div>
        </div>
        <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm opacity-90">
          <span className="flex items-center gap-1.5"><Palette className="size-4" />Tặng thẻ phối màu mọi đơn</span>
          <span className="flex items-center gap-1.5"><Brush className="size-4" />Kèm cọ 13 món ở Set Tiêu chuẩn & Quà tặng</span>
          <span className="flex items-center gap-1.5"><Truck className="size-4" />Freeship đơn từ 340.000đ</span>
        </p>
      </section>
    </div>
  );
}
