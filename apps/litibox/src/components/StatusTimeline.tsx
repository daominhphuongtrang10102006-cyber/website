import { Check } from 'lucide-react';

const FLOW = ['Chờ xác nhận', 'Shop đang xác nhận', 'Đang đóng gói', 'Đang giao', 'Đã giao'];

export function StatusTimeline({ status }: { status: string }) {
  if (status === 'Đã huỷ' || status === 'Đổi trả') {
    return <div className="rounded-xl bg-muted p-3 text-sm font-semibold text-center">{status === 'Đã huỷ' ? 'Đơn hàng đã huỷ' : 'Đơn đang xử lý đổi trả'}</div>;
  }
  const idx = FLOW.indexOf(status);
  return (
    <div className="flex items-center">
      {FLOW.map((s, i) => (
        <div key={s} className="flex-1 flex flex-col items-center relative">
          {i > 0 && <div className={`absolute top-3.5 right-1/2 w-full h-0.5 ${i <= idx ? 'bg-primary' : 'bg-border'}`} />}
          <div className={`relative size-7 rounded-full grid place-items-center text-xs font-bold ${i <= idx ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>{i < idx ? <Check className="size-4" /> : i + 1}</div>
          <p className="text-[11px] mt-1 text-center">{s}</p>
        </div>
      ))}
    </div>
  );
}
