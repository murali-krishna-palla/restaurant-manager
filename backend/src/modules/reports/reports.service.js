const { Op, fn, col, literal } = require('sequelize');
const { sequelize, Order, OrderItem, MenuItem, Payment, Bill, RestaurantTable } = require('../../models');

exports.salesSummary = async ({ from, to } = {}) => {
  const where = { status: 'COMPLETED' };
  if (from || to) {
    where.created_at = {};
    if (from) where.created_at[Op.gte] = new Date(`${from}T00:00:00.000Z`);
    if (to) where.created_at[Op.lte] = new Date(`${to}T23:59:59.999Z`);
  }

  const orders = await Order.findAll({ where, raw: true, order: [['created_at', 'ASC']] });
  const totalRevenue = orders.reduce((sum, o) => sum + Number(o.total), 0);
  const totalOrders = orders.length;
  const avgOrderValue = totalOrders ? Number((totalRevenue / totalOrders).toFixed(2)) : 0;

  const dailyRevenue = [];
  const map = new Map();

  for (const order of orders) {
    if (!order.created_at) continue;

    const orderDate = new Date(order.created_at);
    if (Number.isNaN(orderDate.getTime())) continue;

    const dateKey = orderDate.toISOString().slice(0, 10);
    const current = map.get(dateKey) || 0;
    map.set(dateKey, Number(current) + Number(order.total));
  }

  for (const [dateKey, revenue] of [...map.entries()].sort()) {
    dailyRevenue.push({ date: dateKey, revenue: Number(revenue.toFixed(2)) });
  }

  return { totalRevenue, totalOrders, avgOrderValue, dailyRevenue };
};

exports.orderStats = async () => {
  const [total, completed, cancelled] = await Promise.all([
    Order.count(),
    Order.count({ where: { status: 'COMPLETED' } }),
    Order.count({ where: { status: 'CANCELLED' } }),
  ]);
  return { total, completed, cancelled };
};

exports.menuPerformance = async (limit = 5) => {
  const rows = await OrderItem.findAll({
    attributes: [
      'menu_item_id',
      [fn('SUM', col('quantity')), 'total_quantity'],
      [fn('SUM', col('subtotal')), 'total_revenue'],
    ],
    include: [{ model: MenuItem, as: 'menuItem', attributes: ['name'] }],
    group: ['menu_item_id', 'menuItem.id', 'menuItem.name'],
    order: [[literal('total_quantity'), 'DESC']],
    limit,
  });
  return rows;
};

exports.tableUtilization = async () => {
  const tables = await RestaurantTable.findAll();
  const counts = await Order.findAll({
    attributes: ['table_id', [fn('COUNT', col('id')), 'order_count']],
    group: ['table_id'],
  });
  const countMap = Object.fromEntries(counts.map((c) => [c.table_id, Number(c.get('order_count'))]));
  return tables.map((t) => ({
    table_number: t.table_number,
    status: t.status,
    order_count: countMap[t.id] || 0,
  }));
};

exports.paymentBreakdown = async () => {
  const rows = await Payment.findAll({
    attributes: ['payment_method', [fn('SUM', col('amount')), 'total']],
    where: { payment_status: 'PAID' },
    group: ['payment_method'],
  });
  return rows;
};
