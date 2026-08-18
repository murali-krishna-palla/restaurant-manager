import api from './api';

export const payCash = (billId) => api.post('/payments/cash', { billId });
export const createRazorpayOrder = (billId) => api.post('/payments/razorpay/order', { billId });
export const verifyRazorpayPayment = (payload) => api.post('/payments/razorpay/verify', payload);
export const getPaymentHistory = () => api.get('/payments');
