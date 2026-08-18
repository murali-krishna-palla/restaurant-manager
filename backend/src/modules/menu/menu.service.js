const { MenuCategory, MenuItem } = require('../../models');
const ApiError = require('../../utils/ApiError');

exports.listCategories = () => MenuCategory.findAll();
exports.createCategory = (data) => MenuCategory.create(data);

exports.listItems = (filters = {}) => {
  const where = {};
  if (filters.category_id) where.category_id = filters.category_id;
  if (filters.status) where.status = filters.status;
  return MenuItem.findAll({ where, include: MenuCategory, order: [['name', 'ASC']] });
};

exports.createItem = (data) => MenuItem.create(data);

exports.updateItem = async (id, data) => {
  const item = await MenuItem.findByPk(id);
  if (!item) throw new ApiError(404, 'Menu item not found');
  await item.update(data);
  return item;
};

// Soft states instead of hard delete, since old orders reference menu items
exports.setItemStatus = async (id, status) => {
  const item = await MenuItem.findByPk(id);
  if (!item) throw new ApiError(404, 'Menu item not found');
  await item.update({ status });
  return item;
};
