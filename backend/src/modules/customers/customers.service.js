const { Customer, Order, Bill } = require('../../models');
const ApiError = require('../../utils/ApiError');

exports.list = () => Customer.findAll({ order: [['created_at', 'DESC']] });

exports.create = (data) => Customer.create(data);

exports.history = async (id) => {
  const customer = await Customer.findByPk(id);
  if (!customer) throw new ApiError(404, 'Customer not found');
  const orders = await Order.findAll({
    where: { customer_id: id },
    include: [Bill],
    order: [['created_at', 'DESC']],
  });
  return { customer, orders };
};
