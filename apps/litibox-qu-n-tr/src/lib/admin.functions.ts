import { z } from 'zod';
import { signedInFn, ZiteError } from 'zitejs/start';
import { zite } from 'zitejs/db';

export const ORDER_STATUSES = ['Chờ xác nhận', 'Chờ shop duyệt', 'Đang đóng gói', 'Đang giao', 'Đã giao', 'Đổi trả', 'Đã huỷ'] as const;
export const SUPPORT_STATUSES = ['Mới', 'Đang xử lý', 'Đã trả lời'] as const;
const PAGE = 20;

export const getOrderStats = signedInFn({ method: 'GET', description: 'Số đơn theo trạng thái và doanh thu' })
  .handler(async () => {
    const [byStatus, totals] = await Promise.all([
      zite.sql({ query: `SELECT "status" AS status, COUNT(*) AS n FROM "Orders" GROUP BY "status"` }),
      zite.sql({
        query: `SELECT
          COALESCE(SUM("total") FILTER (WHERE "status" <> 'Đã huỷ'), 0) AS revenue,
          COALESCE(SUM("total") FILTER (WHERE "status" <> 'Đã huỷ' AND created_at >= date_trunc('month', now() AT TIME ZONE 'Asia/Ho_Chi_Minh') AT TIME ZONE 'Asia/Ho_Chi_Minh'), 0) AS "monthRevenue",
          COUNT(*) FILTER (WHERE created_at >= date_trunc('day', now() AT TIME ZONE 'Asia/Ho_Chi_Minh') AT TIME ZONE 'Asia/Ho_Chi_Minh') AS today
          FROM "Orders"`,
      }),
    ]);
    const counts: Record<string, number> = {};
    for (const r of byStatus.rows) counts[String(r.status ?? 'Chờ xác nhận')] = Number(r.n);
    const t = totals.rows[0] ?? {};
    return { counts, revenue: Number(t.revenue ?? 0), monthRevenue: Number(t.monthRevenue ?? 0), today: Number(t.today ?? 0) };
  });

export const listOrders = signedInFn({ method: 'GET', description: 'Danh sách đơn hàng có lọc, tìm kiếm, phân trang' })
  .validator(z.object({ status: z.string().optional(), q: z.string().max(100).optional(), page: z.number().int().min(1) }))
  .handler(async ({ data }) => {
    const where: string[] = [];
    const params: unknown[] = [];
    if (data.status) { params.push(data.status); where.push(`"status" = $${params.length}`); }
    if (data.q?.trim()) {
      params.push(`%${data.q.trim()}%`);
      const p = `$${params.length}`;
      where.push(`("orderCode" ILIKE ${p} OR "recipientName" ILIKE ${p} OR "recipientPhone" ILIKE ${p})`);
    }
    const w = where.length ? `WHERE ${where.join(' AND ')}` : '';
    const [rows, count] = await Promise.all([
      zite.sql({
        query: `SELECT id, "orderCode", "status", "recipientName", "recipientPhone", "total", "paymentMethod", created_at AS "createdAt"
          FROM "Orders" ${w} ORDER BY created_at DESC, id LIMIT ${PAGE} OFFSET ${(data.page - 1) * PAGE}`,
        params,
      }),
      zite.sql({ query: `SELECT COUNT(*) AS n FROM "Orders" ${w}`, params }),
    ]);
    return {
      total: Number(count.rows[0]?.n ?? 0),
      pageSize: PAGE,
      orders: rows.rows.map(r => ({
        id: String(r.id), orderCode: String(r.orderCode ?? ''), status: String(r.status ?? 'Chờ xác nhận'),
        recipientName: String(r.recipientName ?? ''), recipientPhone: String(r.recipientPhone ?? ''),
        total: Number(r.total ?? 0), paymentMethod: String(r.paymentMethod ?? ''), createdAt: String(r.createdAt ?? ''),
      })),
    };
  });

export const getOrder = signedInFn({ method: 'GET', description: 'Chi tiết một đơn hàng' })
  .validator(z.object({ id: z.string() }))
  .handler(async ({ data }) => {
    const o = await zite.orders.findOne({ id: data.id });
    if (!o) throw new ZiteError('NOT_FOUND', 'Không tìm thấy đơn');
    let items: { productId: string; qty: number }[] = [];
    try { items = JSON.parse(o.items || '[]'); } catch { items = []; }
    return {
      id: o.id, orderCode: o.orderCode ?? '', status: o.status ?? 'Chờ xác nhận', items,
      subtotal: o.subtotal ?? 0, discount: o.discount ?? 0, shippingFee: o.shippingFee ?? 0, total: o.total ?? 0,
      paymentMethod: o.paymentMethod ?? '', shippingCarrier: o.shippingCarrier ?? '', estimatedDelivery: o.estimatedDelivery ?? '',
      recipientName: o.recipientName ?? '', recipientPhone: o.recipientPhone ?? '', recipientAddress: o.recipientAddress ?? '',
      giftMessage: o.giftMessage ?? '', returnReason: o.returnReason ?? '', createdAt: o.createdAt ?? '',
    };
  });

export const updateOrder = signedInFn({ method: 'POST', description: 'Cập nhật trạng thái, vận chuyển và ngày giao của đơn' })
  .validator(z.object({
    id: z.string(),
    status: z.enum(ORDER_STATUSES),
    shippingCarrier: z.string().max(120),
    estimatedDelivery: z.string().nullable(),
  }))
  .handler(async ({ data }) => {
    await zite.orders.update({ id: data.id, record: { status: data.status, shippingCarrier: data.shippingCarrier, estimatedDelivery: data.estimatedDelivery } });
    return { ok: true };
  });

export const listSupport = signedInFn({ method: 'GET', description: 'Yêu cầu khách nhờ người bán liên hệ lại' })
  .handler(async () => {
    const { records } = await zite.supportRequests.findAll({ sort: [{ field: 'createdAt', direction: 'desc' }], limit: 200 });
    return records.map(r => ({
      id: r.id, question: r.question ?? '', contactName: r.contactName ?? '', contactPhone: r.contactPhone ?? '',
      conversation: r.conversation ?? '', status: r.status ?? 'Mới', createdAt: r.createdAt ?? '',
    }));
  });

export const updateSupport = signedInFn({ method: 'POST', description: 'Đổi trạng thái yêu cầu hỗ trợ' })
  .validator(z.object({ id: z.string(), status: z.enum(SUPPORT_STATUSES) }))
  .handler(async ({ data }) => {
    await zite.supportRequests.update({ id: data.id, record: { status: data.status } });
    return { ok: true };
  });
