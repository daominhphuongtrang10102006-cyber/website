import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/api/sepay')({
  server: {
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