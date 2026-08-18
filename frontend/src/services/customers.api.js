import api from './api';

export const getCustomers = () => api.get('/customers');
export const createCustomer = (data) => api.post('/customers', data);
export const getCustomerHistory = (id) => api.get(`/customers/${id}/history`);
