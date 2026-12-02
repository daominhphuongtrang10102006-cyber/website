import { keepPreviousData, queryOptions } from '@tanstack/react-query';
import { getOrder, getOrderStats, listOrders, listSupport } from './admin.functions';

export const statsQuery = queryOptions({ queryKey: ['orders', 'stats'], queryFn: () => getOrderStats() });
export const ordersQuery = (status: string, q: string, page: number) => queryOptions({
  queryKey: ['orders', 'list', { status, q, page }],
  queryFn: () => listOrders({ data: { status: status || undefined, q: q || undefined, page } }),
  placeholderData: keepPreviousData,
});
export const orderQuery = (id: string) => queryOptions({ queryKey: ['orders', 'detail', id], queryFn: () => getOrder({ data: { id } }) });
export const supportQuery = queryOptions({ queryKey: ['supportRequests'], queryFn: () => listSupport() });
