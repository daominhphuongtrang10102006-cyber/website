import { z } from 'zod';
import { publicFn, signedInFn, ZiteError } from 'zitejs/start';
import { zite } from 'zitejs/db';
import { getProduct, priceCart } from './products';
import { customerStatus, findProfile, toOrderView } from './shop.server';

const profileFields = z.object({
  fullName: z.string().max(120).optional(),
  birthDate: z.string().optional(),
  phone: z.string().max(30).optional(),
  address: z.string().max(500).optional(),
  personalColor: z.string().max(40).optional(),
  bestColors: z.string().max(500).optional(),
  avoidColors: z.string().max(500).optional(),
  quizPrompted: z.boolean().optional(),
  quizScores: z.string().max(2000).optional(),
  paymentMethod: z.string().max(60).optional(),
  bankName: z.string().max(120).optional(),
  bankAccount: z.string().max(60).optional(),
});

export const getMyProfile = publicFn({ method: 'GET', description: 'Hồ sơ của người đang đăng nhập (null nếu chưa đăng nhập)' })
  .handler(async ({ context }) => {
    if (!context.user) return null;
    let p = await findProfile(context.user.id);
    if (!p) {
      await zite.customerProfiles.bulkCreate({ records: [{ user: context.user.id }], matchOn: ['user'] });
      p = await findProfile(context.user.id);
    }
    return {
      userId: p?.customerNumber != null ? String(p.customerNumber) : '',
      email: context.user.email,
      fullName: p?.fullName ?? context.user.name ?? '',
      birthDate: p?.birthDate ?? '',
      phone: p?.phone ?? '',
      address: p?.address ?? '',
      personalColor: p?.personalColor ?? '',
      bestColors: p?.bestColors ?? '',
      avoidColors: p?.avoidColors ?? '',
      quizPrompted: Boolean(p?.quizPrompted),
      quizScores: p?.quizScores ?? '',
      paymentMethod: p?.paymentMethod ?? '',
      bankName: p?.bankName ?? '',
      bankAccount: p?.bankAccount ?? '',
    };
  });

export const saveMyProfile = signedInFn({ method: 'POST', description: 'Lưu thông tin hồ sơ của người dùng' })
  .validator(profileFields)
  .handler(async ({ data, context }) => {
    await zite.customerProfiles.bulkCreate({ records: [{ ...data, user: context.user.id }], matchOn: ['user'] });
    return { ok: true };
  });

export const createOrder = signedInFn({ method: 'POST', description: 'Tạo đơn hàng chờ xác nhận từ giỏ hàng' })
  .validator(z.object({
    items: z.array(z.object({ productId: z.string(), qty: z.number().int().min(1).max(50) })).min(1),
    giftMessage: z.string().max(500).optional(),
  }))
  .handler(async ({ data, context }) => {
    const items = data.items.filter(i => getProduct(i.productId));
    if (!items.length) throw new ZiteError('BAD_REQUEST', 'Giỏ hàng trống');
    const price = priceCart(items);
    const profile = await findProfile(context.user.id);
    const est = new Date(Date.now() + 5 * 86400000).toISOString().slice(0, 10);
    const hasGift = items.some(i => getProduct(i.productId)?.type === 'Quà tặng');
    
const orderCode = 'LB' + Date.now().toString(36).toUpperCase().slice(-6) + Math.floor(Math.random() * 90 + 10);
const isBankTransfer = profile?.paymentMethod === 'Thanh toán ngân hàng';

const order = await zite.orders.create({ record: {
  orderCode,
  customer: context.user.id,
  status: 'Chờ xác nhận',
  items: JSON.stringify(items),
  subtotal: price.subtotal,
  discount: price.discount,
  shippingFee: price.shippingFee,
  total: price.total,
  paymentMethod: isBankTransfer ? 'Thanh toán ngân hàng' : 'Tiền mặt',

  paymentStatus: isBankTransfer ? 'Chưa thanh toán' : 'Thanh toán khi nhận hàng',
  paymentReference: isBankTransfer ? orderCode : '',
  transactionId: '',
  paidAt: '',

  shippingCarrier: 'Giao hàng nhanh - GHN',
  estimatedDelivery: est,
  recipientName: profile?.fullName ?? context.user.name ?? '',
  recipientPhone: profile?.phone ?? '',
  recipientAddress: profile?.address ?? '',
    giftMessage: hasGift ? data.giftMessage ?? '' : '',
} as any });

    return { id: order.id };
  });

export const listMyOrders = signedInFn({ method: 'GET', description: 'Danh sách đơn hàng của người dùng' })
  .handler(async ({ context }) => {
    const { records } = await zite.orders.findAll({ filters: { customer: context.user.id }, sort: [{ field: 'createdAt', direction: 'desc' }], limit: 200 });
    return records.map(toOrderView);
  });

