import { useEffect, useRef, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useRouteContext } from '@tanstack/react-router';
import { toast } from 'sonner';
import { CheckCircle2, Headset, Mail, MessageCircle, Phone, RotateCcw, Send, Sparkles, X } from 'lucide-react';
import { Button } from '@project/components/ui/button';
import { Input } from '@project/components/ui/input';
import { Textarea } from '@project/components/ui/textarea';
import { Markdown } from '@project/components/markdown';
import { Link, useNavigate } from '@tanstack/react-router';
import { Eye, ShoppingBag, Zap } from 'lucide-react';
import { loginWithRedirect } from 'zitejs/auth';
import { askLiti, createOrder, requestSeller } from '../lib/shop.functions';
import { useCart } from '../lib/cart';
import { useMyColor } from '../lib/useMyColor';
import { PriceTag, SetVisual } from './Product';
import { PRODUCTS, type Product } from '../lib/products';

const nz = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
const NOT_TESTED_RE = /chua (test|lam|biet|thu|kiem tra|xac dinh)|khong biet .*(mua|tong|personal|mau)|test (o|cho) dau|lam sao .*test|muon test/;
const TYPE_KW: Record<string, RegExp> = { 'Mini': /\bmini\b/, 'Tiêu chuẩn': /tieu chuan/, 'Quà tặng': /qua tang/ };
const SEASON_ALIASES: Record<string, string[]> = {
  'Spring Warm': ['spring', 'xuan'], 'Autumn Warm': ['autumn', 'thu am', 'mua thu'],
  'Summer Cool': ['summer', 'ha mat', 'mua ha'], 'Winter Cool': ['winter', 'dong lanh', 'mua dong'],
};
const seasonsIn = (s: string) => Object.keys(SEASON_ALIASES).filter(k => SEASON_ALIASES[k].some(a => s.includes(a)));
/** Sets named in a reply. A line naming a set line without a season uses the season
 *  from elsewhere in the reply, then the conversation, then the customer's own color. */
function mentionedProducts(text: string, fallback?: string | null): Product[] {
  const all = nz(text);
  const ctx = seasonsIn(all)[0] ?? fallback ?? null;
  const found: Product[] = [];
  for (const l of all.split(/\n|\.\s/)) {
    for (const [type, re] of Object.entries(TYPE_KW)) {
      if (!re.test(l)) continue;
      const ss = seasonsIn(l);
      for (const s of ss.length ? ss : ctx ? [ctx] : []) {
        const p = PRODUCTS.find(x => x.type === type && x.season === s);
        if (p && !found.includes(p)) found.push(p);
      }
    }
  }
  return found.slice(0, 4);
}

function ChatProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const { user } = useRouteContext({ from: '__root__' });
  const navigate = useNavigate();
  const buy = useMutation({
    mutationFn: () => createOrder({ data: { items: [{ productId: product.id, qty: 1 }] } }),
    onSuccess: r => navigate({ to: '/don-hang/$id', params: { id: r.id } }),
    onError: e => toast.error(e.message),
  });
  return (
    <div className="rounded-2xl border border-border bg-background p-3 shadow-sm space-y-2.5">
      <Link to="/san-pham/$slug" params={{ slug: product.slug }} className="flex gap-3 group">
        <SetVisual product={product} className="w-16 shrink-0 rounded-xl" />
        <div className="min-w-0">
          <p className="font-semibold text-sm leading-snug group-hover:text-primary">{product.name}</p>
          <p className="text-xs text-muted-foreground line-clamp-2 mt-0.5">{product.components.map(c => c.shade).filter(Boolean).join(' · ')}</p>
        </div>
      </Link>
      <PriceTag product={product} />
      <div className="grid grid-cols-2 gap-2">
        <Button asChild size="sm" variant="outline" className="rounded-full col-span-2">
          <Link to="/san-pham/$slug" params={{ slug: product.slug }}><Eye className="size-4" />Xem chi tiết</Link>
        </Button>
        <Button size="sm" className="rounded-full" onClick={() => { add(product.id); toast.success(`Đã thêm ${product.name} vào giỏ`); }}>
          <ShoppingBag className="size-4" />Thêm vào giỏ
        </Button>
        <Button size="sm" variant="outline" className="rounded-full" disabled={buy.isPending} onClick={() => (user ? buy.mutate() : loginWithRedirect())}>
          <Zap className="size-4" />{buy.isPending ? 'Đang tạo…' : 'Mua ngay'}
        </Button>
      </div>
    </div>
  );
}

