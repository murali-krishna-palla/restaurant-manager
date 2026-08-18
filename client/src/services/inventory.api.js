import api from './api';

export const getIngredients = () => api.get('/inventory/ingredients');
export const createIngredient = (data) => api.post('/inventory/ingredients', data);
export const getLowStock = () => api.get('/inventory/low-stock');
export const recordInventoryTransaction = (data) => api.post('/inventory/transactions', data);
export const getInventoryHistory = (ingredientId) =>
  api.get('/inventory/history', { params: { ingredientId } });
