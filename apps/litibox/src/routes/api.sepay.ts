
import { createFileRoute } from '@tanstack/react-router';
import { anyone } from 'zitejs/start';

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
        const body = await request.json();

        console.log('SePay webhook received:', body);

        return Response.json({ success: true });
      },
    },
  },
});
