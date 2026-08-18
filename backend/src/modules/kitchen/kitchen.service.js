const { Order, OrderItem, RestaurantTable } = require('../../models');
const { Op } = require('sequelize');
const ApiError = require('../../utils/ApiError');

// Kitchen only cares about orders that are actively in the food-prep pipeline
// Include PLACED so new orders appear on the Kitchen Display immediately
const ACTIVE_STATUSES = ['PLACED', 'CONFIRMED', 'PREPARING', 'READY'];

exports.activeOrders = () =>
  Order.findAll({
    where: { status: { [Op.in]: ACTIVE_STATUSES } },
    include: [{ model: OrderItem, as: 'items', include: [{ association: 'menuItem' }] }, RestaurantTable],
    order: [['created_at', 'ASC']],
  });

const KITCHEN_TRANSITIONS = {
  PLACED: 'PREPARING',
  CONFIRMED: 'PREPARING',
  PREPARING: 'READY',
};

exports.advance = async (orderId) => {
  const order = await Order.findByPk(orderId);
  if (!order) throw new ApiError(404, 'Order not found');

  const next = KITCHEN_TRANSITIONS[order.status];
  if (!next) throw new ApiError(400, `Order in status ${order.status} cannot be advanced from the kitchen`);

  await order.update({ status: next });
  return order;
};
