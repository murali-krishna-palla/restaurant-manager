import api from './api';

export const getCategories = () => api.get('/menu/categories');
export const createCategory = (data) => api.post('/menu/categories', data);
export const getMenuItems = (params) => api.get('/menu/items', { params });
export const createMenuItem = (data) => api.post('/menu/items', data);
export const updateMenuItem = (id, data) => api.patch(`/menu/items/${id}`, data);
export const setMenuItemStatus = (id, status) => api.patch(`/menu/items/${id}/status`, { status });
