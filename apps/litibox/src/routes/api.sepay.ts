
import { createFileRoute } from '@tanstack/react-router';
import { anyone } from 'zitejs/start';
import { zite } from 'zitejs/db';

export const Route = createFileRoute('/api/sepay')({
  staticData: {
    description: 'Nhan thong bao giao dich thanh toan tu SePay',
  },
  server: {
    middleware: [anyone],
    handlers: {
      GET: async () => {
        return Response.json({
          success: true,
          message: 'Litibox SePay endpoint is ready',
        });
      },

      POST: async ({ request }) => {
        const expectedApiKey =
          process.env.ZITE_SEPAY_WEBHOOK_API_KEY;

        if (!expectedApiKey) {
          return Response.json(
            { success: false, message: 'Server configuration error' },
            { status: 500 }
          );
        }

        const authorization =
          request.headers.get('authorization') ?? '';

        const match = authorization.match(/^Apikey\s+(.+)$/i);

        if (!match || match[1].trim() !== expectedApiKey) {
          return Response.json(
            { success: false, message: 'Unauthorized' },
            { status: 401 }
          );
        }

        let body: any;

        try {
          body = await request.json();
        } catch {
          return Response.json(
            { success: false, message: 'Invalid JSON' },
            { status: 400 }
          );
        }

        // Chỉ nhận giao dịch tiền vào
        if (body.transferType !== 'in') {
          return Response.json({ success: true });
        }

        const transactionId = String(body.id ?? '');
        const amount = Number(body.transferAmount);
        const content = String(body.content ?? '');

        // Gửi thử từ SePay thường có id = 0.
        // Không cập nhật đơn hàng bằng giao dịch thử.
        if (
          !transactionId ||
          transactionId === '0' ||
          !Number.isFinite(amount) ||
          amount <= 0
        ) {
          return Response.json({ success: true });
        }

        // Lấy mã đơn từ nội dung: LITIBOX LBE...
        const orderMatch = content.match(
          /LITIBOX\s+(LB[A-Z0-9]+)/i
        );

        if (!orderMatch) {
          console.warn('SePay: Không tìm thấy mã đơn trong nội dung');
          return Response.json({ success: true });
        }

        const orderCode = orderMatch[1].toUpperCase();

        try {
          // Chống xử lý lại cùng một giao dịch
          const duplicate = await zite.orders.findOne({
            filters: { transactionId },
          });

          if (duplicate) {
            return Response.json({ success: true });
          }

          // Tìm đơn hàng theo mã đơn
          const order = await zite.orders.findOne({
            filters: { orderCode },
          });

          if (!order) {
            console.warn('SePay: Không tìm thấy đơn', orderCode);
            return Response.json({ success: true });
          }

          // Không nhận thanh toán cho đơn đã hủy
          if (order.status === 'Đã huỷ') {
            return Response.json({ success: true });
          }

          // Kiểm tra số tiền phải khớp chính xác
          if (Number(order.total) !== amount) {
            console.warn('SePay: Sai số tiền đơn', orderCode);
            return Response.json({ success: true });
          }

          // Đơn đã thanh toán thì không cập nhật lần nữa
          if (order.paymentStatus === 'Đã thanh toán') {
            return Response.json({ success: true });
          }

          await zite.orders.update({
            id: order.id,
            record: {
              paymentStatus: 'Đã thanh toán',
              transactionId,
              paidAt: new Date().toISOString(),
            },
          });

          console.log('Litibox: Đã nhận thanh toán', orderCode);

          return Response.json({ success: true });
        } catch (error) {
          console.error('SePay webhook error:', error);

          return Response.json(
            { success: false, message: 'Payment processing failed' },
            { status: 500 }
          );
        }
      },
    },
  },
});
