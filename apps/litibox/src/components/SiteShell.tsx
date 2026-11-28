import { useEffect, useState, type ReactNode } from 'react';
import { Link, useNavigate, useRouteContext } from '@tanstack/react-router';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { ChevronLeft, ChevronRight, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { loginWithRedirect } from 'zitejs/auth';
import { Button } from '@project/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@project/components/ui/dialog';
import { useCart } from '../lib/cart';
import { profileQuery } from '../lib/queries';
import { saveMyProfile } from '../lib/shop.functions';
import { Logo } from './Logo';

const ANNOUNCEMENTS = [
  'Freeship đơn từ 340.000đ · Bao ship trọn bộ Set Tiêu chuẩn & Set Quà tặng · Tặng thẻ phối màu mọi đơn',
  'Nâng cấp makeup chuẩn sắc: Set Tiêu chuẩn & Quà tặng kèm cọ 13 món · Quà tặng có thiệp viết tay riêng',
  'Chưa biết hợp tông nào? Chơi quiz 7 câu chốt ngay set Spring / Autumn / Summer / Winter chỉ trong 60 giây',
  'Giảm ngay đến 35.000đ theo gói · Đơn từ 340.000đ tự động freeship (áp dụng mọi Set Tiêu chuẩn 344k & Set Quà tặng)',
];

const NAV = [
  { to: '/', label: 'Trang chủ' },
  { to: '/kham-pha', label: 'Khám phá' },
  { to: '/deal-hot', label: 'Deal hot' },
  { to: '/goc-phoi-mau', label: 'Góc phối màu' },
  { to: '/danh-muc', label: 'Danh mục sản phẩm' },
  { to: '/tra-cuu', label: 'Tra cứu đơn hàng' },
] as const;

function AnnouncementBar() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI(v => (v + 1) % ANNOUNCEMENTS.length), 5000);
    return () => clearInterval(t);
  }, [i]);
  const go = (d: number) => setI(v => (v + d + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length);
  return (
    <div className="bg-primary text-primary-foreground text-xs sm:text-sm">
      <div className="container mx-auto px-2 flex items-center gap-2 py-2">
        <button aria-label="Trước" onClick={() => go(-1)} className="p-1 rounded-full hover:bg-white/20"><ChevronLeft className="size-4" /></button>
        <p key={i} className="flex-1 text-center font-medium animate-in fade-in slide-in-from-bottom-1 duration-500">{ANNOUNCEMENTS[i]}</p>
        <button aria-label="Sau" onClick={() => go(1)} className="p-1 rounded-full hover:bg-white/20"><ChevronRight className="size-4" /></button>
      </div>
    </div>
  );
}

function SearchBox({ className = '' }: { className?: string }) {
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  return (
    <form className={`relative ${className}`} onSubmit={e => { e.preventDefault(); if (q.trim()) navigate({ to: '/tim-kiem', search: { q: q.trim() } }); }}>
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
      <input value={q} onChange={e => setQ(e.target.value)} placeholder="Tìm set, mùa, nhu cầu… vd: daily dưới 400k Spring Warm son bóng"
        className="w-full h-10 rounded-full border border-input bg-muted/60 pl-9 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring focus:bg-background" />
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
              <Link to={n.to} onClick={() => setOpen(false)} activeOptions={{ exact: n.to === '/' }}
                className="block px-3 py-2 rounded-full text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted"
                activeProps={{ className: '!text-primary bg-muted' }}>{n.label}</Link>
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

function Footer() {
  return (
    <footer className="mt-20 border-t border-border bg-secondary/40">
      <div className="container mx-auto px-4 py-10 grid gap-8 sm:grid-cols-3 text-sm">
        <div className="space-y-2"><Logo /><p className="text-muted-foreground">Set mỹ phẩm phối sẵn theo Personal Color — chuẩn tông, sẵn sàng cho mọi dịp.</p></div>
        <div className="space-y-1"><p className="font-semibold mb-2">Mua sắm</p>
          <Link to="/danh-muc" className="block text-muted-foreground hover:text-primary">Tất cả sản phẩm</Link>
          <Link to="/quiz" className="block text-muted-foreground hover:text-primary">Quiz Personal Color</Link>
          <Link to="/tra-cuu" className="block text-muted-foreground hover:text-primary">Tra cứu đơn hàng</Link></div>
        <div className="space-y-1 text-muted-foreground"><p className="font-semibold mb-2 text-foreground">Chính sách</p>
          <p>Freeship đơn từ 340.000đ</p><p>Tặng thẻ phối màu mọi đơn</p><p>Giao hàng nhanh GHN · 5 ngày</p></div>
      </div>
      <p className="text-center text-xs text-muted-foreground pb-6">© {new Date().getFullYear()} Litibox</p>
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
    </div>
  );
}
