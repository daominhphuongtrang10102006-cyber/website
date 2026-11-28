import { createFileRoute, Link } from '@tanstack/react-router';
import { Button } from '@project/components/ui/button';
import { SectionTitle } from '../components/Product';
import { SEASONS, SEASON_INFO } from '../lib/products';

export const Route = createFileRoute('/goc-phoi-mau')({
  head: () => ({ meta: [{ title: 'Góc phối màu · Litibox' }] }),
  component: ColorCorner,
});

const STEPS = ['Dặm má hồng từ gò má kéo nhẹ lên thái dương', 'Phấn mắt: màu sáng toàn bầu mắt, màu đậm ở đuôi mắt', 'Son: tán từ lòng môi ra ngoài để tự nhiên, hoặc kẻ viền cho buổi tối'];

function ColorCorner() {
  return (
    <div className="container mx-auto px-4 py-10">
      <SectionTitle title="Góc phối màu" sub="Hướng dẫn phối màu & layout makeup theo 4 mùa" />
      <div className="grid md:grid-cols-2 gap-6">
        {SEASONS.map(s => {
          const i = SEASON_INFO[s];
          return (
            <article key={s} className="rounded-3xl border border-border bg-card p-6 space-y-4">
              <div className="flex items-center justify-between"><h3 className="font-display text-2xl font-bold">{s}</h3><span className="text-sm text-muted-foreground">{i.vi}</span></div>
              <div className="flex h-12 rounded-xl overflow-hidden">{i.swatches.map(c => <div key={c} className="flex-1" style={{ background: c }} />)}</div>
              <p className="text-sm"><b>Best color:</b> {i.best}</p>
              <p className="text-sm"><b>Avoid color:</b> {i.avoid}</p>
              <p className="text-sm text-muted-foreground">{i.tips}</p>
              <ol className="text-sm list-decimal pl-5 space-y-1">{STEPS.map(t => <li key={t}>{t}</li>)}</ol>
              <Button asChild variant="secondary" size="sm"><Link to="/kham-pha" search={{ season: s }}>Xem set {s}</Link></Button>
            </article>
          );
        })}
      </div>
    </div>
  );
}