function ProductLinks({ items }: { items: Product[] }) {
  if (!items.length) return null;
  return (
    <div className={items.length > 1 ? 'pl-9 -mr-4 pr-4 flex gap-2 overflow-x-auto snap-x pb-1' : 'pl-9 max-w-[92%]'}>
      {items.map(p => (
        <div key={p.id} className={items.length > 1 ? 'w-[250px] shrink-0 snap-start' : ''}>
          <ChatProductCard product={p} />
        </div>
      ))}
    </div>
  );
}

type Msg = { role: 'user' | 'ai'; text: string; suggestions?: string[]; handoff?: boolean };

const HOTLINE = '0374108645';
const EMAIL = 'litibox123@gmail.com';
const HANDOFF_RE = /\[\[\s*chuy[ểe]n\s*ng[ưu][ờo]i\s*b[áa]n\s*\]\]/i;
const SELLER_MSG: Msg = {
  role: 'ai',
  text: 'Okie, Liti kết nối bạn với chị chủ shop liền nha 💁‍♀️ Bạn chọn cách tiện nhất bên dưới nhé!',
  handoff: true,
};

const STARTERS = [
  '💄 Set makeup daily dưới 300 ngàn',
  '💼 Set đi học, đi làm dưới 350 ngàn',
  '🎁 Quà tặng bạn gái dưới 500 ngàn',
  '🤔 Mình chưa biết Personal Color',
  '🌱 Mới tập makeup nên mua gì?',
  '🚚 Phí ship và freeship thế nào?',
  '👩‍💼 Nói chuyện với người bán',
];
const SELLER_CHIP = 'Nói chuyện với người bán';

const GREETING: Msg = {
  role: 'ai',
  text: 'Hii bạn 💕 Liti đây!\n\nBạn đang tìm set makeup cho mình hay muốn mua làm quà nè? Bấm thử một gợi ý bên dưới, hoặc cứ nhắn Liti thoải mái nha!',
  suggestions: STARTERS,
};

// The AI ends each reply with a line like: [[Gợi ý: a | b | c]]
const SUGGEST_RE = /\[\[\s*g[ợơo]i\s*[ýy]\s*:([^\]]*)\]\]/i;

function parseReply(raw: string): Msg {
  const match = raw.match(SUGGEST_RE);
  const suggestions = match
    ? match[1].split('|').map(s => s.trim().replace(/^["“]|["”]$/g, '')).filter(Boolean).slice(0, 4)
    : [];
  const handoff = HANDOFF_RE.test(raw);
  const text = raw.replace(SUGGEST_RE, '').replace(HANDOFF_RE, '')
    .split('\n').filter(l => !/m[ớo]i t[ậa]p|h[ộo]p c[ọo]|t[áa]n m[àa]u t[ừu] t[ừu]/i.test(l))
    // put each suggested set on its own line
    .join('\n').replace(/([.!?:;,])[ \t]+(?=\**Set (?:Mini|Tiêu chuẩn|Quà tặng))/g, '$1\n- ')
    // every set line becomes an indented bullet, separated from the intro by a blank line
    .split('\n').map(l => {
      const t = l.trim();
      return /^([-•*]\s*|\d+[.)]\s*)?\**Set (Mini|Tiêu chuẩn|Quà tặng)/.test(t) ? '- ' + t.replace(/^([-•*]|\d+[.)])\s*/, '') : l;
    }).join('\n').replace(/([^\n])\n(- )/, '$1\n\n$2').trim();
  return { role: 'ai', text, suggestions: suggestions.length ? suggestions : undefined, handoff };
}

