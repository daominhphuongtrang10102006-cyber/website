import { queryOptions } from '@tanstack/react-query';
import { getMyOrder, getMyProfile, listMyConsultations, listMyOrders } from './shop.functions';

export const profileQuery = queryOptions({ queryKey: ['customerProfiles', 'me'], queryFn: () => getMyProfile() });
export const ordersQuery = queryOptions({ queryKey: ['orders', 'mine'], queryFn: () => listMyOrders() });
export const orderQuery = (id: string) => queryOptions({ queryKey: ['orders', 'detail', id], queryFn: () => getMyOrder({ data: { id } }) });
export const consultationsQuery = queryOptions({ queryKey: ['aiConsultations', 'mine'], queryFn: () => listMyConsultations() });

export const ORDER_STATUSES = ['Chờ xác nhận', 'Shop đang xác nhận', 'Đang đóng gói', 'Đang giao', 'Đã giao', 'Đổi trả', 'Đã huỷ'] as const;
