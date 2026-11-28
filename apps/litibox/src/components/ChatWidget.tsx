import { useEffect, useRef, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import { MessageCircle, Send, Sparkles, X } from 'lucide-react';
import { Button } from '@project/components/ui/button';
import { Input } from '@project/components/ui/input';
import { Markdown } from '@project/components/markdown';
import { askLiti } from '../lib/shop.functions';

type Msg = { role: 'user' | 'ai'; text: string };
const GREETING: Msg = { role: 'ai', text: 'Chào bạn 💕 Liti đây!\n\nBạn thuộc **Personal Color** nào nhỉ? (Spring Warm, Autumn Warm, Summer Cool hay Winter Cool)' };

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([GREETING]);
  const [text, setText] = useState('');
  const endRef = useRef<HTMLDivElement>(null);
  const ask = useMutation({
    mutationFn: (history: Msg[]) => askLiti({ data: { messages: history.slice(-12) } }),
    onSuccess: r => setMsgs(m => [...m, { role: 'ai', text: r.reply }]),
    onError: e => setMsgs(m => [...m, { role: 'ai', text: e.message || 'Có lỗi xảy ra, bạn thử lại nhé!' }]),
  });
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [msgs, ask.isPending, open]);

  const send = () => {
    const q = text.trim();
    if (!q || ask.isPending) return;
    const next = [...msgs, { role: 'user' as const, text: q }];
    setMsgs(next);
    setText('');
    ask.mutate(next.filter(m => m !== GREETING));
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3">
      {open && (
        <div className="w-[calc(100vw-2rem)] sm:w-96 h-[70vh] max-h-[560px] rounded-3xl border border-border bg-card shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-4">
          <div className="bg-primary text-primary-foreground px-4 py-3 flex items-center gap-2">
            <Sparkles className="size-5" />
            <div className="flex-1"><p className="font-semibold leading-tight">Liti · Tư vấn màu AI</p><p className="text-xs opacity-80">Gợi ý set hợp Personal Color của bạn</p></div>
            <button aria-label="Đóng" onClick={() => setOpen(false)} className="p-1 rounded-full hover:bg-white/20"><X className="size-5" /></button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/40">
            {msgs.map((m, i) => (
              <div key={i} className={m.role === 'user' ? 'flex justify-end' : 'flex'}>
                {m.role === 'user'
                  ? <p className="max-w-[85%] whitespace-pre-wrap rounded-2xl rounded-br-sm bg-primary text-primary-foreground px-4 py-2.5 text-[15px] leading-relaxed">{m.text}</p>
                  : <div className="flex items-end gap-2 max-w-[92%]">
                      <span className="shrink-0 size-7 rounded-full bg-primary/15 text-primary grid place-items-center"><Sparkles className="size-3.5" /></span>
                      <div className="rounded-2xl rounded-bl-sm bg-background border border-border shadow-sm px-4 py-3">
                        <Markdown className="prose-sm text-[14.5px] leading-relaxed text-foreground prose-p:my-2 first:prose-p:mt-0 prose-ul:my-2 prose-ul:pl-4 prose-li:my-1 prose-li:marker:text-primary prose-strong:text-primary prose-strong:font-semibold">{m.text}</Markdown>
                      </div>
                    </div>}
              </div>
            ))}
            {ask.isPending && <p className="bg-muted rounded-2xl rounded-bl-sm px-3 py-2 text-sm w-fit animate-pulse">Liti đang soạn…</p>}
            <div ref={endRef} />
          </div>
          <form onSubmit={e => { e.preventDefault(); send(); }} className="p-3 border-t border-border flex gap-2">
            <Input value={text} onChange={e => setText(e.target.value)} placeholder="Hỏi Liti về màu son, set quà…" maxLength={1000} />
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