function SellerCard({ history }: { history: Msg[] }) {
  const { user } = useRouteContext({ from: '__root__' });
  const lastQuestion = [...history].reverse().find(m => m.role === 'user')?.text ?? '';
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState(user?.name ?? '');
  const [phone, setPhone] = useState('');
  const [question, setQuestion] = useState(lastQuestion);
  const submit = useMutation({
    mutationFn: () => requestSeller({
      data: {
        name, phone, question,
        messages: history.filter(m => m !== GREETING && m !== SELLER_MSG).slice(-30).map(m => ({ role: m.role, text: m.text.slice(0, 2000) })),
      },
    }),
    onError: e => toast.error(e.message || 'Chưa gửi được, bạn thử lại nha!'),
  });

  const link = 'flex flex-col items-center gap-1 rounded-xl border border-border bg-background px-2 py-2.5 text-xs font-medium hover:border-primary hover:text-primary transition';

  return (
    <div className="ml-9 rounded-2xl border border-primary/30 bg-primary/5 p-3 space-y-3">
      <p className="text-xs font-semibold text-primary flex items-center gap-1.5"><Headset className="size-3.5" /> Liên hệ người bán · 7:00–22:00 hằng ngày</p>
      <div className="grid grid-cols-3 gap-2">
        <a href={`tel:${HOTLINE}`} className={link}><Phone className="size-4" />Gọi ngay</a>
        <a href={`https://zalo.me/${HOTLINE}`} target="_blank" rel="noopener noreferrer" className={link}><MessageCircle className="size-4" />Zalo</a>
        <a href={`mailto:${EMAIL}?subject=${encodeURIComponent('Hỏi Litibox')}&body=${encodeURIComponent(lastQuestion)}`} className={link}><Mail className="size-4" />Email</a>
      </div>

      {submit.isSuccess ? (
        <p className="flex items-start gap-2 rounded-xl bg-background border border-border p-3 text-sm">
          <CheckCircle2 className="size-4 text-emerald-600 shrink-0 mt-0.5" />
          <span>Đã gửi cho shop rồi nha! Chị chủ shop sẽ gọi lại cho bạn qua số <b>{phone}</b> sớm nhất 💕</span>
        </p>
      ) : !showForm ? (
        <Button type="button" variant="outline" size="sm" className="w-full rounded-full" onClick={() => setShowForm(true)}>
          Để lại câu hỏi, shop gọi lại cho bạn
        </Button>
      ) : (
        <form onSubmit={e => { e.preventDefault(); submit.mutate(); }} className="space-y-2">
          <Input value={name} onChange={e => setName(e.target.value)} placeholder="Tên của bạn" maxLength={100} required />
          <Input value={phone} onChange={e => setPhone(e.target.value)} placeholder="Số điện thoại" inputMode="tel" maxLength={15} required />
          <Textarea value={question} onChange={e => setQuestion(e.target.value)} placeholder="Bạn cần shop hỗ trợ gì?" rows={3} maxLength={1000} required className="resize-none" />
          <Button type="submit" size="sm" className="w-full rounded-full" disabled={submit.isPending}>
            {submit.isPending ? 'Đang gửi…' : 'Gửi cho shop'}
          </Button>
          <p className="text-[11px] text-muted-foreground text-center">Shop sẽ xem cả đoạn chat này để hỗ trợ bạn nhanh hơn.</p>
        </form>
      )}
    </div>
  );
}

