import { useMutation, useQueryClient, useSuspenseQuery } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Phone } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@project/components/ui/select';
import { listSupport, SUPPORT_STATUSES, updateSupport } from '../lib/admin.functions';
import { supportQuery } from '../lib/queries';
import { fmtDate, StatusPill } from '../lib/format';

type Req = Awaited<ReturnType<typeof listSupport>>[number];
type St = (typeof SUPPORT_STATUSES)[number];

export function SupportPanel() {
  const { data } = useSuspenseQuery(supportQuery);
  if (!data.length) return <p className="text-center text-muted-foreground py-10">Chưa có khách nào nhờ liên hệ.</p>;
  return <div className="grid gap-3 md:grid-cols-2">{data.map(r => <SupportCard key={r.id} r={r} />)}</div>;
}

function SupportCard({ r }: { r: Req }) {
  const qc = useQueryClient();
  const m = useMutation({
    mutationFn: (status: St) => updateSupport({ data: { id: r.id, status } }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['supportRequests'] }),
    onError: e => toast.error(e.message),
  });
  const status = m.isPending && m.variables ? m.variables : r.status;
  return (
    <article className="rounded-xl border border-border bg-card p-4 space-y-2">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-semibold">{r.contactName}</h3>
          <a href={`tel:${r.contactPhone}`} className="text-sm text-primary inline-flex items-center gap-1"><Phone className="size-3.5" aria-hidden />{r.contactPhone}</a>
        </div>
        <StatusPill status={status} />
      </div>
      <p className="text-sm">{r.question}</p>
      {r.conversation && (
        <details className="text-xs text-muted-foreground">
          <summary className="cursor-pointer">Xem đoạn chat với Liti</summary>
          <p className="whitespace-pre-wrap mt-1">{r.conversation}</p>
        </details>
      )}
      <div className="flex items-center justify-between pt-1">
        <span className="text-xs text-muted-foreground">{fmtDate(r.createdAt)}</span>
        <Select value={status} onValueChange={v => m.mutate(v as St)}>
          <SelectTrigger className="w-36 h-8" aria-label="Trạng thái yêu cầu"><SelectValue /></SelectTrigger>
          <SelectContent>{SUPPORT_STATUSES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
        </Select>
      </div>
    </article>
  );
}