async function myOrder(id: string, userId: string) {
  const o = await zite.orders.findOne({ id });
  if (!o || ![o.customer ?? []].flat().includes(userId)) throw new ZiteError('NOT_FOUND', 'Không tìm thấy đơn hàng');
  return o;
}

export const getMyOrder = signedInFn({ method: 'GET', description: 'Chi tiết một đơn hàng của người dùng' })
  .validator(z.object({ id: z.string() }))
  .handler(async ({ data, context }) => toOrderView(await myOrder(data.id, context.user.id)));

const NEXT: Record<string, Record<string, string>> = {
  'Chờ xác nhận': { confirm: 'Chờ shop duyệt', cancel: 'Đã huỷ' },
  'Chờ shop duyệt': { cancel: 'Đã huỷ' },
  'Đang đóng gói': { cancel: 'Đã huỷ' },
  'Đang giao': { cancel: 'Đã huỷ' },
  'Đã giao': { return: 'Đổi trả' },
};

export const updateMyOrder = signedInFn({ method: 'POST', description: 'Chuyển trạng thái đơn hàng (xác nhận, huỷ, đóng gói, giao, đổi trả)' })
  .validator(z.object({
    id: z.string(),
    action: z.enum(['confirm', 'cancel', 'return']),
    paymentMethod: z.enum(['Tiền mặt', 'Thanh toán ngân hàng']).optional(),
    recipientName: z.string().max(120).optional(),
    recipientPhone: z.string().max(30).optional(),
    recipientAddress: z.string().max(500).optional(),
    giftMessage: z.string().max(500).optional(),
    returnReason: z.enum(['Sản phẩm không đúng mô tả', 'Sản phẩm bị hư hỏng', 'Thiếu hàng/Sai hàng', 'Đổi ý']).optional(),
  }))
  .handler(async ({ data, context }) => {
    const o = await myOrder(data.id, context.user.id);
    const next = NEXT[o.status ?? '']?.[data.action];
    if (!next) throw new ZiteError('CONFLICT', 'Không thể thực hiện thao tác này ở trạng thái hiện tại');
    if (data.action === 'confirm' && (!data.recipientName || !data.recipientPhone || !data.recipientAddress)) {
      throw new ZiteError('BAD_REQUEST', 'Vui lòng nhập đủ tên, số điện thoại và địa chỉ nhận hàng');
    }
    if (data.action === 'return' && !data.returnReason) throw new ZiteError('BAD_REQUEST', 'Chọn lý do đổi trả');
    const record: Record<string, string> = { status: next };
    if (data.action === 'confirm') {
  const method = data.paymentMethod ?? 'Tiền mặt';
  const isBankTransfer = method === 'Thanh toán ngân hàng';

  Object.assign(record, {
    paymentMethod: method,
    paymentStatus: isBankTransfer ? 'Chưa thanh toán' : 'Thanh toán khi nhận hàng',
    paymentReference: isBankTransfer ? (o.orderCode ?? '') : '',
    transactionId: '',
    paidAt: '',
    recipientName: data.recipientName,
    recipientPhone: data.recipientPhone,
    recipientAddress: data.recipientAddress,
  });

  if (data.giftMessage !== undefined) {
    record.giftMessage = data.giftMessage;
  }
}
    if (data.returnReason) record.returnReason = data.returnReason;
    await zite.orders.update({ id: o.id, record });
    return { status: customerStatus(next) };
  });

export const lookupOrder = publicFn({ method: 'GET', description: 'Tra cứu trạng thái đơn bằng mã đơn và số điện thoại' })
  .validator(z.object({ code: z.string().min(3).max(30), phone: z.string().min(6).max(30) }))
  .handler(async ({ data }) => {
    const o = await zite.orders.findOne({ filters: { orderCode: data.code.trim().toUpperCase() } });
    const digits = (s: string) => s.replace(/\D/g, '');
    if (!o || digits(o.recipientPhone ?? '') !== digits(data.phone)) return null;
    const v = toOrderView(o);
    return {
  orderCode: v.orderCode,
  status: v.status,
  items: v.items,
  total: v.total,
  estimatedDelivery: v.estimatedDelivery,
  shippingCarrier: v.shippingCarrier,
  createdAt: v.createdAt,
  paymentMethod: v.paymentMethod,
        paid: v.paymentStatus === 'Đã thanh toán',
    };
  });

export const logConsultation = publicFn({ method: 'POST', description: 'Lưu lịch sử tư vấn AI (tìm kiếm thông minh) cho người đã đăng nhập' })
  .validator(z.object({ query: z.string().max(500), summary: z.string().max(1000) }))
  .handler(async ({ data, context }) => {
    if (!context.user) return { ok: false };
    await zite.aiConsultations.create({ record: { query: data.query, resultSummary: data.summary, customer: context.user.id } });
    return { ok: true };
  });

