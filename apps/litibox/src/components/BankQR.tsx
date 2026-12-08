import { Copy } from 'lucide-react';
import { toast } from 'sonner';
import { vnd } from '../lib/products';

/** Tài khoản nhận tiền của shop. BANK_ID là mã ngân hàng theo VietQR (vd: VCB, MB, TCB, ACB, ICB, BIDV, VPB, TPB). */
export const BANK = {
  BANK_ID: 'MB',
  BANK_NAME: 'MB Bank',
  ACCOUNT_NO: '0819355459',
  ACCOUNT_NAME: 'DANH THI TU MINH',
};

export function BankQR({ amount, orderCode }: { amount: number; orderCode: string }) {
  const note = `LITIBOX ${orderCode}`;
  if (!BANK.BANK_ID || !BANK.ACCOUNT_NO) {
    return <p className="text-sm text-muted-foreground">Shop đang cập nhật thông tin chuyển khoản, vui lòng liên hệ hotline 0374108645.</p>;
  }
  const src = `https://img.vietqr.io/image/${BANK.BANK_ID}-${BANK.ACCOUNT_NO}-compact2.png?amount=${Math.round(amount)}&addInfo=${encodeURIComponent(note)}&accountName=${encodeURIComponent(BANK.ACCOUNT_NAME)}`;
  const copy = (v: string) => { navigator.clipboard.writeText(v); toast.success('Đã sao chép'); };
  const row = (l: string, v: string, c = false) => (
    <p className="flex justify-between gap-2"><span className="text-muted-foreground">{l}</span>
      <span className="font-semibold text-right flex items-center gap-1">{v}{c && <button aria-label="Sao chép" onClick={() => copy(v)} className="text-primary"><Copy className="size-3.5" /></button>}</span></p>
  );
  return (
    <div className="grid sm:grid-cols-[220px_1fr] gap-5 items-center">
      <img src={src} alt="Mã QR chuyển khoản" className="w-full max-w-[220px] mx-auto rounded-2xl border border-border bg-white" />
      <div className="space-y-2 text-sm">
        <p className="font-semibold">Quét mã bằng app ngân hàng, số tiền và nội dung đã điền sẵn</p>
        {row('Ngân hàng', BANK.BANK_NAME || BANK.BANK_ID)}
        {row('Số tài khoản', BANK.ACCOUNT_NO, true)}
        {row('Chủ tài khoản', BANK.ACCOUNT_NAME)}
        {row('Số tiền', vnd(amount))}
        {row('Nội dung', note, true)}
        <p className="text-xs text-muted-foreground">Shop sẽ kiểm tra và xác nhận đơn sau khi nhận được tiền.</p>
      </div>
    </div>
  );
}
