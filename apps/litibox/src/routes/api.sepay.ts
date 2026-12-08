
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
        const expectedApiKey =
          process.env.ZITE_SEPAY_WEBHOOK_API_KEY;

        if (!expectedApiKey) {
          console.error('Missing SePay webhook API Key secret');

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

        let body;

        try {
          body = await request.json();
        } catch {
          return Response.json(
            { success: false, message: 'Invalid JSON' },
            { status: 400 }
          );
        }

        console.log('SePay webhook authenticated');

        return Response.json({ success: true });
      },
    },
  },
});
