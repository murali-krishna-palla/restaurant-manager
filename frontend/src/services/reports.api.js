import api from './api';

export const getSalesReport = (params) => api.get('/reports/sales', { params });
export const getOrderStats = () => api.get('/reports/orders');
export const getMenuPerformance = () => api.get('/reports/menu');
export const getTableUtilization = () => api.get('/reports/tables');
export const getPaymentBreakdown = () => api.get('/reports/payments');