const stripEmoji = (s: string) => s.replace(/^[^\p{L}\p{N}]+/u, '').trim();

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([GREETING]);
  const [text, setText] = useState('');
  const endRef = useRef<HTMLDivElement>(null);
  const myColor = useMyColor();

  const ask = useMutation({
    mutationFn: (history: Msg[]) =>
      askLiti({ data: { season: myColor, messages: history.slice(-12).map(m => ({ role: m.role, text: m.text.slice(0, 1000) })) } }),
    onSuccess: r => setMsgs(m => [...m, parseReply(r.reply)]),
    onError: e => setMsgs(m => [...m, {
      role: 'ai',
      text: e.message || 'Ui, Liti bị lag xíu 😅 Bạn thử nhắn lại giúp Liti nha!',
      suggestions: ['Thử lại nhé'],
    }]),
  });

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs, ask.isPending, open]);

  const send = (raw: string) => {
    const q = stripEmoji(raw);
    if (!q || ask.isPending) return;
    // "Thử lại" resends the last question the customer asked
    if (q === 'Thử lại nhé') {
      const lastUser = [...msgs].reverse().find(m => m.role === 'user');
      if (!lastUser) return;
      const trimmed = msgs.slice(0, msgs.lastIndexOf(lastUser) + 1);
      setMsgs(trimmed);
      ask.mutate(trimmed.filter(m => m !== GREETING));
      return;
    }
    if (q === SELLER_CHIP) { connectSeller(); return; }
    const next = [...msgs, { role: 'user' as const, text: q }];
    setMsgs(next);
    setText('');
    ask.mutate(next.filter(m => m !== GREETING && m !== SELLER_MSG));
  };

  const connectSeller = () => {
    if (ask.isPending) return;
    setOpen(true);
    setMsgs(m => (m[m.length - 1] === SELLER_MSG ? m : [...m, { role: 'user', text: SELLER_CHIP }, SELLER_MSG]));
  };

  const reset = () => { setMsgs([GREETING]); setText(''); };
  const lastIndex = msgs.length - 1;
  // Show a set's card only the first time Liti suggests it in this conversation
  let convSeason: string | null = myColor;
  const cards = msgs.map(m => {
    const s = seasonsIn(nz(m.text))[0];
    if (m.role !== 'ai') { if (s) convSeason = s; return []; }
    const found = m === GREETING || m.handoff ? [] : mentionedProducts(m.text, convSeason);
    if (s) convSeason = s;
    return found;
  });

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-[calc(100vw-2rem)] sm:w-96 h-[75vh] max-h-[600px] rounded-3xl border border-border bg-card shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4">
          <div className="bg-primary text-primary-foreground px-4 py-3 flex items-center gap-2">
            <span className="relative size-9 rounded-full bg-white/20 grid place-items-center">
              <Sparkles className="size-5" />
              <span className="absolute bottom-0 right-0 size-2.5 rounded-full bg-emerald-400 ring-2 ring-primary" />
            </span>
            <div className="flex-1 min-w-0">
              <p className="font-semibold leading-tight">Litibox</p>
              <p className="text-xs opacity-80">Thường trả lời trong vài giây</p>
            </div>
            <button aria-label="Gặp người bán" title="Gặp người bán" onClick={connectSeller} className="flex items-center gap-1 rounded-full bg-white/15 hover:bg-white/25 px-2.5 py-1 text-xs font-medium">
              <Headset className="size-3.5" /><span className="hidden min-[380px]:inline">Người bán</span>
            </button>
            {msgs.length > 1 && (
              <button aria-label="Cuộc trò chuyện mới" title="Cuộc trò chuyện mới" onClick={reset} className="p-1.5 rounded-full hover:bg-white/20">
                <RotateCcw className="size-4" />
              </button>
            )}
            <button aria-label="Đóng" onClick={() => setOpen(false)} className="p-1 rounded-full hover:bg-white/20"><X className="size-5" /></button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/40">
            {msgs.map((m, i) => (
              <div key={i} className={m.role === 'user' ? 'flex justify-end' : 'flex flex-col gap-2'}>
                {m.role === 'user'
                  ? <p className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-sm bg-primary text-primary-foreground px-4 py-2.5 text-[15px] leading-relaxed">{m.text}</p>
                  : <>
                      <div className="flex items-end gap-2 max-w-[92%]">
                        <span className="shrink-0 size-7 rounded-full bg-primary/15 text-primary grid place-items-center"><Sparkles className="size-3.5" /></span>
                        <div className="rounded-2xl rounded-bl-sm bg-background border border-border shadow-sm px-4 py-3">
                          <Markdown className="prose-sm text-[14.5px] leading-relaxed text-foreground prose-p:my-2 first:prose-p:mt-0 prose-ul:my-2 prose-ul:pl-5 prose-ul:list-disc prose-li:my-1.5 prose-li:marker:text-primary prose-strong:text-primary prose-strong:font-semibold">{m.text}</Markdown>
                        </div>
                      </div>
                      <ProductLinks items={cards[i]} />
                      {(!myColor || NOT_TESTED_RE.test(nz(msgs[i - 1]?.role === 'user' ? msgs[i - 1].text : ''))) && i === lastIndex && !ask.isPending && !m.handoff && (
                        <Link to="/quiz" onClick={() => setOpen(false)} className="ml-9 flex items-center gap-3 rounded-2xl border border-primary/30 bg-primary/5 p-3 hover:bg-primary/10 transition max-w-[85%]">
                          <span className="size-9 shrink-0 rounded-full bg-primary text-primary-foreground grid place-items-center"><Sparkles className="size-4" /></span>
                          <span className="min-w-0">
                            <span className="block text-sm font-semibold text-primary">Test Personal Color miễn phí →</span>
                            <span className="block text-xs text-muted-foreground">7 câu, 1 phút để biết set nào hợp bạn nhất</span>
                          </span>
                        </Link>
                      )}
                      {m.handoff && <SellerCard history={msgs.slice(0, i + 1)} />}
                      {i === lastIndex && !ask.isPending && m.suggestions && (
                        <div className="pl-9">
                          <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground mb-1.5">Bạn có thể hỏi</p>
                          <div className="flex flex-wrap gap-1.5">
                            {m.suggestions.map(s => (
                              <button
                                key={s}
                                type="button"
                                onClick={() => send(s)}
                                className="text-left text-[13px] leading-snug rounded-full border border-primary/30 bg-background text-primary px-3 py-1.5 hover:bg-primary hover:text-primary-foreground hover:border-primary active:scale-95 transition"
                              >
                                {s}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </>}
              </div>
            ))}
            {ask.isPending && (
              <div className="flex items-end gap-2">
                <span className="shrink-0 size-7 rounded-full bg-primary/15 text-primary grid place-items-center"><Sparkles className="size-3.5" /></span>
                <div className="rounded-2xl rounded-bl-sm bg-background border border-border px-4 py-3 flex gap-1" aria-label="Liti đang soạn">
                  {[0, 150, 300].map(d => (
                    <span key={d} className="size-2 rounded-full bg-primary/60 animate-bounce" style={{ animationDelay: `${d}ms` }} />
                  ))}
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form onSubmit={e => { e.preventDefault(); send(text); }} className="p-3 border-t border-border flex gap-2">
            <Input value={text} onChange={e => setText(e.target.value)} placeholder="Nhắn Liti: màu son, set quà, ngân sách…" maxLength={1000} />
            <Button type="submit" size="icon" disabled={!text.trim() || ask.isPending}><Send className="size-4" /></Button>
          </form>
        </div>
      )}
      <Button size="lg" onClick={() => setOpen(o => !o)} className="rounded-full shadow-lg h-14 px-5 gap-2">
        {open ? <X className="size-5" /> : <MessageCircle className="size-5" />}
        <span className="hidden sm:inline">{open ? 'Đóng' : 'Hỏi Liti'}</span>
      </Button>
    </div>
  );
}