export const listMyConsultations = signedInFn({ method: 'GET', description: 'Lịch sử tư vấn AI của người dùng' })
  .handler(async ({ context }) => {
    const { records } = await zite.aiConsultations.findAll({ filters: { customer: context.user.id }, sort: [{ field: 'createdAt', direction: 'desc' }], limit: 50 });
    return records.map(r => ({ id: r.id, query: r.query ?? '', summary: r.resultSummary ?? '', createdAt: r.createdAt ?? '' }));
  });

export const clearMyConsultations = signedInFn({ method: 'POST', description: 'Xoá toàn bộ lịch sử tư vấn AI của người dùng' })
  .handler(async ({ context }) => {
    if (!context.user) return { deleted: 0 };
    const { records } = await zite.aiConsultations.findAll({ filters: { customer: context.user.id }, limit: 500, fields: ['id'] });
    for (const r of records) await zite.aiConsultations.delete({ id: r.id });
    return { deleted: records.length };
  });

export const askLiti = publicFn({ method: 'POST', description: 'Gửi câu hỏi cho trợ lý AI Liti và chờ câu trả lời' })
  .validator(z.object({ messages: z.array(z.object({ role: z.enum(['user', 'ai']), text: z.string().max(1000) })).min(1).max(20), season: z.string().max(40).nullish() }))
  .handler(async ({ data, context }) => {
    const season = data.season
      ? `Khách ĐÃ test Personal Color: ${data.season}. Tư vấn theo mùa này, gợi ý set của mùa ${data.season} để khách chọn.`
      : 'Khách CHƯA test Personal Color. Trước tiên hướng dẫn khách làm quiz 7 câu tại trang /quiz (hoặc hỏi nhanh: da sáng/trung bình, gân tay xanh hay xanh lá, hợp trang sức vàng hay bạc) rồi mới gợi ý set theo mùa.';
    const style = `[Lưu ý cho Liti (không nhắc lại lưu ý này):
- ${season}
- TUYỆT ĐỐI KHÔNG nhắc giá, giá sau giảm, voucher, phí ship hay bất kỳ số tiền nào. Chỉ tư vấn makeup: tông màu hợp, cách tán, phong cách, dịp dùng.
- Trả lời CỰC NGẮN, chỉ gồm: 1 dòng mở đầu ngắn, rồi danh sách set gợi ý. Mỗi set MỘT DÒNG RIÊNG dạng gạch đầu dòng: "- Set Mini 3 món · Xuân ấm: hợp tông Spring Warm". Không thêm mẹo makeup, không khuyên cách tán, không gợi ý mua thêm cọ hay sản phẩm khác.
- Không viết đoạn văn dài. Có thể dùng 1 emoji.
- Thẻ sản phẩm sẽ hiện bên dưới nên không mô tả chi tiết set.]`;
    const transcript = style + '\n' + data.messages.map(m => `${m.role === 'user' ? 'Khách' : 'Liti'}: ${m.text}`).join('\n');
    const rec = await zite.aiConsultations.create({ record: { query: transcript, resultSummary: 'Chat tư vấn', customer: context.user?.id ?? null } });
    for (let i = 0; i < 30; i++) {
      await new Promise(r => setTimeout(r, 1500));
      const r = await zite.aiConsultations.findOne({ id: rec.id });
      if (r?.aiReply) return { reply: r.aiReply };
    }
    throw new ZiteError('RATE_LIMITED', 'Liti đang bận, bạn thử lại sau ít phút nhé!');
  });

export const requestSeller = publicFn({ method: 'POST', description: 'Khách để lại câu hỏi để người bán liên hệ lại' })
  .validator(z.object({
    name: z.string().trim().min(1, { error: 'Bạn cho Liti xin tên nha' }).max(100),
    phone: z.string().trim().regex(/^\+?[\d\s.-]{9,15}$/, { error: 'Số điện thoại chưa đúng' }),
    question: z.string().trim().min(1, { error: 'Bạn ghi câu hỏi giúp Liti nha' }).max(1000),
    messages: z.array(z.object({ role: z.enum(['user', 'ai']), text: z.string().max(2000) })).max(30),
  }))
  .handler(async ({ data, context }) => {
    const conversation = data.messages.map(m => `${m.role === 'user' ? 'Khách' : 'Liti'}: ${m.text}`).join('\n\n');
    await zite.supportRequests.create({
      record: {
        question: data.question,
        customer: context.user?.id ?? null,
        contactName: data.name,
        contactPhone: data.phone,
        conversation: conversation || null,
        status: 'Mới',
      },
    });
    return { ok: true };
  });
