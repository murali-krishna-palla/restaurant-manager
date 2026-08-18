const { Bill, Order, Payment } = require('../../models');
const ApiError = require('../../utils/ApiError');

const generateBillNumber = () => `BILL-${Date.now().toString().slice(-8)}`;

exports.generate = async (orderId) => {
  const order = await Order.findByPk(orderId);
  if (!order) throw new ApiError(404, 'Order not found');
  if (!['SERVED', 'COMPLETED'].includes(order.status)) {
    throw new ApiError(400, 'Bill can only be generated after food has been served');
  }

  const existing = await Bill.findOne({ where: { order_id: orderId } });
  if (existing) return existing;

  return Bill.create({
    order_id: orderId,
    bill_number: generateBillNumber(),
    subtotal: order.subtotal,
    tax: order.tax,
    discount: order.discount,
    total: order.total,
  });
};

exports.getById = (id) => Bill.findByPk(id, { include: [Order, { model: Payment, as: 'payments' }] });

exports.list = () => Bill.findAll({ include: [Order], order: [['generated_at', 'DESC']] });
