const { RestaurantTable } = require('../../models');
const ApiError = require('../../utils/ApiError');

exports.list = () => RestaurantTable.findAll({ order: [['table_number', 'ASC']] });

exports.create = (data) => RestaurantTable.create(data);

exports.updateStatus = async (id, status) => {
  const table = await RestaurantTable.findByPk(id);
  if (!table) throw new ApiError(404, 'Table not found');
  await table.update({ status });
  return table;
};

exports.update = async (id, data) => {
  const table = await RestaurantTable.findByPk(id);
  if (!table) throw new ApiError(404, 'Table not found');
  await table.update(data);
  return table;
};
