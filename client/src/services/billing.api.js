import api from './api';

export const getBills = () => api.get('/bills');
export const getBill = (id) => api.get(`/bills/${id}`);
export const generateBill = (orderId) => api.post('/bills', { orderId });
