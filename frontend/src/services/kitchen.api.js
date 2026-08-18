import api from './api';

export const getActiveKitchenOrders = () => api.get('/kitchen/orders');
export const advanceKitchenOrder = (id) => api.patch(`/kitchen/orders/${id}/status`);
