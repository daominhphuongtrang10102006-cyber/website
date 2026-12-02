export const PRODUCT_NAMES: Record<string, string> = {
  p1: 'Set Mini · Spring Warm', p2: 'Set Mini · Autumn Warm', p3: 'Set Mini · Summer Cool', p4: 'Set Mini · Winter Cool',
  p5: 'Set Tiêu chuẩn · Spring Warm', p6: 'Set Tiêu chuẩn · Autumn Warm', p7: 'Set Tiêu chuẩn · Summer Cool', p8: 'Set Tiêu chuẩn · Winter Cool',
  p9: 'Set Quà tặng · Spring Warm', p10: 'Set Quà tặng · Autumn Warm', p11: 'Set Quà tặng · Summer Cool', p12: 'Set Quà tặng · Winter Cool',
  p13: 'Hộp cọ trang điểm 6 món mini',
};

export const vnd = (n: number) => n.toLocaleString('vi-VN') + 'đ';

const dtf = new Intl.DateTimeFormat('vi-VN', { timeZone: 'Asia/Ho_Chi_Minh', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
export const fmtDate = (s: string) => (s ? dtf.format(new Date(s)) : '—');

const STATUS_STYLE: Record<string, string> = {
  'Chờ xác nhận': 'bg-amber-100 text-amber-900',
  'Chờ shop duyệt': 'bg-orange-100 text-orange-900',
  'Đang đóng gói': 'bg-sky-100 text-sky-900',
  'Đang giao': 'bg-indigo-100 text-indigo-900',
  'Đã giao': 'bg-emerald-100 text-emerald-900',
  'Đổi trả': 'bg-orange-100 text-orange-900',
  'Đã huỷ': 'bg-muted text-muted-foreground',
  'Mới': 'bg-amber-100 text-amber-900',
  'Đang xử lý': 'bg-sky-100 text-sky-900',
  'Đã trả lời': 'bg-emerald-100 text-emerald-900',
};

export function StatusPill({ status }: { status: string }) {
  return <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap ${STATUS_STYLE[status] ?? 'bg-muted'}`}>{status}</span>;
}
