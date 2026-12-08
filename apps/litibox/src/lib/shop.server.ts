import { zite } from 'zitejs/db';
import type { LineItem } from './products';

export async function findProfile(userId: string) {
  return zite.customerProfiles.findOne({ filters: { user: userId } });
}

interface OrderRow {
  id: string; orderCode?: string; status?: string; items?: string; subtotal?: number; discount?: number;
  shippingFee?: number; total?: number; paymentMethod?: string; paymentStatus?: string;
paymentReference?: string;
transactionId?: string;
paidAt?: string; shippingCarrier?: string; estimatedDelivery?: string;
  recipientName?: string; recipientPhone?: string; recipientAddress?: string; giftMessage?: string; returnReason?: string; createdAt?: string;
}

/** Khách thấy tên trạng thái thân thiện hơn tên nội bộ của shop. */
export const customerStatus = (s?: string) => (s === 'Chờ shop duyệt' ? 'Shop đang xác nhận' : s ?? 'Chờ xác nhận');

export function toOrderView(o: OrderRow) {
  let items: LineItem[] = [];
  try { items = JSON.parse(o.items || '[]'); } catch { items = []; }
  return {
    id: o.id, orderCode: o.orderCode ?? '', status: customerStatus(o.status), items,
    subtotal: o.subtotal ?? 0, discount: o.discount ?? 0, shippingFee: o.shippingFee ?? 0, total: o.total ?? 0,
    paymentMethod: o.paymentMethod ?? 'Tiền mặt', paymentStatus: o.paymentStatus ?? 'Chưa thanh toán',
paymentReference: o.paymentReference ?? '',
transactionId: o.transactionId ?? '',
paidAt: o.paidAt ?? '', shippingCarrier: o.shippingCarrier ?? 'Giao hàng nhanh - GHN',
    estimatedDelivery: o.estimatedDelivery ?? '', recipientName: o.recipientName ?? '', recipientPhone: o.recipientPhone ?? '',
    recipientAddress: o.recipientAddress ?? '', giftMessage: o.giftMessage ?? '', returnReason: o.returnReason ?? '', createdAt: o.createdAt ?? '',
  };
}

export type OrderView = ReturnType<typeof toOrderView>;
