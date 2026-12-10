import { ChatWidget } from './ChatWidget';
import { useEffect, useState, type ReactNode } from 'react';
import { Link, useNavigate, useRouteContext } from '@tanstack/react-router';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { ChevronLeft, ChevronRight, Clock, Facebook, Mail, Menu, Phone, Search, ShieldCheck, Sparkles, ShoppingBag, Truck, User, X } from 'lucide-react';
import { CONTACT, POLICIES } from '../lib/policies';

function TikTokIcon() {
  return <svg viewBox="0 0 24 24" className="size-4 fill-current" aria-hidden><path d="M16.6 5.8A4.3 4.3 0 0 1 15.5 3h-3.1v12.4a2.6 2.6 0 1 1-2.6-2.6c.3 0 .5 0 .8.1V9.7a5.7 5.7 0 1 0 4.9 5.7V9.1a7.3 7.3 0 0 0 4.3 1.4V7.4a4.3 4.3 0 0 1-3.2-1.6Z" /></svg>;
}
import { loginWithRedirect } from 'zitejs/auth';
import { Button } from '@project/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@project/components/ui/dialog';
import { useCart } from '../lib/cart';
import { profileQuery } from '../lib/queries';
import { saveMyProfile } from '../lib/shop.functions';
import { Logo } from './Logo';

const ANNOUNCEMENTS = [
  'Freeship đơn từ 340.000đ · Bao ship trọn bộ Set Tiêu chuẩn & Set Quà tặng · Tặng thẻ phối màu mọi đơn',
  'Nâng cấp makeup chuẩn sắc: Set Tiêu chuẩn & Quà tặng kèm cọ 6 món · Quà tặng có thiệp viết tay riêng',
  'Chưa biết hợp tông nào? Chơi quiz 7 câu chốt ngay set Spring / Autumn / Summer / Winter chỉ trong 60 giây',
  'Giảm ngay đến 35.000đ theo gói · Đơn từ 340.000đ tự động freeship (áp dụng mọi Set Tiêu chuẩn 359k & Set Quà tặng)',
];

const NAV = [
  { to: '/', label: 'Trang chủ' },
  { to: '/quiz', label: 'Test Personal Color', highlight: true },
  { to: '/kham-pha', label: 'Khám phá' },
  { to: '/deal-hot', label: 'Deal hot' },
  { to: '/goc-phoi-mau', label: 'Góc phối màu' },
  { to: '/danh-muc', label: 'Danh mục sản phẩm' },
  { to: '/tra-cuu', label: 'Tra cứu đơn hàng' },
] as const;

function AnnouncementBar() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI(v => (v + 1) % ANNOUNCEMENTS.length), 9000);
    return () => clearInterval(t);
  }, [i]);
  const go = (d: number) => setI(v => (v + d + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length);
  return (
    <div className="bg-primary text-primary-foreground text-xs sm:text-sm">
      <div className="container mx-auto px-2 flex items-center gap-2 py-2">
        <button aria-label="Trước" onClick={() => go(-1)} className="p-1 rounded-full hover:bg-white/20"><ChevronLeft className="size-4" /></button>
        <div className="flex-1 min-w-0 overflow-hidden text-center">
          <p key={i} className="announce-marquee inline-block whitespace-nowrap text-[10px] sm:text-xs font-medium">{ANNOUNCEMENTS[i]}</p>
        </div>
        <button aria-label="Sau" onClick={() => go(1)} className="p-1 rounded-full hover:bg-white/20"><ChevronRight className="size-4" /></button>
      </div>
    </div>
  );
}

function SearchBox({ className = '' }: { className?: string }) {
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  return (
    <form className={className} onSubmit={e => { e.preventDefault(); if (q.trim()) navigate({ to: '/tim-kiem', search: { q: q.trim() } }); }}>
      <div className="relative">
      <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
      <input value={q} onChange={e => setQ(e.target.value)} placeholder="Tìm set, mùa, nhu cầu… vd: daily dưới 400k Spring Warm son bóng"
        className="w-full h-10 rounded-full border border-input bg-muted/60 pl-9 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:bg-background" />
      </div>
    </form>
  );
}

