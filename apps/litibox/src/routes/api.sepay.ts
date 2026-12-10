
import { createFileRoute } from '@tanstack/react-router';
import { anyone } from 'zitejs/start';
import { zite } from 'zitejs/db';

type SePayPayload = {
  id: number | string;
  gateway?: string;
  accountNumber?: string;
  content?: string;
  description?: string;
  transferType?: string;
  transferAmount?: number | string;
  referenceCode?: string;
};

export const Route = createFileRoute('/api/sepay')({
  staticData: {
    description: 'Nhan thong bao giao dich thanh toan tu SePay',
  },
  server: {
    middleware: [anyone],
    handlers: {
      GET: async () => Response.json({
        success: true,
        message: 'Litibox SePay endpoint is ready',
      }),

      POST: async ({ request }) => {
        const expectedApiKey = process.env.ZITE_SEPAY_WEBHOOK_API_KEY;
        if (!expectedApiKey) {
          return Response.json({ success: false, reason: 'Missing API key secret' }, { status: 500 });
        }

        const authorization = request.headers.get('authorization') ?? '';
        const match = authorization.match(/^Apikey\s+(.+)$/i);

        if (!match || match[1].trim() !== expectedApiKey.trim()) {
          return Response.json({ success: false, reason: 'Unauthorized' }, { status: 401 });
        }

        let body: SePayPayload;
        try {
          body = await request.json();
        } catch {
          return Response.json({ success: false, reason: 'Invalid JSON' }, { status: 400 });
        }

        if (body.transferType !== 'in') {
          return Response.json({ success: true, processed: false, reason: 'Not an incoming transfer' });
        }

        const content = String(body.content ?? body.description ?? '');
        const orderMatch = content.match(/LITIBOX\s+(LB[A-Z0-9]+)/i);

        if (!orderMatch) {
          console.error('SePay: Cannot find order code in content:', content);
          return Response.json({ success: true, processed: false, reason: 'Order code not found' });
        }

        const orderCode = orderMatch[1].toUpperCase();

        try {
          const expectedAccount = process.env.ZITE_SEPAY_MB_ACCOUNT_NUMBER;
          const receivedAccount = String(body.accountNumber ?? '').replace(/\D/g, '');

          if (
            expectedAccount &&
            receivedAccount !== expectedAccount.replace(/\D/g, '')
          ) {
            console.error('SePay: Account number mismatch');
            return Response.json({ success: true, processed: false, reason: 'Account mismatch' });
          }

          const order = await zite.orders.findOne({
            filters: { orderCode },
          });

          if (!order) {
            console.error('SePay: Order not found:', orderCode);
            return Response.json({ success: true, processed: false, reason: 'Order not found' });
          }

          if (String(order.paymentMethod ?? '').trim() !== 'Thanh toán ngân hàng') {
            console.error('SePay: Wrong payment method:', order.paymentMethod);
            return Response.json({ success: true, processed: false, reason: 'Wrong payment method' });
          }

          const receivedAmount = Number(body.transferAmount);
          const orderAmount = Number(order.total);

          if (!Number.isFinite(receivedAmount) || receivedAmount !== orderAmount) {
            console.error('SePay: Amount mismatch:', {
              orderCode,
              receivedAmount,
              orderAmount,
            });
            return Response.json({ success: true, processed: false, reason: 'Amount mismatch' });
          }

          if (String((order as any).paymentStatus ?? '') === 'Đã thanh toán') {
            return Response.json({ success: true, processed: true, reason: 'Already paid' });
          }

          await zite.orders.update({
            id: order.id,
            record: {
              paymentStatus: 'Đã thanh toán',
              transactionId: String(body.id),
              paidAt: new Date().toISOString(),
            } as any,
          });

          console.log('SePay: Payment updated successfully:', orderCode, body.id);

          return Response.json({
            success: true,
            processed: true,
            orderCode,
            paymentStatus: 'Đã thanh toán',
          });
        } catch (error) {
          console.error('SePay webhook error:', error);
          return Response.json({ success: false, reason: 'Webhook processing error' }, { status: 500 });
        }
      },
    },
  },
});
