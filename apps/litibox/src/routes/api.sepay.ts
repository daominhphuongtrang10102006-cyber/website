import { createFileRoute } from '@tanstack/react-router';
import { anyone } from 'zitejs/start';
import { zite } from 'zitejs/db';

type SePayPayload = {
  id: number | string;
  gateway: string;
  accountNumber: string;
  content: string;
  transferType: string;
  transferAmount: number;
  referenceCode?: string;
};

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
        // 1. Xác thực API Key
        const expectedApiKey =
          process.env.ZITE_SEPAY_WEBHOOK_API_KEY;

        if (!expectedApiKey) {
          console.error('Missing SePay API Key secret');
          return Response.json(
            { success: false },
            { status: 500 }
          );
        }

        const authorization =
          request.headers.get('authorization') ?? '';

        const match = authorization.match(/^Apikey\s+(.+)$/i);

        if (!match || match[1].trim() !== expectedApiKey) {
          return Response.json(
            { success: false },
            { status: 401 }
          );
        }

        // 2. Đọc dữ liệu SePay gửi đến
        let body: SePayPayload;

        try {
          body = await request.json();
        } catch {
          return Response.json(
            { success: false, message: 'Invalid JSON' },
            { status: 400 }
          );
        }

        // 3. Chỉ nhận giao dịch tiền vào
        if (
          body.transferType !== 'in' ||
          !body.content ||
          !body.id ||
          !Number.isFinite(Number(body.transferAmount))
        ) {
          return Response.json({ success: true });
        }

        // 4. Kiểm tra tài khoản nhận tiền nếu đã cấu hình secret
        const expectedAccountNumber =
          process.env.ZITE_SEPAY_MB_ACCOUNT_NUMBER;

        if (
          expectedAccountNumber &&
          String(body.accountNumber).replace(/\D/g, '') !==
            expectedAccountNumber.replace(/\D/g, '')
        ) {
          console.error('SePay account number mismatch');
          return Response.json({ success: true });
        }

        // 5. Lấy mã đơn từ nội dung: LITIBOX LBE9FY1134
        const orderMatch = body.content.match(
          /\bLITIBOX\s+(LB[A-Z0-9]+)\b/i
        );

        if (!orderMatch) {
          console.log('SePay transaction has no Litibox order code');
          return Response.json({ success: true });
        }

        const orderCode = orderMatch[1].toUpperCase();

        try {
          // 6. Tìm đơn hàng
          const order = await zite.orders.findOne({
            filters: { orderCode },
          });

          if (!order) {
            console.log('Litibox order not found:', orderCode);
            return Response.json({ success: true });
          }

          // 7. Chỉ xử lý đơn chuyển khoản chưa bị hủy
if (
  order.paymentMethod !== 'Thanh toán ngân hàng' ||
  order.status === 'Đã hủy'
) {
  return Response.json({ success: true });
}

          // 8. Kiểm tra số tiền chuyển có khớp đơn hàng
          const receivedAmount = Number(body.transferAmount);
          const orderAmount = Number(order.total);

          if (
            !Number.isFinite(orderAmount) ||
            receivedAmount !== orderAmount
          ) {
            console.error('Payment amount mismatch:', orderCode);
            return Response.json({ success: true });
          }

          // 9. Không ghi nhận lại đơn đã thanh toán
          if ((order as any).paymentStatus === 'Đã thanh toán') {
            return Response.json({ success: true });
          }

          // 10. Cập nhật đơn hàng
          await zite.orders.update({
            id: order.id,
            record: {
              paymentStatus: 'Đã thanh toán',
              transactionId: String(body.id),
              paidAt: new Date().toISOString(),
            } as any,
          });

          console.log('Litibox order paid:', orderCode);

          return Response.json({ success: true });
        } catch (error) {
          console.error('SePay webhook processing error:', error);

          return Response.json(
            { success: false },
            { status: 500 }
          );
        }
      },
    },
  },
});