function Header() {
  const { count } = useCart();
  const { user } = useRouteContext({ from: '__root__' });
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-background/90 backdrop-blur border-b border-border">
      <div className="container mx-auto px-4 flex items-center gap-4 h-16">
        <button className="lg:hidden" onClick={() => setOpen(!open)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
        <Logo />
        <SearchBox className="hidden md:block flex-1 max-w-xl" />
        <div className="ml-auto flex items-center gap-1">
          {user ? (
            <Button asChild variant="ghost" size="sm"><Link to="/tai-khoan"><User className="size-4" /><span className="hidden sm:inline">Tài khoản</span></Link></Button>
          ) : (
            <Button variant="ghost" size="sm" onClick={() => loginWithRedirect()}><User className="size-4" /><span className="hidden sm:inline">Tài khoản</span></Button>
          )}
          <Button asChild variant="ghost" size="sm" className="relative">
            <Link to="/gio-hang"><ShoppingBag className="size-4" /><span className="hidden sm:inline">Giỏ hàng</span>
              {count > 0 && <span className="absolute -top-1 left-5 min-w-5 h-5 px-1 rounded-full bg-primary text-primary-foreground text-[11px] font-bold grid place-items-center">{count}</span>}
            </Link>
          </Button>
        </div>
      </div>
      <SearchBox className="md:hidden px-4 pb-3" />
      <nav className={`${open ? 'block' : 'hidden'} lg:block border-t border-border`}>
        <ul className="container mx-auto px-4 flex flex-col lg:flex-row lg:gap-1 py-2">
          {NAV.map(n => (
            <li key={n.to}>
              {'highlight' in n ? (
                <Link to={n.to} onClick={() => setOpen(false)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-full text-sm font-semibold text-primary hover:bg-primary/10 lg:border lg:border-primary/30"
                  activeProps={{ className: '!bg-primary !text-primary-foreground' }}>
                  <Sparkles className="size-4" />{n.label}
                </Link>
              ) : (
                <Link to={n.to} onClick={() => setOpen(false)} activeOptions={{ exact: n.to === '/' }}
                  className="block px-3 py-2 rounded-full text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted"
                  activeProps={{ className: '!text-primary bg-muted' }}>{n.label}</Link>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

function QuizPrompt() {
  const { user } = useRouteContext({ from: '__root__' });
  const { data } = useQuery({ ...profileQuery, enabled: !!user });
  const qc = useQueryClient();
  const navigate = useNavigate();
  const [dismissed, setDismissed] = useState(false);
  const open = !!data && !data.quizPrompted && !data.personalColor && !dismissed;
  const mark = async () => { setDismissed(true); await saveMyProfile({ data: { quizPrompted: true } }); qc.invalidateQueries({ queryKey: ['customerProfiles'] }); };
  return (
    <Dialog open={open} onOpenChange={o => { if (!o) mark(); }}>
      <DialogContent className="sm:max-w-md text-center">
        <DialogHeader>
          <div className="mx-auto mb-2"><Logo compact /></div>
          <DialogTitle className="font-display text-2xl text-center">Chào bạn mới của Litibox!</DialogTitle>
          <DialogDescription className="text-center">Làm quiz 7 câu (60 giây) để biết Personal Color của bạn — kết quả sẽ tự lưu vào Hồ sơ màu sắc.</DialogDescription>
        </DialogHeader>
        <div className="flex gap-3 justify-center pt-2">
          <Button variant="outline" onClick={mark}>Bỏ qua</Button>
          <Button onClick={() => { mark(); navigate({ to: '/quiz' }); }}>Test</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function FooterHeading({ children }: { children: ReactNode }) {
  return <p className="font-semibold text-foreground mb-3 uppercase tracking-wide text-xs">{children}</p>;
}

function Footer() {
  const social = 'flex items-center gap-2.5 text-muted-foreground hover:text-primary transition';
  return (
    <footer className="mt-20 border-t border-border bg-secondary/40">
      <div className="container mx-auto px-4 py-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr,1fr,1.1fr,1fr] text-sm">
        {/* Cột 1 — Litibox */}
        <div className="space-y-3">
          <Logo />
          <p className="text-muted-foreground leading-relaxed">
            Bộ set mỹ phẩm phối sẵn theo 4 mùa Personal Color (Spring Warm, Autumn Warm, Summer Cool, Winter Cool) với 3 gói Mini, Tiêu chuẩn và Quà tặng.
          </p>
        </div>

        {/* Cột 2 — Thông tin & Chính sách */}
        <div>
          <FooterHeading>Thông tin & Chính sách</FooterHeading>
          <ul className="space-y-2">
            {POLICIES.map(p => (
              <li key={p.slug}>
                <Link to="/chinh-sach/$slug" params={{ slug: p.slug }} className="text-muted-foreground hover:text-primary transition">{p.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Cột 3 — Hỗ trợ & Giao hàng */}
        <div>
          <FooterHeading>Hỗ trợ & Giao hàng</FooterHeading>
          <ul className="space-y-2.5 text-muted-foreground">
            <li className="flex items-center gap-2.5"><Phone className="size-4 shrink-0" />Hotline: <b className="text-foreground">{CONTACT.phone}</b></li>
            <li className="flex items-center gap-2.5 break-all"><Mail className="size-4 shrink-0" />{CONTACT.email}</li>
            <li className="flex items-center gap-2.5"><Clock className="size-4 shrink-0" />{CONTACT.hours}</li>
            <li className="flex items-start gap-2.5"><Truck className="size-4 shrink-0 mt-0.5" />
              <span>Giao hàng nhanh – GHN, dự kiến giao sau 5 ngày kể từ ngày đặt. <b className="text-foreground">Freeship từ 340.000đ.</b></span>
            </li>
          </ul>
        </div>

        {/* Cột 4 — Gian hàng & Kết nối */}
        <div>
          <FooterHeading>Gian hàng & Kết nối</FooterHeading>
          <ul className="space-y-2.5">
            <li><a href={CONTACT.tiktok} target="_blank" rel="noreferrer" className={social}><TikTokIcon />TikTok Shop & TikTok</a></li>
            ```tsx
<li>
  <a
    href="https://vn.shp.ee/oe7Y27p2"
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-2.5 text-muted-foreground hover:text-primary transition-colors"
  >
    <ShoppingBag className="size-4" />
    Shopee
  </a>
</li>
```
            <li><a href={CONTACT.facebook} target="_blank" rel="noreferrer" className={social}><Facebook className="size-4" />Facebook</a></li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 pb-8">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 rounded-2xl bg-primary/10 border border-primary/20 px-5 py-3.5 text-center">
          <ShieldCheck className="size-5 text-primary shrink-0" />
          <p className="text-sm sm:text-[15px] text-primary">
            <b>Cam kết chất lượng:</b> 100% Mỹ phẩm chính hãng
            <span className="hidden sm:inline mx-2 opacity-50">·</span><br className="sm:hidden" />
            Hoàn tiền <b>200%</b> nếu phát hiện hàng giả
          </p>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-center gap-x-2 gap-y-1 text-xs text-muted-foreground text-center">
          <span>© 2026 · Litibox — Set Makeup Theo Personal Color</span>
          <span className="hidden sm:inline">·</span>
          <Link to="/chinh-sach/$slug" params={{ slug: 'bao-mat' }} className="hover:text-primary">Chính sách bảo mật</Link>
          <span>·</span>
          <Link to="/chinh-sach/$slug" params={{ slug: 'dieu-khoan' }} className="hover:text-primary">Điều khoản dịch vụ</Link>
        </div>
      </div>
    </footer>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <AnnouncementBar />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <QuizPrompt />
      <ChatWidget />
    </div>
  );
}
